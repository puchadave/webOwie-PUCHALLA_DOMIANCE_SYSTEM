class ShopwareConnector:
    def __init__(self, base_url, client_id, client_secret, db):
        self.base_url = f"{base_url}/api"
        self.auth_url = f"{base_url}/api/oauth/token"
        self.client_id = client_id
        self.client_secret = client_secret
        self.db = db
        self.token = None

    async def get_access_token(self):
        payload = {
            "grant_type": "client_credentials",
            "client_id": self.client_id,
            "client_secret": self.client_secret
        }
        # Request an Shopware OAuth
        # self.token = response.json()['access_token']
        return self.token

    async def sync_stock(self, sku, new_stock):
        header = {"Authorization": f"Bearer {self.token}"}
        product_id = self.db.get_mapping(sku, "shopware_id")
        payload = {"stock": new_stock}
        # PATCH /api/product/{product_id}
        # ...API-Call...
        pass
