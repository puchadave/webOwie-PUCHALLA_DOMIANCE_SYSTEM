import logging

class IntegrityScanner:
    def __init__(self, db, stripe, tenants, modules):
        self.db = db
        self.stripe = stripe
        self.tenants = tenants
        self.modules = modules

    async def run_full_scan(self):
        results = {}
        # 1. DB Isolation Check
        results['db_isolation'] = self._check_db_isolation()
        # 2. Stripe Handshake Check
        results['stripe_handshake'] = await self._check_stripe_handshake()
        # 3. Module Health Checks
        results['modules'] = self._check_modules()
        # 4. Tenant Provisioning Test
        results['tenant_provisioning'] = await self._test_tenant_provisioning()
        # 5. Log summary
        logging.info(f"Integrity Scan Results: {results}")
        return results

    def _check_db_isolation(self):
        # Prüft, ob alle Tenants nur Zugriff auf ihr eigenes Schema haben
        try:
            for tenant in self.tenants:
                if not self.db.verify_schema_isolation(tenant):
                    return False
            return True
        except Exception as e:
            logging.error(f"DB Isolation Error: {e}")
            return False

    async def _check_stripe_handshake(self):
        # Testet Stripe-API und Webhook-Kommunikation
        try:
            test = await self.stripe.test_connection()
            return test is True
        except Exception as e:
            logging.error(f"Stripe Handshake Error: {e}")
            return False

    def _check_modules(self):
        # Prüft, ob alle Kernmodule geladen und synchron sind
        status = {}
        for m in self.modules:
            status[m.name] = m.is_healthy()
        return status

    async def _test_tenant_provisioning(self):
        # Simuliert die Provisionierung eines Test-Tenants
        try:
            test_id = await self.db.create_test_tenant()
            ok = await self.db.delete_test_tenant(test_id)
            return ok
        except Exception as e:
            logging.error(f"Tenant Provisioning Error: {e}")
            return False
