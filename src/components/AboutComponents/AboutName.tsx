"use client";

import { motion } from "framer-motion";
import styles from "@/styles/textFont.module.css";
import { textAbout } from "@/data/textAbout";

export default function AboutName({ language }: LanguageProps) {
  const text = textAbout[language].aboutName;

  return (
    <section className="w-full py-24 px-6 md:px-16 flex justify-center" data-theme="light">
      <div className="max-w-6xl w-full flex flex-col-reverse md:flex-row gap-14 items-center">

        {/* IMAGEM AJUSTADA */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="w-full h-[360px] md:h-[480px] rounded-2xl overflow-hidden shadow-xl"
        >
          <img
            src="/Gallery/PhotoPhilosophy.jpg"
            alt="Mesa posta Sovrano"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* TEXTO */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 text-center md:text-left"
        >
          {/* TÍTULO */}
          <h1 className={`${styles.PlayfairDisplay} text-4xl md:text-5xl font-semibold`}>
            {text.title}
          </h1>

          {/* SUBTÍTULO */}
          <p className={`${styles.MontserratLight} text-lg md:text-xl italic text-foreground/80`}>
            {text.subtitle}
          </p>

          {/* PARÁGRAFOS */}
          <div className="flex flex-col gap-4">
            {text.text.map((paragraph: string, index: number) => (
              <p
                key={index}
                className={`${styles.MontserratLight} text-base md:text-lg leading-relaxed`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
