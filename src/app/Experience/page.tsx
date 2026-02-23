"use client";
//import styles from "@/styles/textFont.module.css";
import { useLanguage } from "@/app/context/LanguageContext";

import useSectionThemeObserver from "@/hooks/useSectionThemeObserver";
import Footer from "@/components/layout/Footer";
import FixedComponent from "@/components/layout/FixedComponent";
import { textExperience } from "@/data/textExperience";
import ArtOfService from "@/components/ExperienceComponents/ArtOfService";
import Toast from "@/components/ExperienceComponents/Toast";
import SilenceBetweenFlavors from "@/components/ExperienceComponents/SilenceBetweenFlavors";


export default function Experience() {
  const { language } = useLanguage();
  const image = "Gallery/image1.jpg";
  const text = textExperience[language].hero;

  useSectionThemeObserver();

  return (
    <main className="relative w-full min-h-screen">

      <FixedComponent 
        language={language} 
        title={text.title} 
        subtitle={text.subtitle} 
        image={image}
      />

      <ArtOfService language={language}/>

      <Toast language={language}/>

      <SilenceBetweenFlavors language={language}/>

      <Footer language={language}/>



    </main>
  );
}
