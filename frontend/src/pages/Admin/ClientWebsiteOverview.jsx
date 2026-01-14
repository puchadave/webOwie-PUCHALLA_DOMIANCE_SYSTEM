import React from 'react';
// entfernt für Refine-Migration
const ClientWebsiteOverview = ({ client }) => {
  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 mt-4">
      <h3 className="text-xl font-bold text-white mb-4">Websites für {client.company_name}</h3>
      <div className="grid grid-cols-2 gap-4">
        {client.websites.map(site => (
          <div key={site.id} className="bg-slate-800 p-4 rounded-lg">
            <p className="text-sky-400 font-bold">{site.domain}</p>
            <p className="text-slate-500 text-sm">Status: {site.deployment_status}</p>
            <p className="text-slate-500 text-sm">Letzte KI-Optimierung: {site.last_ki_optimization}</p>
          </div>
        ))}
      </div>
      <button className="mt-6 bg-green-600 px-4 py-2 rounded hover:bg-green-500">
        NEUE KI-WEBSITE GENERIEREN
      </button>
    </div>
  );
};

export default ClientWebsiteOverview;
