// src/components/layout/Header.tsx
import React, { useState, useEffect } from "react";
import { useList, useGetIdentity } from "@refinedev/core";

export const Header: React.FC = () => {
    const { data: identity } = useGetIdentity<{ name: string; role: string }>();
    const [selectedTenant, setSelectedTenant] = useState<string>(
        localStorage.getItem("ghost_token") || "master"
    );

    // Holt alle verfügbaren Mandanten aus dem MIR-Kernel (Nur für Admins sichtbar)
    const { data: tenants } = useList({
        resource: "tenants",
        queryOptions: {
            enabled: identity?.role === "admin",
        },
    });

    const handleTenantChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        setSelectedTenant(val);
        if (val === "master") {
            localStorage.removeItem("ghost_token");
        } else {
            localStorage.setItem("ghost_token", val);
        }
        window.location.reload();
    };

    const isGhostMode = selectedTenant !== "master";

    // Emergency Reset: STRG + ESC
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.key === "Escape" && isGhostMode) {
                localStorage.removeItem("ghost_token");
                window.location.reload();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isGhostMode]);

    return (
        <header className={`
            flex items-center justify-between px-6 py-3 transition-all duration-500 border-b
            ${isGhostMode 
                ? "bg-slate-900 border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.15)]" 
                : "bg-slate-900 border-slate-800 shadow-none"}
            sticky top-0 z-50
        `}>
            <div className="flex items-center gap-4">
                {/* Dynamisches Logo/Badge */}
                <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${isGhostMode ? "bg-orange-500 animate-pulse" : "bg-sky-500"}`} />
                    <span className={`font-bold text-lg transition-colors ${isGhostMode ? "text-orange-500" : "text-sky-500"}`}>
                        webOwie {isGhostMode ? "GHOST-LINK" : "COCKPIT"}
                    </span>
                </div>
                {/* GHOST-LOGIN CONTROLLER */}
                {identity?.role === "admin" && (
                    <div className="ml-8 flex items-center gap-3 bg-black/20 px-3 py-1.5 rounded-full border border-slate-700/50">
                        <span className="text-[10px] text-slate-500 uppercase tracking-tighter font-bold">
                            Active Context:
                        </span>
                        <select 
                            value={selectedTenant}
                            onChange={handleTenantChange}
                            className={`
                                bg-transparent text-xs font-bold focus:outline-none cursor-pointer
                                ${isGhostMode ? "text-orange-400" : "text-sky-400"}
                            `}
                        >
                            <option value="master">SYSTEM ARCHITECT (ROOT)</option>
                            {tenants?.data?.map((tenant: any) => (
                                <option key={tenant.id} value={tenant.id} className="bg-slate-900 text-white">
                                    {tenant.company_name.toUpperCase()}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
            </div>

            {/* Rechte Seite: Status-Indikatoren */}
            <div className="flex items-center gap-6">
                {isGhostMode && (
                    <div className="hidden md:flex flex-col items-end">
                        <span className="text-[9px] text-orange-500 font-black uppercase tracking-widest animate-pulse">
                            Warning: Impersonation Active
                        </span>
                        <span className="text-[10px] text-slate-500">
                            Actions logged as ARCHITECT
                        </span>
                    </div>
                )}
                <div className="flex items-center gap-3 pl-6 border-l border-slate-800">
                    <div className="text-right">
                        <p className="text-sm font-bold text-slate-200">{identity?.name}</p>
                        <p className={`text-[9px] uppercase font-bold ${isGhostMode ? "text-orange-500" : "text-sky-500"}`}>
                            {isGhostMode ? `Infiltrating: ${selectedTenant.split('-')[0]}` : identity?.role}
                        </p>
                    </div>
                    <div className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center font-black transition-all
                        ${isGhostMode ? "border-orange-500 text-orange-500 rotate-3" : "border-sky-600 text-sky-500"}
                    `}>
                        {identity?.name?.charAt(0)}
                    </div>
                </div>
            </div>
        </header>
    );
};