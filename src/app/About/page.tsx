"use client";
//import styles from "@/styles/textFont.module.css";
import { useLanguage } from "@/app/context/LanguageContext";
import useSectionThemeObserver from "@/hooks/useSectionThemeObserver";
import Footer from "@/components/layout/Footer";
import FixedComponent from "@/components/layout/FixedComponent";
import { textAbout } from "@/data/textAbout";
import AboutName from "@/components/AboutComponents/AboutName";
import AboutSpace from "@/components/AboutComponents/AboutSpace";
import AboutHands from "@/components/AboutComponents/AboutHands";


export default function About() {
  const { language } = useLanguage();
  const image = "Backgrounds/backgroundAbout.jpg";
  const text = textAbout[language];

  useSectionThemeObserver();

  return (
    <main className="relative w-full min-h-screen">

      <FixedComponent 
        language={language} 
        title={text.hero.title} 
        subtitle={text.hero.subtitle} 
        image={image}
      />

      <AboutName language={language}/>

      <AboutSpace language={language}/>

      <AboutHands language={language}/>

      <Footer language={language}/>


    </main>
  );
}
