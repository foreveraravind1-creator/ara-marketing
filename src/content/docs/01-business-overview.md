# Business Overview

**AR Automator Ext** is a comprehensive, AI-driven Revenue Cycle Management (RCM) platform designed to eliminate manual medical billing follow-ups. By combining deterministic rule engines with conversational AI (Vapi, 11Labs, Groq, and Ollama), it transforms the denial resolution process from a labor-intensive chore into an autonomous, self-healing pipeline.

## Core Value Proposition

Medical billing denials cost US healthcare providers billions annually, with the average manual follow-up phone call costing over $25 in FTE time and taking 14+ days to resolve. 

AR Automator Ext replaces this manual process by:
- **Reducing Cost:** Lowering the cost of a follow-up to < $0.50 per API execution.
- **Increasing Speed:** Attempting resolutions within 1 hour of a denial being posted.
- **Improving Accuracy:** Leveraging a self-learning loop (ChromaDB) that remembers exact payer idiosyncrasies from past failed calls.

## The End-to-End Claim Journey

```mermaid
sequenceDiagram
    participant EHR as 🏥 EHR / Clearinghouse
    participant Extract as 👁️ Data Extractor
    participant Brain as 🧠 Denial Triage
    participant Vapi as 🗣️ Voice AI
    participant Payer as 🏢 Insurance Payer
    participant QA as ⚖️ AI QA Scorer

    EHR->>Extract: Claim Marked Denied
    Extract->>Brain: Extract Patient/NPI/TaxID seamlessly
    Brain->>Brain: Analyze CARC/RARC Codes
    
    alt Deterministic Routing (80%)
        Brain-->>EHR: Auto-reprocess / Bill to Patient
    else Phone Call Required (20%)
        Brain->>Vapi: Prepare IVR Path & Strategy
        Vapi->>Payer: Outbound Dial & Negotiate
        Payer-->>Vapi: Provide Status/Resolution
        Vapi->>QA: Send Transcript
        QA->>Brain: Audit Score (< 8.5 triggers new rules)
    end
```

## Stateful Core vs. Stateless Satellites

To support both enterprise deployment and modular licensing, the product is divided into:
- **Core Platform:** The stateful orchestration engine (FastAPI, SQLite/Postgres, Celery) that manages claim states, dashboard queues, and active telephone dispatches.
- **Satellite Microservices:** A suite of decoupled, stateless REST APIs (`v2_sat`) like the EDI Auto-Healer and AI QA Auditor, which can be integrated independently by third-party RCM vendors.
