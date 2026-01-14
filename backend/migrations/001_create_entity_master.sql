CREATE TABLE IF NOT EXISTS entity_master (
    uuid UUID PRIMARY KEY,
    legal_status VARCHAR(32) NOT NULL,
    financial_score FLOAT NOT NULL DEFAULT 0.0,
    verification_seal BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
