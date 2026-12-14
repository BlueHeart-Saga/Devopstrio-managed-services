#!/usr/bin/env python3
"""Small helper for the Azure Web App deploy workflow.

Everything (app name, Kudu URL, site URL, credentials) is read from the
publish profile passed in the PROFILE environment variable, so the same script
works for the QA and production web apps.

Usage:
  azure_kudu.py target    # write app_name / site_url to $GITHUB_OUTPUT
  azure_kudu.py purge     # remove stale .next build output before deploy
  azure_kudu.py restart   # wait until the live site serves the new build
  azure_kudu.py logs      # print the tail of the latest Docker log
"""
import base64
import json
import os
import sys
import time
import re
import urllib.request
import xml.etree.ElementTree as ET


def load_profile():
    xml_str = os.environ.get("PROFILE", "").strip()
    if not xml_str:
        sys.exit("Publish profile secret is empty or missing for this repository.")
    root = ET.fromstring(xml_str)
    prof = root.find('.//publishProfile[@publishMethod="MSDeploy"]')
    if prof is None:
        prof = root.find(".//publishProfile")
    a = prof.attrib
    scm_host = a["publishUrl"].split(":")[0]  # e.g. myapp.scm.azurewebsites.net:443
    auth = base64.b64encode(f'{a["userName"]}:{a["userPWD"]}'.encode()).decode()
    return {
        "app_name": a.get("msdeploySite") or a["userName"].lstrip("$"),
        "scm": f"https://{scm_host}",
        "site": a.get("destinationAppUrl", "").rstrip("/"),
        "auth": auth,
    }


