# Core Architecture & AI Engines

AR Automator Ext relies on a deeply integrated "Five Layer" architecture, driven by a series of sophisticated Python engines to ensure safe and highly accurate autonomous RCM operations.

## The Five Layers

```mermaid
graph TD
    A(((👁️ Data Ingestion))) --> B[(🗄️ FastAPI + SQLite Hub)]
    B --> C{🧠 Decision Engines}
    C --> D[🛡️ Safety & HIPAA Layer]
    D --> E(((🗣️ Vapi & Groq Execution)))
    
    style A fill:#0f172a,stroke:#38bdf8,color:#fff
    style B fill:#0f172a,stroke:#38bdf8,color:#fff
    style C fill:#0f172a,stroke:#60a5fa,color:#fff
    style D fill:#0f172a,stroke:#4ade80,color:#fff
    style E fill:#0f172a,stroke:#f472b6,color:#fff
```

## Deep Dive: Python Engines

```mermaid
flowchart LR
    subgraph Triage ["denial_analyzer.py"]
        D1(CARC/RARC Codes) --> D2{Rule Match?}
        D2 -- Yes --> D3[Deterministic Tier 1]
        D2 -- No --> D4[Llama 3.1 Tier 2 Fallback]
    end

    subgraph Risk ["decision_risk_engine.py"]
        R1(Strategy) --> R2(Pre-Strategy Risk)
        R2 --> R3(Pre-Dispatch Risk)
        R3 --> R4(Pre-Action Risk)
        R4 -. Queries .-> R5[(ChromaDB Past Failures)]
    end

    subgraph Safety ["hallucination_checker.py"]
        S1(Payload) --> S2[Pass 1: Mask PHI]
        S2 --> S3[Pass 2: Semantic Audit]
    end

    subgraph Dispatch ["vapi_trigger.py"]
        V1[Lookup Payer Number] --> V2[Load Acoustic Tuning]
        V2 --> V3[Prepare IVR DTMF Sequence]
        V3 --> V4((Dispatch to Vapi))
    end

    Triage --> Risk
    Risk --> Safety
    Safety --> Dispatch

    style D3 fill:#1e293b,stroke:#38bdf8,color:#fff
    style D4 fill:#1e293b,stroke:#f472b6,color:#fff
    style R5 fill:#1e293b,stroke:#fbbf24,color:#fff
    style V4 fill:#1e293b,stroke:#4ade80,color:#fff
```
