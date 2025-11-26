import { textHome } from "@/data/textHome";
import { motion } from "framer-motion";


export default function Location({language}:LanguageProps) {
  const text=textHome[language].location;
  const title=text.title;
  const opening=text.opening;
  const pList=[
    "Rua Padre João Manuel, 1001 — Jardins, São Paulo",
    opening.lunch,
    opening.dinner,
    opening.openingSunday,
    text.valet
  ]
  return (
    <section className="w-full px-6 md:px-12 lg:px-32 py-24 bg-primary text-foreground" data-theme="light">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* Texto */}
        <div className="flex flex-col gap-8 text-center md:text-start">

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-3xl md:text-4xl font-light leading-tight"
          >
            {title.base}  <br/> {title.break}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed"
          >
            {text.subtitle}
          </motion.p>

          {/* Informações práticas */}
          <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-sm space-y-1 text-muted-foreground"
          >
            {pList.map((p)=>( <p key={p}> {p} </p> ))}
          </motion.div>


        </div>

        {/* Mapa menor e elegante */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-xl border border-white/10"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.784705638506!2d-46.66842132374223!3d-23.577202862383925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59e6ce03a7f1%3A0x49d38183dfc05a45!2sR.%20Padre%20Jo%C3%A3o%20Manoel%2C%201001%20-%20Cerqueira%20C%C3%A9sar%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001453-000!5e0!3m2!1spt-BR!2sbr!4v1701200000000"
            loading="lazy"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
