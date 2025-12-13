"use client";

import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/app/context/AuthContext";

type Props = { children: React.ReactNode };

export default function Protected({ children }: Props) {
    const { user, authLoading } = useContext(AuthContext);
    const router = useRouter();

    useEffect(() => {
        if (!authLoading && !user) {
            router.replace("/Login");
        }
    }, [authLoading, user, router]);

    if (authLoading) {
        return (
            <div className="w-full h-screen flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-white/30 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }

    if (!user) return null;

    return <>{children}</>;
}
