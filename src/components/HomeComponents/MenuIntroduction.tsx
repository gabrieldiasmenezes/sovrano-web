"use client";
import { motion } from "framer-motion";
import { textHome } from "@/data/textHome";
import styles from "@/styles/textFont.module.css";
import Link from "next/link";


export default function MenuIntroduction({ language }: LanguageProps) {
  const textMenu = textHome[language].menuIntroduction;
  const menuLanguage=language==="PT-BR"?"PTBR":"EN";
  return (
    <section
      className="w-full py-10 px-6 md:px-12 flex flex-col items-center justify-center gap-10 pt-3 "
      data-theme="light"
    >
      {/* TÍTULO COM FADE SUAVE */}
      <motion.h1
        className={`${styles.PlayfairDisplay} text-3xl md:text-5xl font-semibold text-center pb-10`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.0 }}
        viewport={{ once: true }}
      >
        {textMenu.title}
      </motion.h1>

      <div className="w-full flex flex-col-reverse md:flex-row justify-between text-center md:text-start items-center gap-10 md:gap-16 ">

        {/* TEXTO – ENTRADA DA ESQUERDA */}
        <motion.div
          className="flex flex-col space-y-4 md:space-y-6 px-2 md:px-6 lg:px-10"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <h3 className={`${styles.PlayfairDisplay} text-xl md:text-2xl font-semibold`}>
            {textMenu.titleT}
          </h3>

          <p className={`${styles.PlayfairDisplay} text-base md:text-lg font-semibold leading-relaxed`}>
            {textMenu.subtitleT}
          </p>

          <Link
            className={`${styles.MontserratLight} px-6 py-3 bg-transparent border-foreground border-2 font-semibold rounded-lg hover:bg-foreground hover:text-primary transition duration-300 w-fit mt-2 self-center md:self-start`}
            href={`pdfs/SOVRANO-${menuLanguage}.pdf`}
          >
            {textMenu.button}
          </Link>
        </motion.div>

        {/* IMAGEM – ENTRADA DA DIREITA */}
        <motion.div
          className="w-full flex justify-center md:justify-end"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <img
            src="Gallery/tiramisu.png"
            alt={textMenu.titleT}
            className="w-[85%] sm:w-[70%] md:w-[420px] lg:w-[520px] xl:w-[600px] h-auto object-cover rounded-lg shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
}
