import time

class NexusSyncDaemon:
    def __init__(self, connectors):
        self.connectors = connectors  # Dict mit API-Clients für Amazon, eBay, Shopware, JTL etc.

    def run_sync_cycle(self):
        while True:
            for name, connector in self.connectors.items():
                connector.sync_inventory()
            time.sleep(60)  # Alle 60 Sekunden
