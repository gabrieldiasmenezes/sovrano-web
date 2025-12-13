"use client";

import { useContext, useState } from "react";
import { AuthContext } from "@/app/context/AuthContext";
import styles from "@/styles/textFont.module.css";
import Input from "@/components/layout/Input";
import LoadingPage from "@/components/LoadingPage";
import Protected from "@/components/Protected";
import Background from "@/components/layout/Background";
import ChangeLanguage from "@/components/layout/ChangeLanguage";
import { useRouter } from "next/navigation";
import { editAccountData } from "@/data/editAccount";
import { useLanguage } from "../context/LanguageContext";

export default function ChangePassword() {
    const { language } = useLanguage();
    const { loading, changePassword } = useContext(AuthContext);
    const router = useRouter();

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const image = "Backgrounds/backgroundAuth.jpg";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (newPassword !== confirmPassword) {
            alert("As senhas não coincidem.");
            return;
        }

        await changePassword(currentPassword, newPassword);
        router.push("/UserPage");
    };

    if (loading) return <LoadingPage />;

    return (
        <Protected>
            <main
                className="relative min-h-screen flex items-center justify-center px-6"
                data-theme="dark"
            >
                <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/20  backdrop-blur-md p-10 shadow-2xl">

                    <h1 className={`${styles.PlayfairDisplay} text-primary text-2xl mb-2 font-light`}>
                        {editAccountData[language].passwordPage.title}
                    </h1>

                    <p className={`${styles.MontserratLight} text-foreground/70 mb-8`}>
                        {editAccountData[language].passwordPage.text}
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        <Input
                            label={editAccountData[language].passwordPage.current}
                            input={{
                                type: "password",
                                value: currentPassword,
                                onChange: (e) => setCurrentPassword(e.target.value),
                                required: true,
                            }}
                        />

                        <Input
                            label={editAccountData[language].passwordPage.new}
                            input={{
                                type: "password",
                                value: newPassword,
                                onChange: (e) => setNewPassword(e.target.value),
                                required: true,
                                minLength: 6,
                            }}
                        />

                        <Input
                            label={editAccountData[language].passwordPage.confirm}
                            input={{
                                type: "password",
                                value: confirmPassword,
                                onChange: (e) => setConfirmPassword(e.target.value),
                                required: true,
                            }}
                        />

                        <button
                            type="submit"
                            className={`${styles.PlayfairDisplay} w-full py-3 rounded-lg bg-primary text-foreground border border-primary hover:bg-transparent hover:text-primary transition-all`}
                        >
                            {editAccountData[language].passwordPage.button}
                        </button>
                    </form>
                </div>

                <ChangeLanguage />
                <Background image={image} />
            </main>
        </Protected>
    );
}
