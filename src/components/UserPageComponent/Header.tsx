"use client"
import { AuthContext } from "@/app/context/AuthContext";
import { userPage } from "@/data/userPage";
import styles from "@/styles/textFont.module.css";
import { useRouter } from "next/navigation";
import { useContext } from "react";


type HeaderProps=LanguageProps &{
    name:string;
}
export default function Header({name,language}:HeaderProps){
    const {logout}=useContext(AuthContext);
    const router = useRouter();
    const handleLogout=()=>{
        try{
            logout();
            router.push("/");

        }catch(error){
            console.error("Erro ao fazer logout:", error);
            alert("Erro ao fazer logout. Tente novamente.");
        }
    }
    return(      
        <div className="flex justify-between items-center max-w-7xl mx-auto">
            <div>
                <p className={`${styles.MontserratLight} text-primary text-sm opacity-70`}>
                    {userPage[language].welcome}
                </p>
                <h1 className={`${styles.PlayfairDisplay} text-primary text-3xl font-light`}>
                    {name}
                </h1>
            </div>
            <button className={`${styles.MontserratLight} text-red-400 border border-red-400 px-6 py-2 rounded-md hover:bg-red-400 hover:text-black transition-all duration-300`} onClick={handleLogout}>
                {userPage[language].logout}
            </button>
        </div>
    )
}
