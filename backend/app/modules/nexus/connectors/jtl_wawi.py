class JTLWawiConnector:
    def __init__(self, base_url, api_key):
        self.base_url = base_url
        self.api_key = api_key

    async def push_order(self, order_data):
        header = {"Authorization": f"Bearer {self.api_key}"}
        # POST /orders
        # ...API-Call...
        pass

    async def update_stock(self, sku, new_stock):
        header = {"Authorization": f"Bearer {self.api_key}"}
        # PATCH /products/{sku}/stock
        # ...API-Call...
        pass
