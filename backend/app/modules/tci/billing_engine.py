class TCIBillingEngine:
    def __init__(self, stripe_client, db_interface):
        self.stripe = stripe_client
        self.db = db_interface

    async def track_and_charge(self, tenant_id, service_id, usage_amount):
        """
        Verrechnet eine genutzte Leistung in Echtzeit.
        """
        price = self.db.get_service_price(service_id)
        total_cost = price * usage_amount
        if not self._check_payment_eligibility(tenant_id):
            raise PermissionError("Zahlungspflichtige Leistung blockiert: Kein aktives Abo.")
        self.stripe.SubscriptionItem.create_usage_record(
            tenant_id.stripe_sub_item_id,
            quantity=usage_amount,
            timestamp=int(time.time()),
            action='increment'
        )
        self.db.log_transaction(tenant_id, service_id, total_cost)
        return {"status": "SUCCESS", "charged": total_cost}

    def _check_payment_eligibility(self, tenant_id):
        return True
