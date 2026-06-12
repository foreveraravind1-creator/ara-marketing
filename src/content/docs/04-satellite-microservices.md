# Satellite Microservices

To maintain a scalable and easily integratable platform, specific high-value, stateless logic is decoupled from the main Celery/Database orchestration. These are hosted under `/api/v2/satellite` and are strictly designed to execute instantly in-memory.

This architecture allows RCM vendors or external systems (like an n8n webhook) to consume individual features without adopting the entire AR Automator state machine.

## Available Satellite Endpoints

```mermaid
graph TD
    Client[🏢 External BPO / RCM Vendor] --> Gateway[🌐 API Gateway]

    subgraph Stateless APIs ["/api/v2/satellite"]
        Gateway --> EDI[🩹 EDI Auto-Healer]
        Gateway --> QA[⚖️ QA Call Auditor]
        Gateway --> Triage[🔀 Denial Triage Router]
        Gateway --> IVR[📞 Dynamic IVR Pathing Engine]
    end

    EDI -->|Fixes| 835[📄 Malformed 835/837 Payloads]
    QA -->|Scores| Transcripts[📝 Raw Call Transcripts]
    Triage -->|Maps| CARC[🔖 CARC/RARC Codes]
    IVR -->|Extracts| DTMF[🔢 Payer DTMF Sequences]

    style Client fill:#1e293b,stroke:#f87171,color:#fff
    style Gateway fill:#0f172a,stroke:#fff,color:#fff
    style EDI fill:#0f172a,stroke:#38bdf8,color:#fff
    style QA fill:#0f172a,stroke:#4ade80,color:#fff
    style Triage fill:#0f172a,stroke:#fbbf24,color:#fff
    style IVR fill:#0f172a,stroke:#c084fc,color:#fff
```
