"use client";

import { motion } from "framer-motion";
import styles from "@/styles/textFont.module.css";
import Link from "next/link";
import PillarCard from "./PillarCard";
import { textHome } from "@/data/textHome";

export default function PhilosophySovrano({language}:LanguageProps) {
    const text=textHome[language].philosophy;
  return (
    <section
      className="w-full py-15 px-8 md:px-16 flex flex-col items-center gap-20"
    >

      {/* TÍTULO */}
      <motion.div
        className="flex flex-col items-center text-center max-w-3xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h1 className={`${styles.PlayfairDisplay} text-4xl md:text-5xl font-semibold`}>
          {text.title}
        </h1>

        <p className={`${styles.MontserratLight} text-lg md:text-xl mt-6 leading-relaxed`}>
          {text.subtitle}
        </p>
      </motion.div>

      {/* GRID DOS PILARES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 w-full max-w-7xl mt-12">
        {text.pillars.map((pillar, index) => (
          <PillarCard
            key={index}
            title={pillar.title}
            subtitle={pillar.subtitle}
            img={pillar.img}
            index={index} // para animar left/center/right
          />
        ))}
      </div>

      {/* CTA FINAL */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
      >
        <Link
          href="/reservas"
          className="px-10 py-4 rounded-lg border border-foreground font-semibold transition hover:bg-foreground hover:text-background">
            {text.button}
        </Link>
      </motion.div>
    </section>
  );
}
