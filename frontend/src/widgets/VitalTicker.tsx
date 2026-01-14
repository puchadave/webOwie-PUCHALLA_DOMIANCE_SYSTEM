// Vital-Ticker Widget
import React from "react";

const VitalTicker: React.FC = () => {
    // TODO: Echtzeitdaten via GraphQL/WebSocket
    return (
        <div className="bg-gradient-to-r from-green-400 to-blue-500 p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-2">Vital-Ticker</h2>
            <div>Umsatz: <span className="font-mono">€ --</span></div>
            <div>Leads: <span className="font-mono">--</span></div>
            <div>Systemlast: <span className="font-mono">--</span></div>
        </div>
    );
};

export default VitalTicker;
