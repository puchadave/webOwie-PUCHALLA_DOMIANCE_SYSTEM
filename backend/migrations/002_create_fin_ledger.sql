CREATE TABLE IF NOT EXISTS fin_ledger (
    id SERIAL PRIMARY KEY,
    entity_uuid UUID REFERENCES entity_master(uuid),
    amount NUMERIC(16,2) NOT NULL,
    currency VARCHAR(8) NOT NULL DEFAULT 'EUR',
    description TEXT,
    dms_hash VARCHAR(128),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
