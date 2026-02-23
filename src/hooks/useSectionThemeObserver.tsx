"use client";

import { useEffect } from "react";
import { useVisualTheme } from "@/app/context/VisualThemeProvider";

export default function useSectionThemeObserver() {
    const { setTheme } = useVisualTheme();

    useEffect(() => {
        const sections = document.querySelectorAll("[data-theme]");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const theme = entry.target.getAttribute("data-theme");
                        setTheme(theme === "dark" ? "dark" : "light");
                    }
                });
            },
            { threshold: 0.4 }
        );

        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, [setTheme]);
}
