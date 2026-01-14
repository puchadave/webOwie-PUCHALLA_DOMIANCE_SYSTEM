import React from 'react';
// entfernt für Refine-Migration
const ClientMatrix = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">CLIENT DOMINANCE MATRIX</h1>
      <table className="w-full bg-slate-900 rounded-xl overflow-hidden">
        <thead className="bg-slate-800 text-slate-400 text-sm">
          <tr>
            <th className="p-4 text-left">Kunde</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-left">ROI (30d)</th>
            <th className="p-4 text-right">Aktionen</th>
          </tr>
        </thead>
        <tbody className="text-slate-300">
          <tr>
            <td className="p-4">Schmidt IT-Security</td>
            <td className="p-4"><span className="text-green-500">● Active</span></td>
            <td className="p-4">420%</td>
            <td className="p-4 text-right">
              <button className="bg-sky-600 px-3 py-1 rounded text-xs hover:bg-sky-500">
                GHOST LOGIN
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ClientMatrix;
