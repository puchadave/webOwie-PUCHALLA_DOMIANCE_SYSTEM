import React from 'react';
// entfernt für Refine-Migration
const PricingCard = ({ plan, price, features }) => (
  <div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl hover:border-sky-500 transition-all">
    <h3 className="text-xl font-bold text-white">{plan}</h3>
    <p className="text-4xl font-bold text-sky-500 my-4">{price}€ <span className="text-sm text-slate-400">/Monat</span></p>
    <ul className="space-y-3 mb-8 text-slate-400">
      {features.map(f => <li key={f}>✓ {f}</li>)}
    </ul>
    <button onClick={() => startStripe(plan)} className="w-full bg-sky-600 py-3 rounded-lg font-bold hover:bg-sky-500">
      DOMINANZ STARTEN
    </button>
  </div>
);

const Register = () => {
  const plans = [
    { plan: 'Basic', price: 99, features: ['Standard-Dashboards', 'Manueller Zugriff'] },
    { plan: 'Pro', price: 299, features: ['SDE & PNE', 'Mail-Predator', 'SEO/SEA'] },
    { plan: 'Dominance', price: 999, features: ['Agentur-Modus', 'Sub-Tenants', 'Voller Zugriff'] }
  ];
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
      <h1 className="text-4xl font-bold text-white mb-8">webOwie SaaS Onboarding</h1>
      <div className="flex space-x-8">
        {plans.map(p => <PricingCard key={p.plan} {...p} />)}
      </div>
      <p className="mt-8 text-slate-400 text-xs">powered by puchalla.pro</p>
    </div>
  );
};

export default Register;
