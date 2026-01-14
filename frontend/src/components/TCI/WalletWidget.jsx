import React from 'react';
// entfernt für Refine-Migration
const WalletWidget = ({ balance, usageData }) => {
  return (
    <div className="bg-slate-900 p-4 rounded-xl border border-sky-500/50 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-sm font-bold text-slate-400">AKTUELLER VERBRAUCH</h4>
        <span className="text-sky-500 font-mono">{balance} €</span>
      </div>
      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
        <div 
          className="bg-sky-500 h-full" 
          style={{ width: `${(usageData / balance) * 100}%` }}
        ></div>
      </div>
      <button className="mt-4 w-full bg-slate-800 py-2 rounded text-xs hover:bg-slate-700 transition">
        GUTHABEN AUFLADEN / PLAN ÄNDERN
      </button>
    </div>
  );
};

export default WalletWidget;
