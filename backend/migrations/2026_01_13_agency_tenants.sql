-- Migration: Agency_Tenants Table
CREATE TABLE IF NOT EXISTS Agency_Tenants (
    Tenant_ID UUID PRIMARY KEY,
    Company_Name VARCHAR(255) NOT NULL,
    Subscription_Plan VARCHAR(32) NOT NULL,
    Instance_Status VARCHAR(32) NOT NULL,
    Isolated_DB_Schema VARCHAR(64) NOT NULL
);
