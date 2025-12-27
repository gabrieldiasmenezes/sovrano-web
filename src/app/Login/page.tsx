"use client"
import Link from "next/link";
import styles from "@/styles/textFont.module.css";
import Background from "@/components/layout/Background";
import { dataLogin} from "@/data/login";
import { useLanguage } from "../context/LanguageContext";
import ChangeLanguage from "@/components/layout/ChangeLanguage";
import Input from "@/components/layout/Input";
import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import {AuthContext} from "../context/AuthContext";
import LoadingPage from "@/components/LoadingPage";

export default function Login(){
    const { language } = useLanguage();
    const {login,error,loading}=useContext(AuthContext);
    const router = useRouter();
    const image="Backgrounds/backgroundAuth.jpg";
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await login(email, password);

        if (success) {
            router.push("/UserPage");
        }
    };

    if(loading) return <LoadingPage/>;

    return(
        <>
            <Link 
                className={`${styles.PlayfairDisplay} text-primary absolute top-3 left-10 text-xl z-101 font-semibold hover:underline`} 
                href="/">{dataLogin[language].back}</Link>

            <main className="z-100 fixed flex top-0 left-0 w-full h-full justify-center items-center" data-theme="dark">

                <form 
                    onSubmit={handleLogin}
                    className="relative flex flex-col items-center justify-center backdrop-blur-md p-10 rounded-lg border-1 border-white/30"
                >
                    <h1 className={`${styles.PlayfairDisplay} text-primary text-xl md:text-2xl mb-6`} >
                        {dataLogin[language].loginPage}
                    </h1>

                    {error && (
                        <p className="text-red-500 mb-4">{error[language]}</p>
                    )}

                    <div className="relative flex flex-col mb-7">
                        <Input 
                            label="Email:"
                            input={{
                                type:"email",
                                value:email,
                                onChange:(e)=>setEmail(e.target.value),
                                id:"email",
                                name:"email",
                                required:true
                            }}
                        />
                        <Input 
                            label={dataLogin[language].password + ":"}
                            input={{
                                type:"password",
                                value:password,
                                onChange:(e)=>setPassword(e.target.value),
                                id:"password",
                                name:"password",
                                required:true,
                            }}
                        />
                    </div>

                    <button 
                        className={`${styles.PlayfairDisplay} text-foreground text-xl px-20 py-1 border-1 border-primary rounded-lg mb-6 bg-primary hover:bg-transparent hover:text-primary transform-all duration-300`} 
                        type="submit"
                    >
                        {dataLogin[language].sigin}
                    </button>

                    <p className={`${styles.PlayfairDisplay} text-primary block mb-2`} >
                        {dataLogin[language].withoutAccount} 
                        <Link className="text-foreground hover:underline" href="/SignUp">
                            {dataLogin[language].createAccount}
                        </Link>
                    </p>
                </form>

                <ChangeLanguage/>
                <Background image={image}/>
            </main>
        </>
    )
}
