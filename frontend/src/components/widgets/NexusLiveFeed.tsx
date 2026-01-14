// src/components/widgets/NexusLiveFeed.tsx
import React from "react";
import { useList } from "@refinedev/core";

export const NexusLiveFeed: React.FC = () => {
    const { data: sales, isLoading } = useList({
        resource: "nexus/live-sales",
        liveMode: "auto",
    });

    if (isLoading) return <div className="text-slate-500 text-[10px] animate-pulse">SYNCING MARKETPLACES...</div>;

    return (
        <div className="bg-slate-900/50 border border-sky-500/20 rounded-xl p-4 backdrop-blur-md shadow-lg">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-black text-sky-400 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-sky-400 rounded-full animate-bounce" />
                    Nexus Trade Live-Feed
                </h3>
                <div className="flex gap-2">
                    <span className="text-[8px] bg-orange-500/20 text-orange-500 px-1 rounded">AMZ</span>
                    <span className="text-[8px] bg-blue-500/20 text-blue-500 px-1 rounded">EBY</span>
                </div>
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar">
                {sales?.data?.map((sale: any) => (
                    <div key={sale.id} className="flex gap-3 p-2 bg-black/20 rounded-lg border border-slate-800 hover:border-sky-500/30 transition-all group">
                        {/* Produktbild Miniatur */}
                        <div className="w-10 h-10 rounded bg-slate-800 flex-shrink-0 overflow-hidden border border-slate-700">
                            <img src={sale.image_url} alt={sale.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100" />
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                                <p className="text-[10px] font-bold text-slate-200 truncate pr-2">{sale.title}</p>
                                <span className="text-[10px] font-mono text-emerald-400">+{sale.price}€</span>
                            </div>
                            <div className="flex justify-between items-center mt-1">
                                <span className={`text-[8px] uppercase font-bold ${
                                    sale.platform === 'AMAZON' ? 'text-orange-500' : 
                                    sale.platform === 'EBAY' ? 'text-blue-400' : 'text-emerald-500'
                                }`}>
                                    {sale.platform}
                                </span>
                                <span className="text-[8px] text-slate-500">Margin: <span className="text-slate-300">{sale.margin}%</span></span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-center">
                <span className="text-[9px] text-slate-500 uppercase tracking-tighter">Daily Orders:</span>
                <span className="text-[10px] font-mono text-white bg-sky-500/20 px-2 py-0.5 rounded-full border border-sky-500/30">
                    {sales?.data?.length || 0}
                </span>
            </div>
        </div>
    );
};
