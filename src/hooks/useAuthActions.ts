import { useState } from "react";
import { User } from "@/types/apiType";
import { UserService } from "@/service/Auth/user";
import { AuthService } from "@/service/Auth/auth";


export function useAuthActions() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<ErrorLanguage | null>(null);

    const updateAccount = async (name: string, phone: string) => {
        setLoading(true);
        try {
            const updated = await UserService.update(name, phone);
            setUser(updated);
        } catch (err) {
            setError(err as ErrorLanguage);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const changePassword = async (current: string, next: string) => {
        setLoading(true);
        try {
            await UserService.changePassword(current, next);
        } catch (err) {
            setError(err as ErrorLanguage);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const deleteAccount = async () => {
        setLoading(true);
        try {
            await UserService.delete();
            AuthService.logout();
            setUser(null);
        } catch (err) {
            setError(err as ErrorLanguage);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        user,
        setUser,
        loading,
        setLoading,
        error,
        setError,
        updateAccount,
        changePassword,
        deleteAccount,
    };
}
