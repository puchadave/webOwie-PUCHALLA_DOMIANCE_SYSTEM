// webOwie Refine Cockpit – Master Integration
import React from "react";
import { Refine } from "@refinedev/core";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Unsere spezialisierten webOwie-Kerne
import { mirProvider } from "./data-provider/mirProvider"; // Nutze diesen als Haupt-Provider!
import { liveProvider } from "./providers/liveProvider";   // Multiscreen-Sync
import { authProvider } from "./providers/authProvider";   // Rollenbasierte Auth & Ghost-Logic

// UI & Layout Komponenten
import ChatOverlay from "./components/NCI/ChatOverlay";
import Dashboard from "./pages/Dashboard";
import { ThemeProvider } from "./theme/ThemeProvider";

// Global Styles (Tailwind)
import "./App.css"; 

const App: React.FC = () => {
    return (
        <ThemeProvider>
            <BrowserRouter>
                <Refine
                    // Wir nutzen den mirProvider als Standard, da er Ghost-Login beherrscht
                    dataProvider={mirProvider} 
                    liveProvider={liveProvider}
                    authProvider={authProvider}
                    
                    // Echtzeit-Optionen für Multiscreen-Sync
                    options={{
                        liveMode: "auto", // Aktualisiert UI sofort bei Server-Events
                        syncWithLocation: true,
                        warnWhenUnsavedChanges: true,
                    }}

                    // Zentrale Ressourcen-Definition (Die Module deines Imperiums)
                    resources={[
                        { 
                            name: "dashboard", 
                            list: "/", 
                            meta: { label: "Oracle Central", canDelete: false } 
                        },
                        { 
                            name: "tenants", 
                            list: "/tenants", 
                            meta: { label: "Mandanten-Verwaltung" } 
                        },
                        { 
                            name: "nexus-trade", 
                            list: "/nexus", 
                            meta: { label: "E-Commerce Hub" } 
                        },
                        { 
                            name: "chronos", 
                            list: "/chronos", 
                            meta: { label: "Blog/Vlog Engine" } 
                        }
                    ]}
                >
                    <div className="min-h-screen bg-slate-950 text-slate-200">
                        <Routes>
                            <Route path="/" element={<Dashboard />} />
                            {/* Hier kommen später die Shards für SEO, Security etc. rein */}
                            <Route path="/tenants" element={<div>Mandanten-Liste</div>} />
                        </Routes>
                        
                        {/* Das schwebende NCI-Fenster (Profilübergreifend) */}
                        <ChatOverlay />
                    </div>
                </Refine>
            </BrowserRouter>
        </ThemeProvider>
    );
};

export default App;