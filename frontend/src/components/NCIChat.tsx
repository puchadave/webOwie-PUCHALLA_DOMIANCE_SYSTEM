// NCI-Chat global component for Refine
import React from "react";

const NCIChat: React.FC = () => {
    // ...chat logic, websocket integration, etc.
    return (
        <div className="fixed bottom-4 right-4 z-50 bg-gray-900 text-white p-4 rounded shadow-lg">
            {/* Chat UI */}
            <span>NCI-Chat (Voice/Command)</span>
        </div>
    );
};

export default NCIChat;
