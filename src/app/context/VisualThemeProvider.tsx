"use client";

import { createContext, useContext, useState } from "react";

type VisualTheme = "light" | "dark" | "image";

type VisualThemeContextProps = {
    theme: VisualTheme;
    setTheme: (v: VisualTheme) => void;
};

const VisualThemeContext = createContext<VisualThemeContextProps>({
    theme: "light",
    setTheme: () => {},
});

export const VisualThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const [theme, setTheme] = useState<VisualTheme>("light");

    return (
        <VisualThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </VisualThemeContext.Provider>
    );
};

export const useVisualTheme = () => useContext(VisualThemeContext);
