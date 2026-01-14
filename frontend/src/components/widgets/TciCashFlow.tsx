// src/components/widgets/TciCashFlow.tsx
import React from "react";
import { useList } from "@refinedev/core";

export const TciCashFlow: React.FC = () => {
    const { data: financeData, isLoading } = useList({
        resource: "tci/live-metrics",
        liveMode: "auto",
    });

    if (isLoading) return <div className="text-slate-500 text-[10px] animate-pulse">CALCULATING PROFITS...</div>;

    const metrics = financeData?.data?.[0] || { current_revenue: 0, predicted_mrr: 0, margin: 0, progress_percent: 0, recent_tx: [] };

    return (
        <div className="bg-slate-900/80 border border-emerald-500/30 rounded-xl p-4 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.05)]">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    TCI Financial Pulse
                </h3>
                <span className="text-[9px] text-slate-500 font-mono">Real-Time Billing</span>
            </div>

            <div className="space-y-4">
                {/* Live Ticker */}
                <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold">Current Revenue (Month)</span>
                    <div className="text-2xl font-black text-white font-mono">
                        € {metrics.current_revenue.toLocaleString('de-DE', { minimumFractionDigits: 2 })}
                    </div>
                </div>

                {/* Progress Bar: Target Goal */}
                <div className="space-y-1">
                    <div className="flex justify-between text-[9px] uppercase font-bold">
                        <span className="text-slate-400">Monthly Target</span>
                        <span className="text-emerald-400">{metrics.progress_percent}%</span>
                    </div>
                    <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-emerald-500 transition-all duration-1000"
                            style={{ width: `${metrics.progress_percent}%` }}
                        />
                    </div>
                </div>

                {/* Predictions & Stats */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="bg-black/20 p-2 rounded border border-slate-800">
                        <span className="text-[8px] text-slate-500 uppercase block">AI-Prediction (End)</span>
                        <span className="text-sm font-bold text-sky-400">€ {metrics.predicted_mrr.toLocaleString()}</span>
                    </div>
                    <div className="bg-black/20 p-2 rounded border border-slate-800">
                        <span className="text-[8px] text-slate-500 uppercase block">Net-Margin</span>
                        <span className="text-sm font-bold text-emerald-500">{metrics.margin}%</span>
                    </div>
                </div>
            </div>

            {/* Micro-Feed: Letzte Transaktionen */}
            <div className="mt-4 pt-3 border-t border-slate-800">
                <span className="text-[8px] text-slate-600 uppercase font-black block mb-2">Live Transactions</span>
                <div className="space-y-1 overflow-hidden h-12">
                    {metrics.recent_tx?.map((tx: any, i: number) => (
                        <div key={i} className="flex justify-between text-[9px] text-slate-400 animate-slide-up">
                            <span>{tx.service}</span>
                            <span className="text-emerald-500 font-mono">+{tx.amount}€</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
