"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { images } from "@/data/imageCarousel";
import { motion } from "framer-motion";

export default function Carousel() {
  const [index, setIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3); // valor padrão (desktop)

  // Detecta as quebras de tela automaticamente
  useEffect(() => {
    const updateItems = () => {
      if (window.innerWidth < 640) setItemsPerView(1);      // mobile
      else if (window.innerWidth < 1024) setItemsPerView(2); // tablet
      else setItemsPerView(3);                               // desktop
    };

    updateItems();
    window.addEventListener("resize", updateItems);

    return () => window.removeEventListener("resize", updateItems);
  }, []);

  const nextSlide = () =>
    setIndex((prev) =>
      prev + itemsPerView >= images.length ? 0 : prev + itemsPerView
    );

  const prevSlide = () =>
    setIndex((prev) =>
      prev === 0
        ? Math.max(0, images.length - itemsPerView)
        : prev - itemsPerView
    );

  return (
    <section className="w-full bg-primary py-16 px-8 flex flex-col items-center">
      <motion.div
        className="relative w-full max-w-6xl flex items-center"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* PREV */}
        <button
          onClick={prevSlide}
          className="absolute left-[-50px] z-10 text-foreground border-2 border-foreground p-3 rounded-full shadow-md hover:bg-[#6B5645] hover:text-white transition duration-300"
        >
          <ChevronLeft size={32} />
        </button>

        {/* TRACK */}
        <div className="w-full overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${(index / itemsPerView) * 100}%)`,
            }}
          >
            {images.map((img, i) => (
              <motion.div
                key={i}
                className="px-2 flex-shrink-0"
                style={{ width: `${100 / itemsPerView}%` }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <img
                  src={img}
                  alt={`Imagem ${i + 1}`}
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* NEXT */}
        <button
          onClick={nextSlide}
          className="absolute right-[-50px] z-10 text-foreground border-2 border-foreground p-3 rounded-full shadow-md hover:bg-[#6B5645] hover:text-white transition duration-300"
        >
          <ChevronRight size={32} />
        </button>
      </motion.div>
    </section>
  );
}
