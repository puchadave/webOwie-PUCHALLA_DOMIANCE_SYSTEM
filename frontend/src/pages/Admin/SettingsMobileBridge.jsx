import React from 'react';
// entfernt für Refine-Migration
const SettingsMobileBridge = ({ qrCodeUrl }) => (
  <div className="bg-slate-900 p-8 rounded-2xl border border-green-500/30 mt-6 flex flex-col items-center">
    <h2 className="text-2xl font-bold text-green-400 mb-4">Mobile Bridge Setup</h2>
    <p className="text-slate-300 mb-4">Scanne diesen QR-Code mit der webOwie-App, um dein Handy mit dem Admin-Panel zu koppeln.</p>
    <img src={qrCodeUrl} alt="QR Code" className="w-48 h-48 mb-4" />
    <p className="text-xs text-slate-500">Nach dem Scan ist die End-to-End Verschlüsselung aktiv.</p>
  </div>
);

export default SettingsMobileBridge;
