"use client";
import Link from "next/link";
import styles from "@/styles/textFont.module.css";
import { navBarItens } from "@/data/navBarItens";


type NavBarDesktopProps = { language: Language;};

export default function NavBarDesktop({ language }: NavBarDesktopProps) {
  return (
    <>
      <ul className={`hidden md:flex gap-10 text-primary mx-10`}>
        {navBarItens[language].links.map(link => (
          <li
            key={link.label}
            className={`${styles.MontserratLight} hover:text-foreground transition-all`}
          >
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
