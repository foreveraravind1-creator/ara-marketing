# Business Overview

**AR Automator Ext** is a comprehensive, AI-driven Revenue Cycle Management (RCM) platform designed to eliminate manual medical billing follow-ups. By combining deterministic rule engines with conversational AI (Vapi, 11Labs, Groq, and Ollama), it transforms the denial resolution process from a labor-intensive chore into an autonomous, self-healing pipeline.

## Core Value Proposition

## Core Value Proposition

```benefits
```

## The End-to-End Claim Journey

```mermaid
flowchart TD
    Trigger[📄 Step 1: Claim Denial Received] --> AI[⚙️ Step 2: AI Analyzes & Extracts Data]
    
    AI --> Decision{🔀 Step 3: Smart Decision Path}
    
    Decision -->|80% of Cases| EasyWin[⚡ Step 4a: Automated Resubmission]
    Decision -->|20% of Cases| Call[🤖 Step 4b: Robot Negotiator Calls Payer]
    
    EasyWin --> Resolve[✅ Step 5: Claim Resolved]
    Call --> Resolve
    
    Resolve -.->|Continuous Learning| DB[(🧠 System Memory Updated)]

    style Trigger fill:#1e293b,stroke:#f87171,color:#fff
    style AI fill:#0f172a,stroke:#38bdf8,color:#fff
    style Decision fill:#0f172a,stroke:#c084fc,color:#fff
    style EasyWin fill:#064e3b,stroke:#4ade80,color:#fff
    style Call fill:#1e293b,stroke:#f472b6,color:#fff
    style Resolve fill:#064e3b,stroke:#10b981,color:#fff
    style DB fill:#1e293b,stroke:#fbbf24,color:#fff
```

## Stateful Core vs. Stateless Satellites

To support both enterprise deployment and modular licensing, the product is divided into:
- **Core Platform:** The stateful orchestration engine (FastAPI, SQLite/Postgres, Celery) that manages claim states, dashboard queues, and active telephone dispatches.
- **Satellite Microservices:** A suite of decoupled, stateless REST APIs (`v2_sat`) like the EDI Auto-Healer and AI QA Auditor, which can be integrated independently by third-party RCM vendors.
