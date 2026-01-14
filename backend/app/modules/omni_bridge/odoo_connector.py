import xmlrpc.client

class OdooLegacyBridge:
    def __init__(self, url, db, username, password):
        self.url = url
        self.db = db
        self.username = username
        self.password = password
        self.common = xmlrpc.client.ServerProxy(f'{url}/xmlrpc/2/common')
        self.models = xmlrpc.client.ServerProxy(f'{url}/xmlrpc/2/object')
        self.uid = self.common.authenticate(db, username, password, {})

    def fetch_contacts(self):
        return self.models.execute_kw(
            self.db, self.uid, self.password,
            'res.partner', 'search_read',
            [[['is_company', '=', False]]],
            {'fields': ['name', 'email', 'phone']}
        )

    def push_lead(self, lead_data):
        return self.models.execute_kw(
            self.db, self.uid, self.password,
            'crm.lead', 'create',
            [lead_data]
        )
