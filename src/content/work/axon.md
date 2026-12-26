---
company: "Axon"
role: "Senior SRE / Platform Engineer"
dateStart: "04/01/2020"
dateEnd: "Present"
---

Served as Site Reliability Engineer and Platform Engineer in a large-scale production environment across AWS and Azure. Ho Chi Minh City, Vietnam.

- Partnered with security teams on security standards and compliance with industry standards and government regulations globally.
- Used keyless workload identity — EKS IRSA / EKS Pod Identity and AKS Workload Identity — so services reach databases without stored credentials.
- Placed databases on private endpoints within the VPC. Terraform with Terragrunt builds AWS and Azure infrastructure in layers, from foundation (IAM, roles, and policies) to networking (VPC, security groups, firewall, VPN, DNS).
- Moved workloads from self-hosted Rancher on EC2 and Azure VMs to managed EKS (including Auto Mode) and AKS, with Docker, Helm, Kustomize, and OCI packaging to AWS ECR and Azure ACR, plus cluster security, maintenance, and upgrades.
- Operated Argo CD as the GitOps operator; Kargo detects new versions and updates Argo CD. Pull requests merge only after required builds are green and the change is approved.
- Used Argo Rollouts for Canary and Blue/Green delivery with automatic abort and rollback, and zero-downtime continuous deployment across global environments.
- Ran observability from searchable log metrics, time-series data, and cross-call tracing, with 24/7 PagerDuty on-call, incident response, and postmortems.
- Built automated remediation workflows that detect and fix issues, and mentored team members.
