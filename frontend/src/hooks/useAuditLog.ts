// Audit-Log Hook for Refine
import { useEffect } from "react";

export const useAuditLog = (action: string, details: any) => {
    useEffect(() => {
        // Send audit log to DMS-Vault
        fetch("/api/audit-log", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action, details, timestamp: Date.now() })
        });
    }, [action, details]);
};
