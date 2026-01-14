-- Migration: Chronos_Feed Table
CREATE TABLE IF NOT EXISTS Chronos_Feed (
    Article_ID UUID PRIMARY KEY,
    Source_Vector VARCHAR(255) NOT NULL,
    Content_Type VARCHAR(32) NOT NULL,
    Media_Assets JSONB,
    SEO_Performance_Score FLOAT DEFAULT 0.0
);
