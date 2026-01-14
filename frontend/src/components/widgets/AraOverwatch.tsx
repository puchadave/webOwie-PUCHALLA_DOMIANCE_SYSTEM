// src/components/widgets/AraOverwatch.tsx
import React from "react";
import { useList } from "@refinedev/core";

export const AraOverwatch: React.FC = () => {
    const { data: nodes, isLoading } = useList({
        resource: "ara/nodes", // Backend Endpoint für Hardware-Stats
        liveMode: "auto",      // Echtzeit-Updates via WebSocket
    });

    if (isLoading) return <div className="animate-pulse text-slate-500 text-xs">SCANNING GRID...</div>;

    return (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 shadow-2xl backdrop-blur-md">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-black text-sky-500 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-sky-500 rounded-full animate-ping" />
                    ARA-Grid Status
                </h3>
                <span className="text-[10px] text-slate-500 font-mono">Uptime: 99.998%</span>
            </div>

            <div className="space-y-4">
                {nodes?.data?.map((node: any) => (
                    <div key={node.id} className="group">
                        <div className="flex justify-between text-[10px] mb-1">
                            <span className="text-slate-300 font-bold">{node.name}</span>
                            <span className={node.load > 80 ? "text-red-500" : "text-emerald-500"}>
                                {node.load}% Load
                            </span>
                        </div>
                        {/* Progress Bar für CPU */}
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
                            <div 
                                className={`h-full transition-all duration-1000 ${
                                    node.load > 80 ? "bg-red-500" : "bg-sky-500"
                                }`}
                                style={{ width: `${node.load}%` }}
                            />
                        </div>
                        {/* Sub-Stats für GPU & RAM */}
                        <div className="flex gap-4 mt-2 opacity-60 group-hover:opacity-100 transition-opacity">
                            <div className="flex items-center gap-1">
                                <div className="w-1.5 h-1.5 rounded-sm bg-purple-500" />
                                <span className="text-[9px] text-slate-400">VRAM: {node.vram_used}GB</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <div className="w-1.5 h-1.5 rounded-sm bg-amber-500" />
                                <span className="text-[9px] text-slate-400">RAM: {node.ram_used}%</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="mt-4 w-full py-1.5 bg-slate-800 hover:bg-red-900/40 border border-slate-700 hover:border-red-500/50 rounded text-[9px] font-bold text-slate-400 hover:text-red-500 transition-all uppercase">
                Global Re-Balance Grid
            </button>
        </div>
    );
};
