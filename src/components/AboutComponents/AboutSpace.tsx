"use client";

import { motion } from "framer-motion";
import styles from "@/styles/textFont.module.css";
import { textAbout } from "@/data/textAbout";

export default function AboutSpace({ language }: LanguageProps) {
  const text = textAbout[language].aboutSpace;

  return (
    <section className="w-full py-20 px-6 md:px-16 flex flex-col items-center gap-12" data-theme="light">
      
      {/* TÍTULO */}
      <motion.h1
        className={`${styles.PlayfairDisplay} text-4xl md:text-5xl font-semibold text-center max-w-3xl`}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {text.title}
      </motion.h1>

      {/* SUBTÍTULO */}
      <motion.p
        className={`${styles.MontserratLight} text-lg md:text-xl text-center italic text-foreground/80`}
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
      >
        {text.subtitle}
      </motion.p>

      {/* IMAGEM DO AMBIENTE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.3 }}
        viewport={{ once: true }}
        className="w-full max-w-5xl h-80 md:h-[420px] rounded-xl overflow-hidden shadow-lg"
      >
        <img
          src="/Gallery/image1.jpg"
          alt="Detalhes do ambiente Sovrano"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* TEXTO PRINCIPAL */}
      <div className="flex flex-col gap-6 max-w-4xl text-center">
        {text.text.map((paragraph, index) => (
          <motion.p
            key={index}
            className={`${styles.MontserratLight} text-base md:text-lg leading-relaxed`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 * index }}
            viewport={{ once: true }}
          >
            {paragraph}
          </motion.p>
        ))}
      </div>

    </section>
  );
}
