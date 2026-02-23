import { NewUser, User } from "@/types/apiType";

export type AuthContextType = {
    user: User | null;
    loading: boolean;
    authLoading: boolean;
    error: ErrorLanguage | null;

    login: (email: string, password: string) => Promise<boolean>;
    signUp: (user: NewUser) => Promise<boolean>;
    logout: () => void;

    updateAccount: (name: string, phone: string) => Promise<void>;
    changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
    deleteAccount: () => Promise<void>;
};
