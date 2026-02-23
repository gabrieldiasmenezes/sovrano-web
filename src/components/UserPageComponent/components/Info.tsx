
import styles from "@/styles/textFont.module.css";


type InfoProps={
    label:string;
    info:string | undefined;
}
export default function Info({label,info}:InfoProps){
    return(
        <div className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-lg p-8">
                    <label className={`${styles.MontserratLight} text-primary text-xs uppercase block mb-2`}>
                        {label}
                    </label>
                    <p className={`${styles.MontserratLight} text-primary text-lg`}>
                        {info}
                    </p>
        </div>
    )

}