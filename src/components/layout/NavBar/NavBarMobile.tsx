"use client";
import Link from "next/link";
import styles from "@/styles/textFont.module.css";
import { navBarItens } from "@/data/navBarItens";

type NavBarMobileProps = {
  language: Language;
  isOpen: boolean;
  close: () => void;
  textColor: string;
};

export default function NavBarMobile({ language, isOpen, close, textColor }: NavBarMobileProps) {
  if (!isOpen) return null;

  return (
    <div className="md:hidden fixed top-0 left-0 w-full h-screen bg-black/90 backdrop-blur-sm p-8 pt-20 z-50 flex items-start">
      <nav className="w-full max-w-sm">
        <ul className="flex flex-col gap-6 text-left">
          {navBarItens[language].links.map((link) => (
            <li key={link.label} className="pb-3 border-b border-white/15">
              <Link
                href={link.href}
                className={`${styles.MontserratLight} text-2xl ${textColor}`}
                onClick={close}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
