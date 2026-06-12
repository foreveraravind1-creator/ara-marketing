# DevOps & Deployment

This document covers the deployment pipeline, background service architecture, and logging practices for running AR Automator Ext in production.

## 1. Architecture Infrastructure
The application is not entirely monolithic. It relies heavily on asynchronous message brokering:
- **FastAPI (Uvicorn):** Serves the Manager Dashboard and synchronous API endpoints.
- **Redis:** Operates as the message broker.
- **Celery:** Consumes tasks from Redis to execute heavy, long-running Python functions (like `vapi_trigger.py` or AI scoring) without blocking the web server.

## 2. Production Deployment (WSL/Linux)
Currently, the primary pipeline is designed for native Linux execution rather than Docker containerization. 
The script `start_production_wsl.sh` is used to orchestrate the boot sequence:

```mermaid
flowchart TD
    Start((start_production_wsl.sh)) --> Redis[1. Boot Redis Server]
    Start --> Ollama[2. Boot Ollama Daemon]
    Ollama -.-> Model[(Warm up llama3.1:8b)]
    Start --> n8n[3. Boot n8n Webhooks]
    Start --> Celery[4. Spawn Celery Worker Thread]
    Start --> API[5. Boot FastAPI Server]

    style Start fill:#f43f5e,stroke:#fff,color:#fff
    style Redis fill:#dc2626,stroke:#fff,color:#fff
    style Ollama fill:#38bdf8,stroke:#fff,color:#fff
    style Celery fill:#4ade80,stroke:#fff,color:#1e293b
    style API fill:#10b981,stroke:#fff,color:#fff
```

*Note: Future phases plan to introduce `Dockerfile` and Kubernetes (K8s) manifests to fully containerize the Celery, Redis, and FastAPI components into isolated pods.*

## 3. Observability, Logging, & Alerting
Because Celery operates asynchronously, tracking failures is critical.
- **Trace IDs:** The `main.py` middleware injects a unique `X-Correlation-ID` into every HTTP request, allowing you to trace an API call directly to its resulting Celery worker logs.
- **Log Files:** 
  - Standard errors are routed to `server_err.log`.
  - Celery worker output streams to `celery_out.log` and `celery_err.log`.
- **Self-Healing Retry Logic:** The background function `detect_and_requeue_failed_calls()` scans the database every 30 minutes for claims stuck in the `Vapi Dispatched` state with no webhook returned. It automatically re-queues them up to a `MAX_AUTO_RETRIES` limit before throwing a "Manual Review Required" alert to the dashboard exception queue.
