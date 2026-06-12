# Data Architecture & Schemas

AR Automator Ext relies on a dual-database approach: a relational SQL database (SQLite/PostgreSQL) for state management and an embedded vector database (ChromaDB) for semantic memory and self-learning.

## Relational Database (SQL)

By default, the system uses SQLite (`claims.db`) for local development and easily migrates to PostgreSQL (`DATABASE_URL`) for production via SQLAlchemy.

```mermaid
erDiagram
    CLAIMS ||--o{ SYSTEM_AUDIT_LOG : "Audited in"
    CLAIMS {
        int claim_id PK
        string patient_name
        string denial_code
        string status "Drives Celery Pipeline"
        int retry_count
    }
    
    PAYER_CONFIGS ||--|| PAYER_VOICE_PROFILES : "extends"
    PAYER_CONFIGS {
        int id PK
        string payer_name
        string base_script
    }
    PAYER_VOICE_PROFILES {
        float voice_speed
        float pitch
        string voice_id
    }
    
    APP_SETTINGS {
        string key PK
        boolean value "e.g. hitl_enabled"
    }

    SYSTEM_AUDIT_LOG {
        int id PK
        timestamp created_at
        json details "Fernet Encrypted PHI"
    }
```

## Vector Database (ChromaDB)

To power the "Self-Learning" loop and the Decision Risk Engine, the system utilizes local ChromaDB collections.

```mermaid
flowchart TD
    Engine{🧠 Decision Risk Engine} --> |Semantic Search| DB[(🗄️ ChromaDB)]
    
    subgraph Collections
        DB --> R[(📜 chroma_rules_db)]
        DB --> T[(🏅 chroma_transcripts_db)]
    end

    R --> |Injects Learned Rules| Active[💬 Active LLM Prompt]
    T --> |Few-Shot Examples| Active

    style Engine fill:#0f172a,stroke:#38bdf8,color:#fff
    style DB fill:#1e293b,stroke:#c084fc,color:#fff
    style R fill:#1e293b,stroke:#fbbf24,color:#fff
    style T fill:#1e293b,stroke:#4ade80,color:#fff
```

## Data Flow & Migrations

- **Alembic** is used for structural relational migrations. The configuration is located in `alembic.ini`.
- For vector data, the databases are ephemeral or persisted locally to `./chroma_rules_db` and are rebuilt via python synchronization scripts (`index_transcripts.py`) if destroyed.
