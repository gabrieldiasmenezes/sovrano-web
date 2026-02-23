"use client";
import Link from "next/link";
import styles from "@/styles/textFont.module.css";
import NavBarDesktop from "./NavBarDesktop";
import NavBarMobile from "./NavBarMobile";
import MobileMenuButton from "./MobileMenuButton";
import useMenu from "@/hooks/useMenu";
import { useVisualTheme } from "@/app/context/VisualThemeProvider";
import { navBarItens } from "@/data/navBarItens";
import { useContext } from "react";
import {AuthContext} from "@/app/context/AuthContext";


export type NavBarProps = { language: Language };
export default function NavBar({ language }: NavBarProps) {
  const { isOpen, toggle, close } = useMenu();
  const {user}=useContext(AuthContext);
  const { theme } = useVisualTheme();
  const textColor = theme === "dark" ? "text-primary" : "text-foreground";
  const reservationLink= user ? "/ReservationForm" : "/Login";


  return (
    <header
      className={"fixed top-0 left-0 w-full px-6 py-4 z-30 transition-all bg-black/70 backdrop-blur-md"}
    >
      <nav className="flex items-center justify-between">
        <MobileMenuButton isOpen={isOpen} toggle={toggle} className={`${textColor} z-100 md:hidden`} />

        <h1 className={`${styles.PlayfairDisplay} text-primary text-3xl absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 hover:text-foreground transition-all`}>
          <Link href={"/"}>Sovrano</Link>
        </h1>

        <NavBarDesktop language={language}/>

        <div className="hidden md:block">
          <button
            className={`
              ${styles.MontserratLight} px-4 py-2 rounded-md border transition-all
                 bg-primary text-foreground hover:bg-transparent hover:text-primary`}
          >
            <Link href={reservationLink}>{navBarItens[language].reservation}</Link>
          </button>
        </div>
      </nav>

      <NavBarMobile language={language} isOpen={isOpen} close={close} textColor={textColor} />
    </header>

  );
}
