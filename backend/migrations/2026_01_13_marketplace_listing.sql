-- Migration: Marketplace_Listing Table
CREATE TABLE IF NOT EXISTS Marketplace_Listing (
    Listing_ID UUID PRIMARY KEY,
    Product_Ref VARCHAR(64) NOT NULL,
    Platforms JSONB NOT NULL,
    AI_Pricing_Strategy VARCHAR(32),
    Last_Sync TIMESTAMP
);
