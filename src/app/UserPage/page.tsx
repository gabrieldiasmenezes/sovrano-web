"use client";

import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import ChangeLanguage from "@/components/layout/ChangeLanguage";
import Background from "@/components/layout/Background";
import Header from "@/components/UserPageComponent/Header";
import NavBar from "@/components/UserPageComponent/NavBar";
import Reservations from "@/components/UserPageComponent/Reservations";
import User from "@/components/UserPageComponent/User";
import WaitList from "@/components/UserPageComponent/WaitList";
import Protected from "@/components/Protected";

type TabType = "reservations" | "userInfo" | "waitlist";


export default function UserPage() {
  const { user } = useContext(AuthContext);
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabType>("reservations");
  const image = "Backgrounds/backgroundHome.jpg";

  return (
    <Protected>
      <main className="fixed top-0 left-0 w-full h-screen overflow-hidden" data-theme="dark">
        {/* Fundo */}
        <Background image={image} position="fixed" />

        {/* HEADER FIXO */}
        <div className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md border-b border-white/20 px-8 py-6">
          <Header language={language} name={user?.name || "User"} />
        </div>

        {/* CONTEÚDO GERAL */}
        <div className="fixed top-28 left-0 right-0 bottom-0 overflow-y-auto p-10">
          {/* NAVBAR */}
          <NavBar language={language} activate={activeTab} setActivate={setActiveTab} />

          {/* CONTAINER DAS ABAS */}
          <div className="backdrop-blur-md bg-white/5 border border-white/20 rounded-lg p-12 ">

            {/* RESERVAS */}
            {activeTab === "reservations" && <Reservations language={language} />}

            {/* MINHA CONTA */}
            {activeTab === "userInfo" && <User language={language} />}

            {/* FILA DE ESPERA */}
            {activeTab === "waitlist" && <WaitList language={language} />}

          </div>
        </div>

        <ChangeLanguage />
      </main>
    </Protected>
  );
}
