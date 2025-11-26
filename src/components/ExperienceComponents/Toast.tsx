"use client";
import { motion } from "framer-motion";
import styles from "@/styles/textFont.module.css";
import { textExperience } from "@/data/textExperience";

export default function Toast({ language }: LanguageProps) {
    const text=textExperience[language].toast;

    return (
        <section className="w-full py-20 px-8 md:px-16">
        <div className="flex flex-col md:flex-row justify-center md:justify-between items-center gap-8 md:gap-16 max-w-7xl mx-auto">
            
            {/* Texto */}
            <motion.div
            className="flex flex-col text-center md:text-left max-w-xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            >
            <h2 className={`${styles.PlayfairDisplay} text-4xl md:text-5xl font-semibold`}>
                {text.title}
            </h2>
            <p className={`${styles.MontserratLight} mt-4 text-lg md:text-xl`}>
                {text.subtitle}
            </p>
            <p className="mt-6 text-sm text-primary/70 italic cursor-pointer hover:underline">
                {text.cta}
            </p>
            </motion.div>

            {/* Imagem de destaque */}
            <motion.div
            className="w-full md:w-1/2 h-64 md:h-96 rounded-lg overflow-hidden shadow-lg"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            >
            <img
                src="/Gallery/toast.jpg"
                alt={text.title}
                className="w-full h-full object-cover"
            />
            </motion.div>
        </div>
        </section>
    );
}
