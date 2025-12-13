"use client";

import { createContext, useEffect, useState } from "react";
import { UserService } from "@/service/Auth/user";
import { AuthService } from "@/service/Auth/auth";
import { useAuthActions } from "@/hooks/useAuthActions";
import { AuthContextType } from "@/types/context";
import { NewUser } from "@/types/apiType";

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export default function AuthProvider({ children }: { children: React.ReactNode }) {
    const auth = useAuthActions();
    const [authLoading, setAuthLoading] = useState(true);

    /* ========= REHYDRATION ========= */
    useEffect(() => {
        const init = async () => {
            const token = AuthService.getToken();
            if (!token) {
                setAuthLoading(false);
                return;
            }

            try {
                const me = await UserService.getMe();
                auth.setUser(me);
            } catch {
                AuthService.logout();
            } finally {
                setAuthLoading(false);
            }
        };

        init();
    }, [auth]);

    /* ========= LOGIN ========= */
    const login = async (email: string, password: string) => {
        await AuthService.login(email, password);
        const me = await UserService.getMe();
        auth.setUser(me);
    };

    /* ========= SIGN UP ========= */
    const signUp = async (user: NewUser) => {
        await UserService.create(user);
        await AuthService.login(user.email, user.password);
        const me = await UserService.getMe();
        auth.setUser(me);
    };

    /* ========= LOGOUT ========= */
    const logout = () => {
        AuthService.logout();
        auth.setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user: auth.user,
                loading: auth.loading,
                error: auth.error,
                authLoading,

                login,
                signUp,
                logout,

                updateAccount: auth.updateAccount,
                changePassword: auth.changePassword,
                deleteAccount: auth.deleteAccount,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
