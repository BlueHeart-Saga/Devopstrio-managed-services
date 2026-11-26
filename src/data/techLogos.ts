// Maps technology names used in service data to a real vendor logo in
// public/assets/tech-logos. Many product names share one vendor (e.g. "Amazon EKS",
// "AWS Lambda" → AWS). Names with no matching logo return null and are not shown
// as tiles, so the Tech Stack grid only ever displays real brand marks.

export interface VendorLogo {
  key: string;
  name: string;
  src: string;
  /** Shorter label for tight logo lockups (defaults to name). */
  short?: string;
}

const L = (key: string, name: string, file: string): VendorLogo => ({ key, name, src: `/assets/tech-logos/${file}` });

const LOGOS = {
  azure: L("azure", "Microsoft Azure", "Microsoft-Azure.svg"),
  aws: L("aws", "Amazon Web Services", "AWS.svg"),
  gcp: L("gcp", "Google Cloud", "Google_Cloud.svg"),
  m365: L("m365", "Microsoft 365", "microsoft-365.svg"),
  defender: L("defender", "Microsoft Defender", "microsoft-defender.svg"),
  kubernetes: L("kubernetes", "Kubernetes", "Kubernetes.svg"),
  cncf: L("cncf", "CNCF Projects", "cncf.svg"),
  hashicorp: L("hashicorp", "HashiCorp", "HashiCorp.svg"),
  docker: L("docker", "Docker", "Docker.svg"),
  github: L("github", "GitHub", "GitHub.svg"),
  gitlab: L("gitlab", "GitLab", "GitLab.svg"),
  jenkins: L("jenkins", "Jenkins", "Jenkins.svg"),
  datadog: L("datadog", "Datadog", "Datadog.svg"),
  dynatrace: L("dynatrace", "Dynatrace", "Dynatrace.svg"),
  newrelic: L("newrelic", "New Relic", "New_Relic.svg"),
  pagerduty: L("pagerduty", "PagerDuty", "PagerDuty.svg"),
  servicenow: L("servicenow", "ServiceNow", "Service_now.svg"),
  mongodb: L("mongodb", "MongoDB", "MongoDB.svg"),
  snowflake: L("snowflake", "Snowflake", "Snowflake.svg"),
  databricks: L("databricks", "Databricks", "Databricks.svg"),
  elastic: L("elastic", "Elastic", "Elastic.svg"),
  confluent: L("confluent", "Confluent", "Confluent.svg"),
  cloudflare: L("cloudflare", "Cloudflare", "Cloud_flaire.svg"),
  akamai: L("akamai", "Akamai", "Akamai.svg"),
  crowdstrike: L("crowdstrike", "CrowdStrike", "crowdstrike.svg"),
  cyberark: L("cyberark", "CyberArk", "cyberark.svg"),
  veeam: L("veeam", "Veeam", "veeam.svg"),
  acronis: L("acronis", "Acronis", "acronis.svg"),
  vmware: L("vmware", "VMware", "vmware.svg"),
  redhat: L("redhat", "Red Hat", "red_hat.svg"),
  nutanix: L("nutanix", "Nutanix", "Nutinix.svg"),
  cisco: L("cisco", "Cisco", "cisco.svg"),
  powerbi: L("powerbi", "Power BI", "powerbi.svg"),
  ninjaone: L("ninjaone", "NinjaOne", "ninja-one.svg"),
  openai: L("openai", "OpenAI", "openai.svg"),
  oracle: L("oracle", "Oracle Cloud", "Oracle_Cloud.svg"),
  ibm: L("ibm", "IBM Cloud", "IBM_Cloud.svg"),
  sap: L("sap", "SAP", "sap.svg"),
  // Simple Icons (CC0, simple-icons@13.21.0), recoloured light for the dark theme: si-*.svg
  qualys: L("qualys", "Qualys", "si-qualys.svg"),
  fortinet: L("fortinet", "Fortinet", "si-fortinet.svg"),
  paloalto: { ...L("paloalto", "Palo Alto Networks", "si-paloaltonetworks.svg"), short: "Palo Alto" },
  postgresql: L("postgresql", "PostgreSQL", "si-postgresql.svg"),
  mysql: L("mysql", "MySQL", "si-mysql.svg"),
  redis: L("redis", "Redis", "si-redis.svg"),
  ansible: L("ansible", "Ansible", "si-ansible.svg"),
  ubuntu: L("ubuntu", "Ubuntu", "si-ubuntu.svg"),
  dell: L("dell", "Dell", "si-dell.svg"),
  datto: L("datto", "Datto", "si-datto.svg"),
  proxmox: L("proxmox", "Proxmox", "si-proxmox.svg"),
  netapp: L("netapp", "NetApp", "si-netapp.svg"),
  ubiquiti: L("ubiquiti", "Ubiquiti", "si-ubiquiti.svg"),
  okta: L("okta", "Okta", "si-okta.svg"),
  zendesk: L("zendesk", "Zendesk", "si-zendesk.svg"),
  jira: L("jira", "Jira", "si-jira.svg"),
  slack: L("slack", "Slack", "si-slack.svg"),
  grafana: L("grafana", "Grafana", "si-grafana.svg"),
  helm: L("helm", "Helm", "si-helm.svg"),
  argo: L("argo", "Argo", "si-argo.svg"),
  prometheus: L("prometheus", "Prometheus", "si-prometheus.svg"),
  istio: L("istio", "Istio", "si-istio.svg"),
  nginx: L("nginx", "NGINX", "si-nginx.svg"),
  sonarqube: L("sonarqube", "SonarQube", "si-sonarqube.svg"),
  trivy: L("trivy", "Trivy", "si-trivy.svg"),
  opentofu: L("opentofu", "OpenTofu", "si-opentofu.svg"),
  python: L("python", "Python", "si-python.svg"),
  nvidia: L("nvidia", "NVIDIA", "si-nvidia.svg"),
  teamviewer: L("teamviewer", "TeamViewer", "si-teamviewer.svg"),
  anydesk: L("anydesk", "AnyDesk", "si-anydesk.svg"),
  wireshark: L("wireshark", "Wireshark", "si-wireshark.svg"),
  apple: L("apple", "Apple", "si-apple.svg"),
  splunk: L("splunk", "Splunk", "si-splunk.svg"),
} as const;

