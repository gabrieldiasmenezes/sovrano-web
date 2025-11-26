"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import styles from "@/styles/textFont.module.css";
import { navBarItens } from "@/data/navBarItens";
import { textHome } from "@/data/textHome";
import { footerText } from "@/data/footer";

export default function Footer({ language }: LanguageProps) {
    const textOpen=textHome[language].location.opening;
    const text=footerText[language];
    const listOpen=[
        textOpen.lunch,
        textOpen.dinner,
        textOpen.openingSunday
    ];
    const contactList=[
        "Rua Padre João Manuel, 1001 — Jardins, São Paulo", 
        `${text.phone}: (11) 99876-0989`,
        "Email: contato@sovrano.com.br"
    ]
    return (
        <footer className="w-full mt-32 px-8 py-20 bg-foreground text-primary" data-theme="dark">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">

            {/* LOGO */}
            <div>
            <motion.h2
                className={`${styles.PlayfairDisplay} text-4xl`}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
            >
                Sovrano
            </motion.h2>
            <p className="mt-4 text-primary/60 text-sm leading-relaxed max-w-xs">
                {text.text}
            </p>
            </div>

            {/* NAV LINKS */}
            <nav className="flex flex-col gap-3 text-sm">
            {navBarItens[language].links.map((link, i) => (
                <Link
                key={i}
                href={link.href}
                className="text-primary/70 hover:text-primary transition-colors tracking-wide"
                >
                {link.label}
                </Link>
            ))}
            </nav>

            {/* CONTACT / DETAILS */}
            <div className="text-sm text-primary/70 space-y-2">
            <p className="font-semibold text-primary uppercase tracking-wider text-xs">
               {text.contact}
            </p>
            {contactList.map((con)=>(<p key={con}> {con} </p>))}

            <p className="mt-4 font-semibold text-primary uppercase tracking-wider text-xs">
                {text.openingHour}
            </p>
            {listOpen.map((open)=>( <p key={open}> {open} </p>))}

            </div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-16 border-t border-primary/15 pt-6 text-center">
            <p className="text-xs text-primary/50">{text.copyFirst}</p>
            <span className="block mt-1 text-xs text-primary/60 hover:underline cursor-pointer">
                {text.copySecond}
            </span>
        </div>
        </footer>
    );
}


