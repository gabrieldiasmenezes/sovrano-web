"use client";
import styles from "@/styles/textFont.module.css";
import Carousel from "./Carousel";
import { motion } from "framer-motion";
import { textHome } from "@/data/textHome";


export default function ExperienceSection({ language }: LanguageProps) {
  const text=textHome[language].carousel
  return (
    <section
      className="flex flex-col w-full min-h-[100%] p-10"
      data-theme="light"
    >
      {/* CONTAINER FADE + SLIDE UP */}
      <motion.div
        className="flex flex-col w-full text-center items-center gap-3"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h1 className={`${styles.PlayfairDisplay} text-4xl`}>{text.title}</h1>

        <p className={`${styles.MontserratLight} w-[60%]`}>{text.subtitle}</p>
      </motion.div>

      {/* CARROSSEL COM ENTRADA SUAVE */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true }}
      >
        <Carousel />
      </motion.div>
    </section>
  );
}
