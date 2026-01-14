// src/components/widgets/PredatorLog.tsx
import React from "react";
import { useList } from "@refinedev/core";

export const PredatorLog: React.FC = () => {
    const { data: activities, isLoading } = useList({
        resource: "predator/activity",
        liveMode: "auto",
    });

    if (isLoading) return <div className="text-slate-500 text-[10px] animate-pulse">PREDATOR IS HUNTING...</div>;

    return (
        <div className="bg-slate-900/50 border border-red-500/20 rounded-xl p-4 backdrop-blur-md">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-black text-red-500 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
                    Predator Activity Log
                </h3>
                <span className="text-[9px] text-slate-500 font-mono italic">AI-Sales-Grid Active</span>
            </div>

            <div className="space-y-3 max-h-[350px] overflow-y-auto custom-scrollbar">
                {activities?.data?.map((act: any) => (
                    <div key={act.id} className="relative pl-4 border-l border-slate-800 hover:border-red-500/50 transition-all">
                        <div className="flex justify-between items-start">
                            <span className="text-[10px] font-bold text-slate-200">{act.lead_name}</span>
                            <span className="text-[8px] text-slate-500 font-mono">{act.timestamp}</span>
                        </div>
                        <p className="text-[9px] text-slate-400 truncate">{act.company}</p>
                        {/* Event-Tag */}
                        <div className="mt-1 flex items-center gap-2">
                            <span className={`text-[8px] px-1.5 py-0.5 rounded-sm font-black uppercase ${
                                act.event === 'REPLY' ? 'bg-emerald-500 text-white' :
                                act.event === 'OPEN' ? 'bg-sky-500 text-white' : 'bg-slate-700 text-slate-300'
                            }`}>
                                {act.event}
                            </span>
                            <span className="text-[9px] text-slate-500 italic">
                                {act.subject_preview}
                            </span>
                        </div>
                        {/* Sentiment-Indikator bei Antworten */}
                        {act.event === 'REPLY' && (
                            <div className={`mt-2 p-2 rounded text-[9px] border ${
                                act.sentiment === 'positive' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                                act.sentiment === 'negative' ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-slate-800 border-slate-700 text-slate-300'
                            }`}>
                                AI Summary: {act.ai_summary}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Performance Stats Mini */}
            <div className="mt-4 pt-3 border-t border-slate-800 grid grid-cols-3 gap-2 text-center">
                <div>
                    <p className="text-[8px] text-slate-500 uppercase">Mails</p>
                    <p className="text-[10px] font-bold text-white">1.2k</p>
                </div>
                <div>
                    <p className="text-[8px] text-slate-500 uppercase">Opens</p>
                    <p className="text-[10px] font-bold text-sky-400">42%</p>
                </div>
                <div>
                    <p className="text-[8px] text-slate-500 uppercase">Replies</p>
                    <p className="text-[10px] font-bold text-emerald-500">8.4%</p>
                </div>
            </div>
        </div>
    );
};
