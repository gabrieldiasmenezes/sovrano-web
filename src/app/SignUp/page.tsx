"use client"
import Link from "next/link";
import styles from "@/styles/textFont.module.css";
import Background from "@/components/layout/Background";
import { useLanguage } from "../context/LanguageContext";
import ChangeLanguage from "@/components/layout/ChangeLanguage";
import Input from "@/components/layout/Input";
import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import {AuthContext} from "../context/AuthContext";
import { dataSignUp } from "@/data/signUp";
import LoadingPage from "@/components/LoadingPage";

export default function SignUp(){
    const { language } = useLanguage();
    const {signUp,error,loading}=useContext(AuthContext);
    const router = useRouter();
    const image="Backgrounds/backgroundAuth.jpg";
    const [name,setName]=useState("");
    const [phone,setPhone]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const newUser={
        name,
        phone,
        email,
        password,
    }

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();

        const success = await signUp(newUser);

        if (success) {
            router.push("/UserPage");
        }
    };

    if(loading) return <LoadingPage/>;

    return(
        <>
            <Link 
                className={`${styles.PlayfairDisplay} text-primary absolute top-3 left-10 text-xl z-101 font-semibold hover:underline`} 
                href="/">{dataSignUp[language].back}</Link>

            <main className="z-100 fixed flex top-0 left-0 w-full h-full justify-center items-center" data-theme="dark">

                <form 
                    onSubmit={handleSignUp}
                    className="relative flex flex-col items-center justify-center backdrop-blur-md p-10 rounded-lg border-1 border-white/30"
                >
                    <h1 className={`${styles.PlayfairDisplay} text-primary text-xl md:text-2xl mb-6`} >
                        {dataSignUp[language].title}
                    </h1>

                    {error && (
                        <p className="text-red-500 mb-4">{error[language]}</p>
                    )}

                    <div className="relative flex flex-col mb-7">
                        
                        <Input 
                            label={dataSignUp[language].name}
                            input={{
                                type:"name",
                                value:name,
                                onChange:(e)=>setName(e.target.value),
                                id:"name",
                                name:"name",
                                required:true
                            }}
                        />
                        <Input 
                            label={dataSignUp[language].phone}
                            input={{
                                type:"phone",
                                value:phone,
                                onChange:(e)=>setPhone(e.target.value),
                                id:"phone",
                                name:"phone",
                                required:true
                            }}
                        />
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
                            label={dataSignUp[language].password}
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
                        className={`${styles.PlayfairDisplay} text-foreground text-xl px-20 py-1 rounded-lg mb-6 bg-primary border-1 border-primary hover:bg-transparent hover:text-primary transform-all duration-300`} 
                        type="submit"
                    >
                        {dataSignUp[language].submit}
                    </button>

                </form>

                <ChangeLanguage/>
                <Background image={image}/>
            </main>
        </>
    )
}
