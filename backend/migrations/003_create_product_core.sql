CREATE TABLE IF NOT EXISTS product_core (
    sku VARCHAR(64) PRIMARY KEY,
    gtin_ean VARCHAR(32),
    acquisition_cost NUMERIC(16,2),
    buffer_stock INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
