import React from 'react';
// entfernt für Refine-Migration
const MarketplaceStatus = () => (
  <div className="grid grid-cols-3 gap-6 p-6">
    <div className="bg-slate-900 p-4 rounded-xl border-l-4 border-orange-500">
      <h4 className="text-orange-500 font-bold">AMAZON</h4>
      <p className="text-2xl text-white">12 Sales <span className="text-xs text-slate-500">heute</span></p>
    </div>
    <div className="bg-slate-900 p-4 rounded-xl border-l-4 border-blue-500">
      <h4 className="text-blue-500 font-bold">EBAY</h4>
      <p className="text-2xl text-white">8 Sales <span className="text-xs text-slate-500">heute</span></p>
    </div>
    <div className="bg-slate-900 p-4 rounded-xl border-l-4 border-emerald-500">
      <h4 className="text-emerald-500 font-bold">SHOPWARE</h4>
      <p className="text-2xl text-white">4 Sales <span className="text-xs text-slate-500">heute</span></p>
    </div>
  </div>
);

export default MarketplaceStatus;
