"use client";
import { motion } from "framer-motion";
import styles from "@/styles/textFont.module.css";

type PillarCardProps = {
  title: string;
  subtitle: string;
  img: string;
  index: number;
};

export default function PillarCard({ title, subtitle, img, index }: PillarCardProps) {
  const variants = [
    { initial: { opacity: 0, x: -40 }, animate: { opacity: 1, x: 0 } },
    { initial: { opacity: 0 }, animate: { opacity: 1 } },
    { initial: { opacity: 0, x: 40 }, animate: { opacity: 1, x: 0 } },
  ];

  return (
    <motion.div
      className="flex flex-col items-center text-center gap-6"
      initial={variants[index].initial}
      whileInView={variants[index].animate}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div className="w-full h-56 rounded-lg overflow-hidden shadow-lg">
        <img src={img} alt={title} className="w-full h-full object-cover opacity-90" />
      </div>

      <h3 className={`${styles.PlayfairDisplay} text-2xl font-semibold`}>
        {title}
      </h3>

      <p className={`${styles.MontserratLight} leading-relaxed`}>
        {subtitle}
      </p>
    </motion.div>
  );
}
