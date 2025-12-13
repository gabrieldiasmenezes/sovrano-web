"use client";

import { AuthContext } from "@/app/context/AuthContext";
import { userPage } from "@/data/userPage";
import styles from "@/styles/textFont.module.css";
import { useContext, useState } from "react";
import Info from "./components/Info";
import { formatPhone } from "@/util/formatPhone";
import DeleteAccountModal from "./components/DeleteAccountModal";
import LoadingPage from "../LoadingPage";
import Link from "next/link";

export default function User({ language }: LanguageProps) {
    const { user, deleteAccount,loading } = useContext(AuthContext);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const handleDelete = () => {
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = async () => {
        await deleteAccount();
        setIsDeleteModalOpen(false);
    };

    const handleCancelDelete = () => {
        setIsDeleteModalOpen(false);
    };

    if(loading) return <LoadingPage/>

    return (
        <>
            <div className="space-y-8">
                <h2
                    className={`${styles.PlayfairDisplay} text-primary text-2xl mb-6 font-light`}
                >
                    {userPage[language].userInfo}
                </h2>

                <div className="space-y-6">
                    <Info label={userPage[language].account.name} info={user?.name} />
                    <Info
                        label={userPage[language].account.phone}
                        info={formatPhone(user?.phone)}
                    />
                    <Info label="Email" info={user?.email} />
                </div>

                <div className="flex gap-4 pt-6">
                    <Link href={"/EditAccount"} className="text-foreground text-sm uppercase tracking-wider px-8 py-3 bg-primary border border-primary rounded-lg hover:bg-transparent hover:text-primary transition-all">
                        {userPage[language].account.edit}
                    </Link>

                    <button
                        onClick={handleDelete}
                        className="text-red-400 text-sm uppercase tracking-wider px-8 py-3 border border-red-400 rounded-lg hover:bg-red-400 hover:text-black transition-all"
                    >
                        {userPage[language].account.delete}
                    </button>
                </div>
            </div>

            {isDeleteModalOpen && (
                <DeleteAccountModal
                    language={language}
                    onConfirm={handleConfirmDelete}
                    onCancel={handleCancelDelete}
                />
            )}
        </>
    );
}
