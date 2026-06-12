# Security, Compliance, & Data Privacy

Due to the nature of medical billing and outbound telephony, AR Automator Ext operates under strict HIPAA compliance boundaries, ensuring Protected Health Information (PHI) is secured at rest and in transit.

## 1. Data Encryption at Rest
All auditable events involving PHI access, configuration changes, or deleted claims are written to the `system_audit_log` table.
- **Fernet Encryption:** The `details` column of this table uses symmetric Fernet encryption (via the `AUDIT_LOG_SECRET` environment variable) to ensure that even if the database file is compromised, the audit trail details remain unreadable.

## 2. PHI Masking (The Guardrail)

Before any data is dispatched to external LLM providers (e.g., Groq) or Voice APIs (Vapi.ai), it must pass through `hallucination_checker.py` and `scramble_phi.py`.

```mermaid
flowchart TD
    Raw[Raw Claim Data containing PHI] --> Engine[Guardrail Engine]
    
    subgraph Data Masking
        Engine --> M1[Deterministic Verification]
        Engine --> M2[Scrambling / Anonymization]
    end

    M1 -. Verifies .-> NPI(NPI, Tax ID, Member ID)
    M2 -. Masks .-> Names(Patient Names, DOBs)

    M1 --> Safe[Sanitized Safe Payload]
    M2 --> Safe

    Safe --> Groq((Groq LLM))
    Safe --> Vapi((Vapi.ai))

    style Raw fill:#450a0a,stroke:#ef4444,color:#fff
    style Safe fill:#064e3b,stroke:#10b981,color:#fff
    style Engine fill:#1e293b,stroke:#38bdf8,color:#fff
```

## 3. Data in Transit & Network Security
- **Strict-Transport-Security (HSTS):** Enforced via the `SecurityHeadersMiddleware` in `main.py`.
- **HTTPS Redirects:** The application automatically forces HTTPS redirection if `ENFORCE_HTTPS=1`.
- **CORS Policies:** Configured via `ALLOWED_ORIGINS` to ensure only the authorized Chrome Extension or trusted internal domains can post to `/receive-claim`.
- **Trusted Hosts:** SOC 2 Infrastructure Security relies on `ALLOWED_HOSTS` to prevent host header injection attacks.

## 4. Role-Based Access Control (RBAC)
The Manager Dashboard utilizes HTTP Basic Auth tied to environment credentials (`MANAGER_USERNAME`, `AGENT_USERNAME`). 
- **Agents** are restricted from viewing aggregate financial reporting or modifying global settings (`hitl_enabled`).
- **Webhooks** (like n8n) bypass Basic Auth and rely on a secure `X-Internal-API-Key` to trigger endpoints.