// Order matters: the first matching rule wins (specific products before broad clouds).
const RULES: [RegExp, VendorLogo][] = [
  [/\bdefender\b|\bsentinel\b(?!one)/i, LOGOS.defender],
  [/^(microsoft 365|exchange online|sharepoint|microsoft teams|(microsoft )?intune|(microsoft )?entra|conditional access|windows autopilot|windows 365)/i, LOGOS.m365],
  [/power ?bi/i, LOGOS.powerbi],
  [/azure|^aks$|^avd$|\bbicep\b|expressroute|key vault|cosmos db|log analytics|fslogix|managed disks|recovery services vault|blob storage|application gateway|^private link$|management groups|geo-redundant|grs storage|sql managed instance|reserved vm instances|virtual machine scale sets|microsoft cost management/i, LOGOS.azure],
  [/\baws\b|amazon|^eks$|route 53|cloudformation|^direct connect$|^transit gateway$|^s3\b|guardduty|^compute optimizer$|^compute savings plans$|karpenter|^codepipeline$|^auto scaling$|^alb$|application load balancer|ebs gp3|^performance insights$|cost and usage report/i, LOGOS.aws],
  [/google|\bgcp\b|\bgke\b|bigquery|cloud sql|cloud run|cloud armor|cloud build|anthos|alloydb|cloud storage|cloud spanner|compute engine|security command center|^scc\b|vpc service controls|shared vpc|cloud interconnect|cloud monitoring|cloud logging|looker|artifact registry|eventarc|cloud functions|config connector|persistent disk|cloud dns|cloud router|cloud load balancing|cloud iam|cloud kms|cloud billing|cloud asset inventory|cloud deploy|cloud operations suite|organization policies|resource hierarchy|binary authorization|private service connect|multi-cluster ingress|^spot vms$|^vm manager$|committed use discounts|active assist/i, LOGOS.gcp],
  [/kubernetes/i, LOGOS.kubernetes],
  // Project-specific logos win over the generic CNCF mark
  [/^helm$/i, LOGOS.helm],
  [/^argo/i, LOGOS.argo],
  [/^prometheus/i, LOGOS.prometheus],
  [/^istio/i, LOGOS.istio],
  [/grafana/i, LOGOS.grafana],
  [/^(keda|cilium|flux|kyverno|opa gatekeeper|cert-manager|jaeger|opentelemetry)/i, LOGOS.cncf],
  [/^opentofu$/i, LOGOS.opentofu],
  [/terraform|hashicorp/i, LOGOS.hashicorp],
  [/docker/i, LOGOS.docker],
  [/github/i, LOGOS.github],
  [/gitlab/i, LOGOS.gitlab],
  [/jenkins/i, LOGOS.jenkins],
  [/datadog/i, LOGOS.datadog],
  [/dynatrace/i, LOGOS.dynatrace],
  [/new relic/i, LOGOS.newrelic],
  [/pagerduty/i, LOGOS.pagerduty],
  [/servicenow/i, LOGOS.servicenow],
  [/mongodb/i, LOGOS.mongodb],
  [/snowflake/i, LOGOS.snowflake],
  [/databricks/i, LOGOS.databricks],
  [/\belastic\b/i, LOGOS.elastic],
  [/confluent/i, LOGOS.confluent],
  [/cloudflare/i, LOGOS.cloudflare],
  [/akamai/i, LOGOS.akamai],
  [/crowdstrike/i, LOGOS.crowdstrike],
  [/cyberark/i, LOGOS.cyberark],
  [/veeam/i, LOGOS.veeam],
  [/acronis/i, LOGOS.acronis],
  [/vmware|esxi|vsphere|\bhcx\b/i, LOGOS.vmware],
  [/red hat|\brhel\b/i, LOGOS.redhat],
  [/nutanix/i, LOGOS.nutanix],
  [/cisco|meraki/i, LOGOS.cisco],
  [/ninjaone|ninjaremote/i, LOGOS.ninjaone],
  [/openai/i, LOGOS.openai],
  [/oracle/i, LOGOS.oracle],
  [/\bibm\b/i, LOGOS.ibm],
  [/^sap\b/i, LOGOS.sap],
  // Simple Icons additions (cloud-hosted variants such as "Azure Database for PostgreSQL"
  // are matched by the cloud rules above first).
  [/qualys/i, LOGOS.qualys],
  [/fortinet|fortigate/i, LOGOS.fortinet],
  [/palo alto/i, LOGOS.paloalto],
  [/^postgres/i, LOGOS.postgresql],
  [/^mysql$/i, LOGOS.mysql],
  [/^redis$/i, LOGOS.redis],
  [/^ansible/i, LOGOS.ansible],
  [/ubuntu/i, LOGOS.ubuntu],
  [/^dell\b/i, LOGOS.dell],
  [/^datto/i, LOGOS.datto],
  [/proxmox/i, LOGOS.proxmox],
  [/netapp/i, LOGOS.netapp],
  [/ubiquiti|unifi/i, LOGOS.ubiquiti],
  [/^okta/i, LOGOS.okta],
  [/zendesk/i, LOGOS.zendesk],
  [/^jira/i, LOGOS.jira],
  [/^slack/i, LOGOS.slack],
  [/nginx/i, LOGOS.nginx],
  [/sonarqube/i, LOGOS.sonarqube],
  [/^trivy$/i, LOGOS.trivy],
  [/^python$/i, LOGOS.python],
  [/nvidia/i, LOGOS.nvidia],
  [/teamviewer/i, LOGOS.teamviewer],
  [/anydesk/i, LOGOS.anydesk],
  [/wireshark/i, LOGOS.wireshark],
  [/^apple\b|^filevault$/i, LOGOS.apple],
  [/splunk/i, LOGOS.splunk],
];

export type VendorKey = keyof typeof LOGOS;

/** Look up vendor logos by key, in the given order. */
export function vendorLogos(keys: VendorKey[]): VendorLogo[] {
  return keys.map((k) => LOGOS[k]);
}

export function logoForTechnology(name: string): VendorLogo | null {
  for (const [re, logo] of RULES) if (re.test(name)) return logo;
  return null;
}

export interface VendorTile extends VendorLogo {
  /** Product names from the service data that map to this vendor. */
  products: string[];
}

/** One tile per vendor, in first-seen order, with the products that map to it. */
export function vendorTilesFor(technologies: string[]): VendorTile[] {
  const tiles = new Map<string, VendorTile>();
  for (const tech of technologies) {
    const logo = logoForTechnology(tech);
    if (!logo) continue;
    const tile = tiles.get(logo.key) ?? { ...logo, products: [] };
    if (!tile.products.includes(tech)) tile.products.push(tech);
    tiles.set(logo.key, tile);
  }
  return Array.from(tiles.values());
}
