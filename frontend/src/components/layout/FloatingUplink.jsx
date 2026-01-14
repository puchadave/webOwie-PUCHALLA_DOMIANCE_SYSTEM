import React, { useState, useEffect } from 'react';
import { Terminal, MessageSquare, Minimize2, Maximize2 } from 'lucide-react';
// entfernt für Refine-Migration
const FloatingUplink = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' or 'log'
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8000/ws/uplink');
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'LOG') {
        setLogs(prev => [data.payload, ...prev].slice(0, 50));
      }
    };
    return () => ws.close();
  }, []);

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 bg-sky-500 p-3 rounded-full shadow-lg hover:bg-sky-400 transition-all z-50"
      >
        <MessageSquare className="w-6 h-6 text-white" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 w-96 h-[600px] bg-slate-900 border border-slate-700 rounded-lg shadow-2xl flex flex-col z-50 overflow-hidden">
      {/* Header */}
      <div className="bg-slate-800 p-3 flex justify-between items-center border-b border-slate-700">
        <div className="flex space-x-4">
          <button 
            onClick={() => setActiveTab('chat')}
            className={`text-sm font-bold ${activeTab === 'chat' ? 'text-sky-400' : 'text-slate-400'}`}
          >
            LIZA.AI
          </button>
          <button 
            onClick={() => setActiveTab('log')}
            className={`text-sm font-bold ${activeTab === 'log' ? 'text-green-400' : 'text-slate-400'}`}
          >
            SYSTEM LOG
          </button>
        </div>
        <button onClick={() => setIsOpen(false)}>
          <Minimize2 className="w-4 h-4 text-slate-400 hover:text-white" />
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 bg-slate-900/90 font-mono text-xs">
        {activeTab === 'chat' ? (
          <div className="space-y-3">
             {/* Chat Interface Component hier einfügen */}
             <div className="text-sky-500">[LIZA]: David, EMTI meldet Opportunity in Sektor 4. Soll ich ARA skalieren?</div>
          </div>
        ) : (
          <div className="space-y-1">
            {logs.map((log, idx) => (
              <div key={idx} className="text-green-500 border-l-2 border-green-700 pl-2">
                <span className="opacity-50">{log.timestamp}</span> {log.msg}
              </div>
            ))}
             {/* Fallback Static Data für Demo */}
             <div className="text-green-500">[ARA] Scaling Nodes +2...</div>
             <div className="text-yellow-500">[ACCI] Proxy Rotation active...</div>
             <div className="text-blue-500">[CRM] Lead Score updated: 92%</div>
          </div>
        )}
      </div>

      {/* Input Area (Nur für Chat) */}
      {activeTab === 'chat' && (
        <div className="p-3 bg-slate-800 border-t border-slate-700">
          <input 
            type="text" 
            placeholder="Befehl an Liza..." 
            className="w-full bg-slate-900 text-white p-2 rounded border border-slate-600 focus:border-sky-500 outline-none font-mono text-sm"
          />
        </div>
      )}
    </div>
  );
};

export default FloatingUplink;
