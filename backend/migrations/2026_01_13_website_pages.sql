-- Migration: Website_Pages Table
CREATE TABLE IF NOT EXISTS Website_Pages (
    Page_ID UUID PRIMARY KEY,
    Website_ID UUID NOT NULL,
    Path VARCHAR(128) NOT NULL,
    Title_KI VARCHAR(255),
    Content_KI TEXT,
    SEO_Meta_KI JSONB
);
