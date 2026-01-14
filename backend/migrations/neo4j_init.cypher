CREATE CONSTRAINT IF NOT EXISTS ON (n:Entity) ASSERT n.uuid IS UNIQUE;
CREATE CONSTRAINT IF NOT EXISTS ON (n:Account) ASSERT n.id IS UNIQUE;
CREATE CONSTRAINT IF NOT EXISTS ON (n:Product) ASSERT n.sku IS UNIQUE;

// Beispiel für Knoten und Beziehungen
CREATE (e:Entity {uuid: 'demo-uuid', name: 'Demo Corp'})
CREATE (a:Account {id: 'acc-001', type: 'CRM'})
CREATE (p:Product {sku: 'SKU-001', name: 'Demo Product'})
CREATE (e)-[:CONNECTED_TO]->(a)
CREATE (a)-[:REVENUE_STREAM_FROM]->(p)
