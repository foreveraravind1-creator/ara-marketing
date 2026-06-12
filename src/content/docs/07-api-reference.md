# API Reference & Integrations

AR Automator Ext exposes a FastAPI REST backend. Routes are protected via HTTP Basic Authentication or Internal API Keys (`X-Internal-API-Key`).

```mermaid
sequenceDiagram
    participant Ext as Chrome Extension
    participant API as FastAPI Backend
    participant DB as SQLite/Postgres
    participant Vapi as Vapi.ai

    Ext->>API: POST /receive-claim (Payload)
    API->>DB: Insert Pending Claim
    API-->>Ext: 200 OK
    
    API->>API: Trigger Async Celery Task
    API->>Vapi: POST /api/trigger-bot/{claim_id}
    Vapi-->>API: 200 Call Dispatched
```

## 1. Webhook Ingestion (`/receive-claim`)
**Method:** POST
**Description:** The primary entry point for the Chrome Extension scraper to push denied claims into the SQLite/Postgres database.
**Payload Schema (`ClaimData`):**
```json
[
  {
    "claimId": "BHC-033928",
    "patientName": "Sarah Brown",
    "status": "Denied",
    "payer": "UnitedHealthcare"
  }
]
```

## 2. Trigger Bot (`/api/trigger-bot/{claim_id}`)
**Method:** POST
**Description:** Dispatches a specific claim to the Vapi.ai calling engine. 
**Auth:** Requires `X-Internal-API-Key` header or valid Basic Auth.
**Notes:** Checks the `vapi_call_id` to enforce idempotency (preventing duplicate simultaneous calls to the same payer).

---

## Satellite Microservices (`v2_sat.py`)
These are stateless, in-memory APIs that bypass the Celery/Database orchestration.

### `POST /api/v2/satellite/edi-heal`
Pass raw claim JSON to have clerical errors patched automatically.

### `POST /api/v2/satellite/qa`
Send a raw AI call transcript to receive an automated Quality Assurance score across 7 compliance metrics.

### `POST /api/v2/satellite/denial-triage`
**Payload:** `{"denial_code": "CO-45", "claim_status": "Denied"}`
**Response:** `{"action": "Write Off", "reason": "Standard contractual adjustment.", "new_status": "Contractual Adjustment"}`

### `POST /api/v2/satellite/ivr-path`
**Payload:** `{"payer": "UnitedHealthcare", "goal": "Claim Status"}`
**Response:** `{"sequence": ["1", "3", "2"], "wait_times": [5, 2, 4], "notes": "Dynamic extraction."}`
