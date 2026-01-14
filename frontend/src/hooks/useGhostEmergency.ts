// src/hooks/useGhostEmergency.ts
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const useGhostEmergency = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            // Trigger: STRG + ESC oder CMD + ESC
            if ((event.ctrlKey || event.metaKey) && event.key === "Escape") {
                console.warn("EMERGENCY EXIT TRIGGERED: Reverting to Master...");
                // 1. Ghost-Token vernichten
                localStorage.removeItem("ghost_token");
                // 2. Panic-Flash anzeigen
                const flash = document.createElement("div");
                flash.className = "emergency-flash";
                document.body.appendChild(flash);
                setTimeout(() => {
                    document.body.removeChild(flash);
                    window.location.href = "/";
                }, 500);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [navigate]);
};
