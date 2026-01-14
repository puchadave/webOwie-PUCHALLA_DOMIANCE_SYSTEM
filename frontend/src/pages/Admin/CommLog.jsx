import React from 'react';
// entfernt für Refine-Migration
const CommLog = ({ log }) => (
  <div className="bg-slate-950 p-6 rounded-2xl border border-sky-500/30 mt-6">
    <h3 className="text-xl font-bold text-white mb-4 flex items-center">
      <span className="mr-2">📞</span> NEURAL COMMUNICATION LOG
    </h3>
    <div className="space-y-2 font-mono text-xs text-slate-300">
      {log.map((entry, i) => (
        <div key={i} className="border-l-4 pl-2 border-sky-500">
          {entry}
        </div>
      ))}
    </div>
  </div>
);

export default CommLog;
