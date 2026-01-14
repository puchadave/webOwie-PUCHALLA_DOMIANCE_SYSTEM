import React from 'react';
// entfernt für Refine-Migration
const ContentCalendar = () => {
  return (
    <div className="bg-slate-950 p-6 rounded-2xl border border-purple-500/30">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center">
        <span className="mr-2">⚡</span> CHRONOS CONTENT PULSE
      </h3>
      <div className="space-y-4">
        <div className="flex justify-between items-center bg-slate-900 p-3 rounded border-l-4 border-purple-500">
          <div>
            <p className="text-sm font-bold text-white">NIS-2 Compliance: Neue Urteile</p>
            <p className="text-[10px] text-slate-500">Quelle: BSI OSINT | Typ: Blog & Vlog</p>
          </div>
          <span className="text-purple-400 text-xs">STATUS: GENERATING...</span>
        </div>
        {/* Weitere Items */}
      </div>
      <button className="mt-6 w-full py-2 bg-purple-600 rounded font-bold hover:bg-purple-500 transition">
        MANUELLEN THEMEN-PULSE AUSLÖSEN
      </button>
    </div>
  );
};

export default ContentCalendar;
