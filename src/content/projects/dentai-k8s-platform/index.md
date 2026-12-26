---
title: "DentAI K8s Platform — Self-Hosted GenAI & RAG on EKS"
summary: "3-layer Kubernetes GenAI and RAG inference platform on AWS EKS: vLLM primary, Amazon Bedrock Nova Lite 24/7 fallback, KEDA Prometheus scale-to-zero, and Aurora Serverless v2 pgvector."
date: "Dec 26 2026"
draft: false
tags:
- Kubernetes
- AWS EKS
- vLLM
- LiteLLM
- KEDA
- Karpenter
- Bedrock
- RAG
- pgvector
- FastAPI
demoUrl: https://hungtran84.github.io/dentai-k8s-platform/
repoUrl: https://github.com/hungtran84/dentai-k8s-platform
---

DentAI K8s Platform is a self-hosted GenAI and RAG inference platform on AWS EKS. It keeps **vLLM** as the primary model and uses **Amazon Bedrock Nova Lite** only as a fallback, so users can chat at any hour without waiting for a GPU cold start, while idle GPU capacity scales back to zero.

## Three layers

| Layer | Role | Components |
|---|---|---|
| **Layer 1: Compute & GPU infrastructure** | EKS foundation and node capacity | Karpenter GPU pool (Spot in development; production can mix Spot and On-Demand), Karpenter `arm64` application pool, regional ECR image mirror, private S3 model weights, EKS Pod Identity |
| **Layer 2: Model inference & gateway** | Serving and routing | LiteLLM gateway with vLLM (`Qwen3-8B-AWQ`) as primary and Bedrock Nova Lite as fallback, Prometheus metrics, KEDA `ScaledObject` for traffic-threshold scale-to-zero, `s5cmd` weight loading from S3 |
| **Layer 3: AI application & platform** | Chat, retrieval, and data | `chat-ui`, FastAPI `rag-service`, embedding service, Aurora PostgreSQL Serverless v2 with `pgvector`, Valkey Serverless cache |

![DentAI K8s Platform — 3-layer system architecture](/images/dentai-system-architecture.png)

## 24/7 hybrid routing

vLLM is always the primary model. LiteLLM calls the vLLM Service directly. When vLLM has no endpoints, the connection fails immediately and LiteLLM falls back to Bedrock Nova Lite instead of holding the request through a cold start.

![24/7 request routing, Bedrock fallback, and scale-to-zero](/images/dentai-request-flow.png)

- **Isolated questions while vLLM is at 0:** Bedrock answers, and the GPU stays down. Up to 4 chat requests in 5 minutes do not wake vLLM.
- **Sustained traffic:** more than 4 requests in 5 minutes causes the Prometheus-backed KEDA scaler to start vLLM from 0 to 1 in the background, while Bedrock keeps answering.
- **vLLM ready:** after a 30-second LiteLLM cooldown, traffic returns to primary vLLM and Bedrock usage drops back to $0.
- **Idle:** after 15 minutes below the threshold, KEDA scales vLLM to 0 and Karpenter consolidates the GPU node.

## Verified live results

| Scenario | Measured |
|---|---|
| vLLM at 0, isolated questions answered by Bedrock Nova Lite | HTTP 200 in **0.59–1.93s**, GPU stays at 0 |
| Burst of 6 requests while vLLM is at 0 | HTTP 200 in **0.35–0.48s** via Bedrock, while KEDA starts vLLM in the background |
| vLLM ready, traffic back on the primary model | HTTP 200 in **3.2s**, no fallback |
| `Qwen3-8B-AWQ` weights (5.7 GiB) downloaded from private S3 with `s5cmd` | **46s** |
| Clean cold start from 0 to 1, including a new GPU node | **~8.5 min** to first HTTP 200; users are answered by Bedrock during that window |
| Scale-to-zero platform TCO | **~$75–$115 / month**, plus a few cents of Bedrock fallback tokens |

The remaining cold-start bottleneck is pulling and unpacking the 9.6 GB vLLM image from regional ECR (about 4m46s). Pre-baking that image into the node image is the clearest way to shorten the GPU startup, and Bedrock covers the wait in the meantime.

## Documentation

Full architecture notes, manifests, deployment guide, and FinOps comparison are on the project documentation site: [DentAI K8s Platform docs](https://hungtran84.github.io/dentai-k8s-platform/). Source: [github.com/hungtran84/dentai-k8s-platform](https://github.com/hungtran84/dentai-k8s-platform).
