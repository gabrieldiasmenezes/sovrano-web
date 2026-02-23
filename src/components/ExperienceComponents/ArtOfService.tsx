"use client";
import { motion } from "framer-motion";
import styles from "@/styles/textFont.module.css";
import ArtCard from "./ArtCard";
import { textExperience } from "@/data/textExperience";


export default function ArtOfService({language}:LanguageProps) {
    const text=textExperience[language].artOfService;
    return (
        <section className="w-full py-20 px-8 md:px-16 flex flex-col items-center gap-16 bg-background-light dark:bg-background-dark" data-theme="light">
        
        {/* Título */}
        <motion.h2
            className={`${styles.PlayfairDisplay} text-4xl md:text-5xl font-semibold text-center max-w-3xl`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
        >
            {text.title}
        </motion.h2>

        {/* Subtítulo */}
        <motion.p
            className={`${styles.MontserratLight} text-lg md:text-xl text-center max-w-2xl`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
        >
            {text.subtitle}
        </motion.p>

        {/* Blocos da jornada do prato */}
        <ArtCard acts={text.acts}/>

        {/* CTA sutil */}
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
            className="mt-12"
        >
            <p className="text-sm text-foreground/70 italic text-center cursor-pointer hover:underline">
            {text.cta}
            </p>
        </motion.div>
        </section>
    );
}
