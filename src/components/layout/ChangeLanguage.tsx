"use client";
import styles from "@/styles/textFont.module.css";
import { useLanguage } from "@/app/context/LanguageContext";
import { useVisualTheme } from "@/app/context/VisualThemeProvider";

export default function ChangeLanguage() {
  const { language, setLanguage } = useLanguage();
  const { theme } = useVisualTheme();

  const colorClass = theme === "dark" ? "text-primary" : "text-foreground";

  const toggle = () => setLanguage(prev => prev === "PT-BR" ? "EN" : "PT-BR");

  return (
    <div className="fixed bottom-6 right-9 z-50">
      <button
        onClick={toggle}
        className={`${styles.MontserratLight} ${colorClass} opacity-80 hover:opacity-100 hover:underline underline-offset-4`}
        aria-label="Change language"
      >
        {language}
      </button>
    </div>
  );
}
