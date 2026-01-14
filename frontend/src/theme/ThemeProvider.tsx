// ThemeProvider for Adaptive UI Themes
import React, { createContext, useState, useContext } from "react";

const ThemeContext = createContext({
    mode: "cyber",
    setMode: (mode: string) => {}
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [mode, setMode] = useState("cyber");
    return (
        <ThemeContext.Provider value={{ mode, setMode }}>
            <div className={mode === "cyber" ? "bg-black text-neon-green" : mode === "corporate" ? "bg-blue-900 text-gray-100" : "bg-red-900 text-white"}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
