"use client";

import { motion } from "framer-motion";
import styles from "@/styles/textFont.module.css";
import Link from "next/link";
import { textExperience } from "@/data/textExperience";

export default function SilenceBetweenFlavors({language}:LanguageProps) {
  const text=textExperience[language].silence;
  return (
    <section className="w-full py-20 px-8 md:px-16 flex flex-col md:flex-row-reverse justify-between items-center gap-12">
      

      <motion.div
        className="flex flex-col max-w-xl text-center md:text-left"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >

        <h2 className={`${styles.PlayfairDisplay} text-4xl md:text-5xl font-semibold mb-4`}>
          {text.title}
        </h2>


        <p className={`${styles.MontserratLight} text-lg md:text-xl leading-relaxed mb-6`}>
          {text.subtitle}
        </p>


        <p className={`${styles.MontserratLight} text-sm md:text-base text-foreground/70 italic`}>
          {text.text}
        </p>


        <motion.div
          className="mt-6 inline-block px-8 py-3 rounded-lg border border-foreground font-semibold text-center transition hover:bg-foreground hover:text-background"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          viewport={{ once: true }}
        >
            <Link href="/reservas">{text.link}</Link>
        </motion.div>
      </motion.div>

      {/* Imagem */}
      <motion.div
        className="w-full md:w-1/2 rounded-lg overflow-hidden shadow-lg"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <img
          src="/Gallery/image7.jpg" // substitua pela imagem escolhida
          alt="Mesa de jantar elegante, taça de vinho, silêncio e intimidade"
          className="w-full h-full object-cover"
        />
      </motion.div>

    </section>
  );
}
