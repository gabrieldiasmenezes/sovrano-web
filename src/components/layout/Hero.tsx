"use client"

import Link from "next/link"
import styles from "@/styles/textFont.module.css";
import { navBarItens } from "../../data/navBarItens";
import { useContext } from "react";
import {AuthContext} from "@/app/context/AuthContext";


type HeroProps={
    language:Language;
    title:string;
    subtitle:string;
}
export default function Hero({language,title,subtitle}:HeroProps){
    const {user}=useContext(AuthContext);
    const reservationLink= user ? "/ReservationForm" : "/Login";

    return(
        <>
            <header className="flex items-center justify-center w-full h-screen relative z-10 px-6">
                <div className="flex flex-col text-center text-primary max-w-3xl mx-auto gap-6">

                    <h1 className={`${styles.PlayfairDisplay} text-4xl md:text-5xl font-semibold`}>
                        {title}
                    </h1>

                    <p className={`${styles.MontserratLight} text-lg md:text-xl`}>
                        {subtitle}
                    </p>

                    {/* BOTÃO DE RESERVA MOBILE */}
                    <button className={`${styles.MontserratLight} md:hidden bg-foreground text-primary py-2 px-5 mt-4 w-fit mx-auto border border-foreground rounded-md hover:bg-transparent transition-all`}>
                        <Link href={reservationLink}>{navBarItens[language].reservation}</Link>
                    </button>

                </div>
            </header>
        </>
    )
}