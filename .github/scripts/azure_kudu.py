#!/usr/bin/env python3
"""Small helper for the Azure Web App deploy workflow.

Everything (app name, Kudu URL, site URL, credentials) is read from the
publish profile passed in the PROFILE environment variable, so the same script
works for the QA and production web apps.

Usage:
  azure_kudu.py target    # write app_name / site_url to $GITHUB_OUTPUT
  azure_kudu.py purge     # remove stale .next build output before deploy
  azure_kudu.py restart   # restart the app and warm it up
  azure_kudu.py logs      # print the tail of the latest Docker log
"""
import base64
import json
import os
import sys
import time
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


def kudu(p, path, method="GET", body=None, timeout=20):
    req = urllib.request.Request(
        f'{p["scm"]}{path}',
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Authorization": f'Basic {p["auth"]}', "Content-Type": "application/json"},
        method=method,
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.status, r.read()


def run_command(p, cmd):
    try:
        status, out = kudu(p, "/api/command", "POST", {"command": cmd, "dir": "/home/site/wwwroot"})
        print(f"[{cmd}] -> {status} {out.decode(errors='ignore')[:300]}")
    except Exception as e:  # noqa: BLE001 - best effort, never fail the deploy here
        print(f"[{cmd}] note: {e}")


def target(p):
    out = os.environ.get("GITHUB_OUTPUT")
    lines = [f'app_name={p["app_name"]}', f'site_url={p["site"]}']
    if out:
        with open(out, "a", encoding="utf-8") as f:
            f.write("\n".join(lines) + "\n")
    print("Deploy target:", p["app_name"], p["site"])


def purge(p):
    for cmd in ["rm -rf /home/site/wwwroot/.next", "rm -rf /home/site/wwwroot/.next_cache"]:
        run_command(p, cmd)


def restart(p):
    run_command(p, "rm -rf /home/site/wwwroot/.next/cache")
    try:
        status, _ = kudu(p, "/api/restart", "POST")
        print("Kudu restart:", status)
    except Exception as e:  # noqa: BLE001
        print("Kudu restart note:", e)
        run_command(p, "killall node")

    print("Waiting 25 seconds for the app to restart...")
    time.sleep(25)
    for path in ["/", "/managed-services/cloud-managed-services"]:
        url = f'{p["site"]}{path}?warmup={int(time.time())}'
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                print(f"Warm-up {path}: {r.status} ({len(r.read())} bytes)")
        except Exception as e:  # noqa: BLE001
            print(f"Warm-up {path} note: {e}")


def deployment_log(p):
    """Print the latest Kudu deployment and its log (explains ZIP/OneDeploy failures)."""
    try:
        _, raw = kudu(p, "/api/deployments/latest")
        dep = json.loads(raw)
        print(f"--- Latest deployment {dep.get('id')}: status={dep.get('status')} "
              f"complete={dep.get('complete')} message={dep.get('message')!r} ---")
        _, raw = kudu(p, f"/api/deployments/{dep['id']}/log")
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
        print("Could not fetch deployment log:", e)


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
