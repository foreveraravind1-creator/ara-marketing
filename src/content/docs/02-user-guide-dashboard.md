# Manager Dashboard User Guide

The Manager Dashboard is a secure, web-based command center offering real-time visibility into the autonomous RCM pipeline. It is designed for Billing Managers and AR Agents to oversee the AI's performance and intervene when necessary.

## Accessing the Dashboard

The dashboard is served via the primary FastAPI instance at `http://localhost:8000/dashboard`.
It is protected by HTTP Basic Authentication and Role-Based Access Control (RBAC).

- **Manager Role:** Full access to financial metrics, FTE analytics, and the exception queue.
- **Agent Role:** Restricted access focused strictly on handling manual exceptions and mentorship logs.

## Key Features & Operations

### 1. Live Timeline & Metrics
At the top of the dashboard, you will see real-time aggregations of:
- **Processing Success Rate:** The percentage of claims successfully moved to "Paid" or "Resolved".
- **Actionable Denials:** The number of claims currently stuck in the Exception Queue.
- **Bot Call Attempts:** Total outbound AI calls made.
Clicking any metric drills down into the specific claims comprising that number.

### 2. The Exception Queue (Human-In-The-Loop)
Claims that fail the deterministic logic, score poorly in QA, or exceed the `MAX_AUTO_RETRIES` (default 5) are routed to the Exception Queue.

**Triggering the AI (HITL):**
If a claim requires manual review before a call, an agent can review the claim data, adjust parameters, and click the **"Trigger AI"** button. This bypasses the wait state and instantly queues the Celery worker to dispatch the Vapi call.

### 3. Reviewing QA Scores
Every AI-generated call is graded by the internal **QA Auditor**. 
- Scores **> 9.5** are saved as "Gold Standard" transcripts to instruct the LLM on future calls.
- Scores **< 8.5** trigger an automated analysis to extract the failure reason and save a learned rule (via ChromaDB) so the bot doesn't make the same mistake twice.

### 4. Claim Auto-Progression
You do not need to read transcripts to know the outcome. The backend parses the AI's post-call summary and automatically updates the Claim Status to actionable states.

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> VapiDispatched : Trigger AI
    VapiDispatched --> QA_Audit : Call Complete
    
    QA_Audit --> PaidConfirmed : Score > 8.5
    QA_Audit --> AppealRequired : Score > 8.5
    QA_Audit --> ExceptionQueue : Score < 8.5
    
    ExceptionQueue --> Pending : Human Reviewed
```
