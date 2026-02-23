import styles from "@/styles/textFont.module.css";
import { motion } from "framer-motion";


type Acts={
    title:string,
    subtitle:string,
    img:string,
}

type ArtCardProps={
    acts:Acts[]
}
export default function ArtCard({acts}:ArtCardProps){
    
    return(
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-7xl mt-12">
            {acts.map((act, index) => (
            <motion.div
                key={index}
                className="flex flex-col items-center text-center gap-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: index * 0.3 }}
                viewport={{ once: true }}
            >
                <div className="w-full h-56 rounded-lg overflow-hidden shadow-lg">
                <img src={act.img} alt={act.title} className="w-full h-full object-cover" />
                </div>
                <h3 className={`${styles.PlayfairDisplay} text-2xl font-semibold`}>{act.title}</h3>
                <p className={`${styles.MontserratLight} leading-relaxed`}>{act.subtitle}</p>
            </motion.div>
            ))}
        </div>
    )
}