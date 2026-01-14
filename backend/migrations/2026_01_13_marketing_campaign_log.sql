-- Migration: Marketing_Campaign_Log Table
CREATE TABLE IF NOT EXISTS Marketing_Campaign_Log (
    Lead_ID UUID PRIMARY KEY,
    Persona_Used VARCHAR(64) NOT NULL,
    Engagement_Score FLOAT DEFAULT 0.0,
    Next_Action_Trigger TIMESTAMP
);
