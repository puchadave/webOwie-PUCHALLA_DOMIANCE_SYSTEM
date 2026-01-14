// src/components/widgets/EmtiHeatmap.tsx
import React from "react";
import { useList } from "@refinedev/core";

export const EmtiHeatmap: React.FC = () => {
    const { data: sectors, isLoading } = useList({
        resource: "emti/market-sentiment",
        liveMode: "auto",
    });

    if (isLoading) return <div className="text-slate-500 text-[10px] animate-pulse">SCANNING GLOBAL OSINT...</div>;

    return (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 backdrop-blur-md">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-black text-amber-500 uppercase tracking-widest flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                    </span>
                    EMTI Market Heatmap
                </h3>
                <span className="text-[9px] text-slate-500 font-mono">Source: OSINT-Neural-Link</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
                {sectors?.data?.map((sector: any) => (
                    <div 
                        key={sector.id}
                        className={`p-3 rounded-lg border transition-all cursor-pointer hover:scale-[1.02] ${
                            sector.risk_level > 70 
                            ? "bg-red-500/10 border-red-500/30 shadow-[inset_0_0_10px_rgba(239,68,68,0.1)]" 
                            : "bg-slate-800/50 border-slate-700"
                        }`}
                    >
                        <div className="flex justify-between items-start mb-1">
                            <span className="text-[10px] font-bold text-slate-300 uppercase">{sector.name}</span>
                            <span className={`text-[9px] font-mono ${sector.risk_level > 70 ? "text-red-500" : "text-emerald-500"}`}>
                                {sector.sentiment_score}%
                            </span>
                        </div>
                        <div className="text-[9px] text-slate-500 leading-tight">
                            Trend: {sector.top_keyword}
                        </div>
                        {sector.risk_level > 70 && (
                            <div className="mt-2 text-[8px] bg-red-500 text-white px-1.5 py-0.5 rounded-sm inline-block font-black animate-pulse">
                                ATTACK VECTOR DETECTED
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-center">
                <span className="text-[9px] text-slate-500 uppercase">Global Conflict Index:</span>
                <span className="text-[10px] font-mono text-red-400">HIGH (7.2)</span>
            </div>
        </div>
    );
};
