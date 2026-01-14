-- Migration: Tenant_Ledger Table
CREATE TABLE IF NOT EXISTS Tenant_Ledger (
    Transaction_ID UUID PRIMARY KEY,
    Tenant_ID UUID NOT NULL,
    Service_Type VARCHAR(32) NOT NULL,
    Amount DECIMAL(12,2) NOT NULL,
    Timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Stripe_Invoice_Ref VARCHAR(128)
);
