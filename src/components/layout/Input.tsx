import styles from "@/styles/textFont.module.css";
import { InputHTMLAttributes } from "react";

type InputProps={
    label:string;
    input:InputHTMLAttributes<HTMLInputElement>;
}
export default function Input({label,input}:InputProps){
    return(
        <>
            <label className={`${styles.PlayfairDisplay} text-primary block mb-2`}  htmlFor="email">{label}</label>
            <input 
                className="mb-4 text-white p-2 rounded-lg w-72 bg-primary/30" 
                {...input}
            />
        </>
    )
}