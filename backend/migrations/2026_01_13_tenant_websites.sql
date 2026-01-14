-- Migration: Tenant_Websites Table
CREATE TABLE IF NOT EXISTS Tenant_Websites (
    Website_ID UUID PRIMARY KEY,
    Tenant_ID UUID NOT NULL,
    Domain VARCHAR(255) NOT NULL,
    Template_ID VARCHAR(64) NOT NULL,
    Last_KI_Optimization TIMESTAMP,
    Deployment_Status VARCHAR(16) DEFAULT 'DRAFT'
);
