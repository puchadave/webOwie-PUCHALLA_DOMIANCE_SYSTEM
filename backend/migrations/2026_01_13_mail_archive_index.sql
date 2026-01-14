-- Migration: Mail_Archive_Index Table
CREATE TABLE IF NOT EXISTS Mail_Archive_Index (
    Message_ID VARCHAR(255) PRIMARY KEY,
    Hash_Body VARCHAR(64) NOT NULL,
    Sender VARCHAR(255) NOT NULL,
    Recipients TEXT[] NOT NULL,
    Legal_Type VARCHAR(32) NOT NULL,
    DMS_Reference UUID NOT NULL,
    Archived_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
