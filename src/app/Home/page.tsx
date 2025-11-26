"use client";
//import styles from "@/styles/textFont.module.css";
import { useLanguage } from "@/app/context/LanguageContext";
import { textHome } from "@/data/textHome";
import useSectionThemeObserver from "@/hooks/useSectionThemeObserver";
import ExperienceSection from "@/components/HomeComponents/ExperienceSection";

import MenuIntroduction from "@/components/HomeComponents/MenuIntroduction";
import PhilosophySovrano from "@/components/HomeComponents/PhilosophySovrano";
import Location from "@/components/HomeComponents/Location";
import Footer from "@/components/layout/Footer";
import FixedComponent from "@/components/layout/FixedComponent";


export default function HomePage() {
  const { language } = useLanguage();
  const image = "Backgrounds/BackgroundHome.jpg";
  const text = textHome[language];

  useSectionThemeObserver();

  return (
    <main className="relative w-full min-h-screen">

      <FixedComponent 
        language={language} 
        title={text.hero.title} 
        subtitle={text.hero.subtitle} 
        image={image}
      />

      <ExperienceSection language={language} />

      <MenuIntroduction language={language}/>

      <PhilosophySovrano language={language}/>

      <Location language={language}/>

      <Footer language={language}/>


    </main>
  );
}
