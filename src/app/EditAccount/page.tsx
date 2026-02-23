"use client";

import { useContext, useState } from "react";
import { AuthContext } from "@/app/context/AuthContext";
import styles from "@/styles/textFont.module.css";
import Input from "@/components/layout/Input";
import LoadingPage from "@/components/LoadingPage";
import Protected from "@/components/Protected";
import Background from "@/components/layout/Background";
import ChangeLanguage from "@/components/layout/ChangeLanguage";
import { useLanguage } from "../context/LanguageContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { editAccountData } from "@/data/editAccount";

export default function EditAccount() {
    const { language } = useLanguage();
    const { user, updateAccount, loading } = useContext(AuthContext);
    const router = useRouter();

    const [name, setName] = useState(user?.name ?? "");
    const [phone, setPhone] = useState(user?.phone ?? "");

    const image = "Backgrounds/backgroundHome.jpg";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await updateAccount(name, phone);
        router.push("/UserPage");
    };

    if (loading) return <LoadingPage />;

    return (
        <Protected>
            <main
                className="relative min-h-screen flex items-center justify-center px-6 "
                data-theme="dark"
            >
                {/* CARD */}
                <div className="relative z-10 w-full max-w-xl rounded-2xl border border-white/20  backdrop-blur-md p-10 shadow-2xl">

                    {/* TÍTULO */}
                    <h1 className={`${styles.PlayfairDisplay} text-primary text-2xl mb-2 font-light`}>
                        {editAccountData[language].editPage.title}
                    </h1>

                    <p className={`${styles.MontserratLight} text-primary/70 mb-8`}>
                        {editAccountData[language].editPage.text}
                    </p>

                    {/* FORM */}
                    <form onSubmit={handleSubmit} className="space-y-6">

                        <Input
                            label={editAccountData[language].account.name}
                            input={{
                                type: "text",
                                value: name,
                                onChange: (e) => setName(e.target.value),
                                maxLength: 100,
                                required: true,
                            }}
                        />

                        <Input
                            label={editAccountData[language].account.phone}
                            input={{
                                type: "tel",
                                value: phone,
                                onChange: (e) => setPhone(e.target.value),
                                maxLength: 20,
                            }}
                        />

                        {/* EMAIL (somente leitura) */}
                        <div>

                            <label className="block text-sm text-primary/60 mb-1">
                                Email
                            </label>
                            <input
                                value={user?.email ?? ""}
                                disabled
                                className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-primary/50 cursor-not-allowed"
                            />
                        </div>

                        {/* AÇÕES */}
                        <div className="flex justify-between items-center pt-6">

                            <Link
                                href="/ChangePassword"
                                className="text-sm text-primary/60 hover:text-primary hover:underline transition-all"
                            >
                                {editAccountData[language].account.changePassword}
                            </Link>

                            <button
                                type="submit"
                                className={`${styles.PlayfairDisplay} px-8 py-3 rounded-lg bg-primary text-foreground border border-primary hover:bg-transparent hover:text-primary transition-all`}
                            >
                                {editAccountData[language].editPage.button}
                            </button>
                        </div>
                    </form>
                </div>

                <ChangeLanguage />
                <Background image={image} />
            </main>
        </Protected>
    );
}
