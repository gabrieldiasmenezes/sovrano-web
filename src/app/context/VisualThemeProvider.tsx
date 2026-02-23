"use client";

import { createContext, useContext, useState } from "react";

type VisualTheme = "light" | "dark";

type VisualThemeContextProps = {
    theme: VisualTheme;
    setTheme: (v: VisualTheme) => void;
};

const VisualThemeContext = createContext<VisualThemeContextProps>({
    theme: "dark",
    setTheme: () => {},
});

export const VisualThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const [theme, setTheme] = useState<VisualTheme>("dark");

    return (
        <VisualThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </VisualThemeContext.Provider>
    );
};

export const useVisualTheme = () => useContext(VisualThemeContext);
