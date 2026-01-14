import React, { useState } from 'react';
// entfernt für Refine-Migration
const ROLES_CONFIG = {
  SYSTEM_ARCHITECT: ["ara_load", "db_integrity", "api_health", "neural_log"],
  SEO_DOMINATOR: ["sde_keywords", "backlink_growth", "ads_roi", "genesis_index"],
  CYBER_SECURITY: ["bsi_vault_status", "threat_map", "encryption_health"],
  CONTENT_MANAGER: ["chronos_pulse", "engagement_heatmap", "asde_scheduler"]
};

const DashboardConfigTool = ({ onSave }) => {
  const [role, setRole] = useState('SYSTEM_ARCHITECT');
  const [widgets, setWidgets] = useState(ROLES_CONFIG[role]);

  const handleRoleChange = (e) => {
    setRole(e.target.value);
    setWidgets(ROLES_CONFIG[e.target.value]);
  };

  const handleWidgetToggle = (widget) => {
    setWidgets(widgets.includes(widget)
      ? widgets.filter(w => w !== widget)
      : [...widgets, widget]);
  };

  const handleSave = () => {
    onSave({ role, widgets });
  };

  return (
    <div className="bg-slate-900 p-6 rounded-2xl border border-sky-500/30">
      <h2 className="text-xl font-bold text-sky-400 mb-4">Dashboard-Konfiguration</h2>
      <label className="block mb-2 text-slate-300">Rolle auswählen:</label>
      <select value={role} onChange={handleRoleChange} className="mb-4 p-2 rounded bg-slate-800 text-white">
        {Object.keys(ROLES_CONFIG).map(r => (
          <option key={r} value={r}>{r.replace('_', ' ')}</option>
        ))}
      </select>
      <div className="mb-4">
        <label className="block mb-2 text-slate-300">Widgets:</label>
        {Object.keys(ROLES_CONFIG).flatMap(r => ROLES_CONFIG[r]).filter((v, i, a) => a.indexOf(v) === i).map(widget => (
          <div key={widget} className="flex items-center mb-2">
            <input type="checkbox" checked={widgets.includes(widget)} onChange={() => handleWidgetToggle(widget)} />
            <span className="ml-2 text-slate-200">{widget}</span>
          </div>
        ))}
      </div>
      <button onClick={handleSave} className="bg-sky-600 px-4 py-2 rounded text-white font-bold hover:bg-sky-500">Speichern</button>
    </div>
  );
};

export default DashboardConfigTool;
