"use client";

import styles from "@/styles/textFont.module.css";
import { userPage } from "@/data/userPage";

type DeleteAccountModalProps = {
    language: Language;
    onConfirm: () => void;
    onCancel: () => void;
};

export default function DeleteAccountModal({
    language,
    onConfirm,
    onCancel,
}: DeleteAccountModalProps) {
    const t = userPage[language].deleteAccountConfirmation;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl border border-white/20 bg-background p-8 shadow-2xl">
                <h3
                    className={`${styles.PlayfairDisplay} text-primary text-xl mb-4 font-light`}
                >
                    {userPage[language].account.delete}
                </h3>

                <p
                    className={`${styles.MontserratLight} text-foreground/80 mb-8 leading-relaxed`}
                >
                    {t.question}
                </p>

                <div className="flex justify-end gap-4">
                    <button
                        onClick={onCancel}
                        className="px-6 py-2 rounded-lg border border-white/30 text-foreground/80 hover:bg-white/10 transition-all"
                    >
                        {t.cancel}
                    </button>

                    <button
                        onClick={onConfirm}
                        className="px-6 py-2 rounded-lg border border-red-500 text-red-400 hover:bg-red-500 hover:text-black transition-all"
                    >
                        {t.confirm}
                    </button>
                </div>
            </div>
        </div>
    );
}
