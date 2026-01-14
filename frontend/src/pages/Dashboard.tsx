// Oracle Dashboard Main View
import React from "react";
import { useGetIdentity } from "@refinedev/core";

// Import der webOwie Core-Widgets
import { AraOverwatch } from "../components/widgets/AraOverwatch";
import { EmtiHeatmap } from "../components/widgets/EmtiHeatmap";
import { TciCashFlow } from "../components/widgets/TciCashFlow";
import { NexusLiveFeed } from "../components/widgets/NexusLiveFeed";
import { PredatorLog } from "../components/widgets/PredatorLog";

const Dashboard: React.FC = () => {
    const { data: identity } = useGetIdentity<{ role: string }>();
    const isGhostMode = !!localStorage.getItem("ghost_token");

    return (
        <div className="p-4 bg-slate-950 min-h-screen">
            {/* GRID-STRUKTUR: Optimiert für 4K-Monitore oder Multi-Screen-Setups */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* SPALTE 1: INFRASTRUKTUR & HARDWARE (Nur Master) */}
                <div className="space-y-6">
                    {identity?.role === "admin" && !isGhostMode && (
                        <>
                            <AraOverwatch />
                            <div className="p-4 bg-slate-900/30 border border-slate-800 rounded-xl">
                                <h4 className="text-[10px] text-slate-500 uppercase font-black mb-2">System Logs</h4>
                                <div className="font-mono text-[9px] text-sky-400/70 h-32 overflow-hidden italic">
                                    {">"} ARA-Grid: All Nodes nominal...<br/>
                                    {">"} MIR-Kernel: Handshake with Gemini 1.5 Pro success...<br/>
                                    {">"} NCS: VoIP-Bridge stable...
                                </div>
                            </div>
                        </>
                    )}
                    {isGhostMode && (
                        <div className="p-6 border-2 border-dashed border-orange-500/20 rounded-xl flex items-center justify-center text-center">
                            <span className="text-orange-500/40 text-xs font-bold uppercase italic">
                                Infrastructure View Hidden in Ghost-Mode
                            </span>
                        </div>
                    )}
                </div>

                {/* SPALTE 2: MARKET INTELLIGENCE (EMTI) */}
                <div className="space-y-6">
                    <EmtiHeatmap />
                    <div className="p-4 bg-slate-900/30 border border-slate-800 rounded-xl">
                        <h4 className="text-[10px] text-slate-500 uppercase font-black mb-2">Global News Ticker</h4>
                        <marquee className="text-[10px] text-amber-500 font-mono">
                            +++ NIS-2 Compliance Deadline approaching +++ Ransomware-Wave detected in DACH region +++ AI-Act: New regulations for E-Commerce +++
                        </marquee>
                    </div>
                </div>

                {/* SPALTE 3: FINANCIALS & SALES (TCI & NEXUS) */}
                <div className="space-y-6">
                    <TciCashFlow />
                    <NexusLiveFeed />
                </div>

                {/* SPALTE 4: OPERATIONS & HUNTING (PREDATOR) */}
                <div className="space-y-6">
                    <PredatorLog />
                    {/* Schnell-Aktions-Buttons */}
                    <div className="grid grid-cols-2 gap-2">
                        <button className="py-2 bg-red-600/20 border border-red-500/50 text-red-500 text-[10px] font-black rounded hover:bg-red-600 hover:text-white transition-all uppercase">
                            Emergency Stop
                        </button>
                        <button className="py-2 bg-emerald-600/20 border border-emerald-500/50 text-emerald-500 text-[10px] font-black rounded hover:bg-emerald-600 hover:text-white transition-all uppercase">
                            Boost Sales
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
