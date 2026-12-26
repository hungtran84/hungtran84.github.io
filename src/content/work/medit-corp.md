---
company: "Medit Corp"
role: "DevOps Architect"
dateStart: "10/01/2023"
dateEnd: "Present"
---

Architected and operated the multi-environment AWS EKS platform and designed a self-hosted GenAI and RAG inference platform on Kubernetes.

- Designed a multi-environment AWS EKS platform with Terraform and Terragrunt, separating foundation, networking, and workload layers so environments stay consistent and reviewable.
- Standardized delivery with Argo CD GitOps and CI/CD pipelines, so application and platform changes move through Git rather than ad-hoc cluster edits.
- Used Karpenter to autoscale GPU and CPU capacity across Spot and On-Demand, including scale-to-zero so idle GPU nodes are removed.
- Designed and proved a 3-layer self-hosted GenAI/RAG inference platform on EKS: compute and GPU infrastructure, model inference and gateway, and the AI application and data plane.
- Ran vLLM with `Qwen3-8B-AWQ` as the primary model, with LiteLLM as the gateway and Amazon Bedrock Nova Lite as an instant 24/7 fallback while vLLM is scaled to zero, not ready, or has no GPU node.
- Scaled inference from real traffic with a KEDA Prometheus trigger on LiteLLM request counts, waking vLLM only after sustained demand and returning it to zero when traffic drops.
- Loaded model weights from private S3 with `s5cmd` and EKS Pod Identity, and pulled the vLLM image from a regional ECR mirror, removing Hugging Face from the startup path.
- Built the retrieval plane on Aurora Serverless v2 with `pgvector`, Valkey Serverless for cache, and a FastAPI RAG service.

**Tech stack:** AWS EKS, Terraform, Terragrunt, Argo CD, Karpenter, KEDA, Kubernetes, vLLM, LiteLLM, Amazon Bedrock, Amazon ECR, Amazon S3, EKS Pod Identity, Aurora PostgreSQL Serverless v2, pgvector, Valkey Serverless, FastAPI, Prometheus
