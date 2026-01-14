-- Migration: Agency_Users Table
CREATE TABLE IF NOT EXISTS Agency_Users (
    User_ID UUID PRIMARY KEY,
    Tenant_ID UUID REFERENCES Agency_Tenants(Tenant_ID),
    Role VARCHAR(16) NOT NULL,
    Is_Global_Admin BOOLEAN DEFAULT FALSE
);