def kudu(p, path, method="GET", body=None, timeout=60):
    req = urllib.request.Request(
        f'{p["scm"]}{path}',
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Authorization": f'Basic {p["auth"]}', "Content-Type": "application/json"},
        method=method,
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.status, r.read()


def run_command(p, cmd, timeout=180, quiet=False, max_out=2000):
    try:
        status, raw = kudu(
            p,
            "/api/command",
            "POST",
            {"command": cmd, "dir": "/home/site/wwwroot"},
            timeout=timeout,
        )
        try:
            data = json.loads(raw)
            out = data.get("Output", "").strip()
            err = data.get("Error", "").strip()
            code = data.get("ExitCode", 0)
            if not quiet:
                if out:
                    print(f"[{cmd}] (exit {code}):\n{out[:max_out] if max_out else out}")
                if err:
                    print(f"[{cmd}] stderr:\n{err[:1000]}")
                if not out and not err:
                    print(f"[{cmd}] -> status {status} (exit {code})")
            return code, out, err
        except Exception:
            text = raw.decode(errors="ignore")[:500]
            if not quiet:
                print(f"[{cmd}] -> {status} {text}")
            return 0, text, ""
    except Exception as e:  # noqa: BLE001 - best effort, never fail the deploy here
        if not quiet:
            print(f"[{cmd}] note: {e}")
        return -1, "", str(e)


def target(p):
    out = os.environ.get("GITHUB_OUTPUT")
    lines = [f'app_name={p["app_name"]}', f'site_url={p["site"]}']
    if out:
        with open(out, "a", encoding="utf-8") as f:
            f.write("\n".join(lines) + "\n")
    print("Deploy target:", p["app_name"], p["site"])


DEPLOY_FLAG_KEYS = (
    "WEBSITE_RUN_FROM_PACKAGE",
    "SCM_DO_BUILD_DURING_DEPLOYMENT",
    "ENABLE_ORYX_BUILD",
    "WEBSITE_WEBDEPLOY_USE_SCM",
    "WEBSITE_ENABLE_SYNC_UPDATE_SITE",
    "WEBSITE_NODE_DEFAULT_VERSION",
)


def clear_pending_deployments(p):
    """Cancel/delete any incomplete Kudu deployment records and log deploy flags."""
    try:
        _, raw = kudu(p, "/api/settings")
        settings = json.loads(raw)
        flags = {k: settings[k] for k in DEPLOY_FLAG_KEYS if k in settings}
        print("App deploy settings:", json.dumps(flags))
    except Exception as e:  # noqa: BLE001
        print("Could not inspect app settings:", e)

    try:
        _, raw = kudu(p, "/api/deployments")
        deps = json.loads(raw)
        for dep in deps:
            if not dep.get("complete", True):
                dep_id = dep.get("id")
                print(f"Found incomplete deployment {dep_id} (status={dep.get('status')}); deleting...")
                try:
                    kudu(p, f"/api/deployments/{dep_id}", "DELETE")
                except Exception as de:  # noqa: BLE001
                    print(f"Delete deployment {dep_id} note:", de)
    except Exception as e:  # noqa: BLE001
        print("Could not inspect deployments:", e)


def stop_node_processes(p):
    """Stop running node processes cleanly without shell operators."""
    try:
        _, raw = kudu(p, "/api/processes")
        for proc in json.loads(raw):
            name = (proc.get("name") or "").lower()
            pid = proc.get("id")
            if "node" in name and pid:
                try:
                    kudu(p, f"/api/processes/{pid}", "DELETE")
                    print(f"Stopped Kudu process {name} ({pid})")
                except Exception as pe:  # noqa: BLE001
                    print(f"Stop process {pid} note:", pe)
    except Exception as e:  # noqa: BLE001
        print("Could not inspect /api/processes:", e)
    run_command(p, "pkill -KILL -f node")
    run_command(p, "killall -KILL node")


def print_top_disk_usage(p, depth=2, top_n=25):
    """Run du without shell pipes and print the largest directories sorted in Python."""
    _, du_out, _ = run_command(p, f"du -k --max-depth={depth} /home", quiet=True, max_out=None)
    entries = []
    for line in du_out.splitlines():
        parts = line.split("\t", 1)
        if len(parts) == 2 and parts[0].isdigit():
            entries.append((int(parts[0]), parts[1]))
    entries.sort(reverse=True)
    if entries:
        print(f"--- Top {top_n} paths under /home (depth={depth}) ---")
        for kb, path in entries[:top_n]:
            print(f"  {kb / 1024:8.1f} MB  {path}")


def purge(p):
    print("--- Storage status and cleanup on web app before deploy ---")
    clear_pending_deployments(p)
    stop_node_processes(p)

    run_command(p, "df -h /home")
    print_top_disk_usage(p, depth=2, top_n=25)

    clean_dirs = [
        "/home/site/locks",
        "/home/site/wwwroot",
        "/home/data/SitePackages",
        "/home/data/DaaS",
        "/home/site/diagnostics",
        "/home/site/repository",
        "/home/site/deployments",
        "/home/LogFiles",
        "/home/.npm",
        "/home/.cache",
        "/home/.oryx",
        "/home/.oryx_cache",
        "/home/tmp",
        "/tmp",
    ]
    for d in clean_dirs:
        run_command(p, f"find {d} -mindepth 1 -delete")

    run_command(p, "df -h /home")
    _, df_out, _ = run_command(p, "df -P /home")
    for line in df_out.splitlines()[1:]:
        parts = line.split()
        if len(parts) >= 5 and parts[4].endswith("%"):
            try:
                used_pct = int(parts[4].rstrip("%"))
                if used_pct >= 98:
                    print_top_disk_usage(p, depth=3, top_n=30)
                    sys.exit(
                        f"ERROR: /home is still {used_pct}% full after cleanup. "
                        "Free storage on the App Service Plan (or scale storage) before deploying."
                    )
            except ValueError:
                pass


BUILD_ID_RE = re.compile(r'\\?"b\\?":\\?"([A-Za-z0-9_-]{10,})')
VERIFY_PAGES = ["/", "/pricing", "/contact", "/about", "/cloud-managed-services"]


def served_build_id(site, path):
    """Return (HTTP status, Next.js build id embedded in the page) for one live page."""
    url = f"{site}{path}{'&' if '?' in path else '?'}deploycheck={int(time.time())}"
    req = urllib.request.Request(url, headers={"Cache-Control": "no-cache", "User-Agent": "deploy-verify"})
    with urllib.request.urlopen(req, timeout=60) as r:
        m = BUILD_ID_RE.search(r.read().decode("utf-8", "ignore"))
        return r.status, (m.group(1) if m else None)


def restart(p, timeout_s=600, interval_s=15):
    """Wait until the new build is what the live site actually serves.

    The deploy itself (azure/webapps-deploy@v3, OneDeploy) restarts the app container.
    Kudu's /api/command runs in the separate SCM container, so it cannot restart or kill
    the app's Node process, and the ARM restart API needs Azure credentials the publish
    profile does not have. Until the container has restarted, the old process can keep
    serving the previous build (or a mix of old and new pages), so instead of sleeping a
    fixed time we poll several pages until every one serves the BUILD_ID we just built.
    """
    run_command(p, "rm -rf /home/site/wwwroot/.next/cache")
    try:
        expected = open(".next/BUILD_ID", encoding="utf-8").read().strip()
    except OSError:
        sys.exit("ERROR: .next/BUILD_ID not found; cannot verify which build is live.")
    print(f"Waiting for {p['site']} to serve build {expected} on {len(VERIFY_PAGES)} pages...")

    pending = list(VERIFY_PAGES)
    deadline = time.time() + timeout_s
    while pending:
        for path in list(pending):
            try:
                status, build = served_build_id(p["site"], path)
            except Exception as e:  # noqa: BLE001
                status, build = getattr(e, "code", "error"), None
            if status == 200 and build == expected:
                print(f"  {path}: new build live")
                pending.remove(path)
            else:
                print(f"  {path}: HTTP {status}, serving {build or 'unknown build'}")
        if not pending:
            break
        if time.time() >= deadline:
            print(f"::error::After {timeout_s}s these pages still do not serve build {expected}: "
                  f"{', '.join(pending)}. Restart the web app in the Azure portal.")
            sys.exit(1)
        time.sleep(interval_s)
    print(f"All checked pages serve build {expected}.")


def deployment_log(p):
    """Print the latest Kudu deployment and its log (explains ZIP/OneDeploy failures)."""
    dep_id = None
    try:
        _, raw = kudu(p, "/api/deployments/latest")
        dep = json.loads(raw)
        dep_id = dep.get("id")
        print(f"--- Latest deployment {dep_id}: status={dep.get('status')} "
              f"complete={dep.get('complete')} message={dep.get('message')!r} ---")
        _, raw = kudu(p, f"/api/deployments/{dep_id}/log")
        for entry in json.loads(raw):
            print(f"{entry.get('log_time', '')}  {entry.get('message', '')}")
            if entry.get("details_url"):
                try:
                    req = urllib.request.Request(entry["details_url"], headers={"Authorization": f'Basic {p["auth"]}'})
                    with urllib.request.urlopen(req, timeout=20) as r:
                        for d in json.loads(r.read())[-30:]:
                            print(f"    {d.get('message', '')}")
                except Exception as e:  # noqa: BLE001
                    print(f"    (details unavailable: {e})")
    except Exception as e:  # noqa: BLE001
        print("Could not fetch deployment log via API:", e)
        if dep_id:
            print(f"--- Direct inspection of deployment {dep_id} on disk ---")
            run_command(p, f"ls -la /home/site/deployments/{dep_id}")
            run_command(p, f"cat /home/site/deployments/{dep_id}/status.json")
        print("--- OneDeploy / Kudu recent logs ---")
        run_command(p, "ls -la /home/LogFiles/kudu/trace")
        run_command(p, "ls -la /home/LogFiles/kudu/deployment")


def logs(p):
    deployment_log(p)
    try:
        _, raw = kudu(p, "/api/vfs/LogFiles/")
        files = [f for f in json.loads(raw) if "docker" in f["name"].lower()]
        if not files:
            print("No Docker log files found.")
            return
        latest = sorted(files, key=lambda f: f["mtime"])[-1]
        req = urllib.request.Request(latest["href"], headers={"Authorization": f'Basic {p["auth"]}'})
        with urllib.request.urlopen(req, timeout=30) as r:
            text = r.read().decode(errors="ignore")
        print(f"--- {latest['name']} (last 60 lines) ---")
        print("\n".join(text.splitlines()[-60:]))
    except Exception as e:  # noqa: BLE001
        print("Could not fetch logs:", e)


if __name__ == "__main__":
    actions = {"target": target, "purge": purge, "restart": restart, "logs": logs}
    if len(sys.argv) != 2 or sys.argv[1] not in actions:
        sys.exit(f"usage: {sys.argv[0]} {{{'|'.join(actions)}}}")
    actions[sys.argv[1]](load_profile())
