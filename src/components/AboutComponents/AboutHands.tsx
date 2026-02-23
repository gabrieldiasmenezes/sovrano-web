"use client";
import { motion } from "framer-motion";
import styles from "@/styles/textFont.module.css";
import { textAbout } from "@/data/textAbout";

export default function AboutHands({ language }:LanguageProps) {
  const text = textAbout[language].aboutHands;

  return (
    <section className="w-full px-6 md:px-20 py-18 flex flex-col gap-20 items-center bg-background" data-theme="light">
      {/* HEADER CONTAINER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="flex flex-col items-center gap-6 max-w-4xl text-center"
      >
        <h1 className={`${styles.PlayfairDisplay} text-4xl md:text-5xl font-semibold`}> 
          {text.title}
        </h1>
        <p className={`${styles.MontserratLight} text-lg md:text-xl italic text-foreground/70 max-w-2xl`}> 
          {text.subtitle}
        </p>
      </motion.div>

      {/* SPLIT LAYOUT */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        {/* IMAGE WITH FLOATING FRAME EFFECT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative w-full h-80 md:h-[460px] rounded-2xl overflow-hidden shadow-xl"
        >
          <img
            src="/Gallery/fotoHands.jpg"
            alt="Hands preparing a dish at Sovrano"
            className="w-full h-full object-cover"
          />

          {/* Floating subtle frame */}
          <div className="absolute inset-0 border border-primary/20 rounded-2xl pointer-events-none"></div>
        </motion.div>

        {/* TEXT BLOCK WITH STAGGER ANIMATION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.25 } }
          }}
          className="flex flex-col gap-6 max-w-xl md:text-left text-center md:items-start items-center"
        >
          {text.text.map((paragraph, index) => (
            <motion.p
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.8 }}
              className={`${styles.MontserratLight} text-base md:text-lg leading-relaxed text-foreground/90`}
            >
              {paragraph}
            </motion.p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
