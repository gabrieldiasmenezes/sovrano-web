import { api } from "@/api/api";

export const AuthService = {
    async login(email: string, password: string): Promise<void> {
        const response = await fetch(`${api.baseURL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (response.status === 403) {
            throw {
                "PT-BR": "Usuário bloqueado. Contate o administrador.",
                "EN": "User blocked. Contact the administrator.",
            } as ErrorLanguage;
        }

        if (!response.ok) {
            throw {
                "PT-BR": "Email ou senha incorretos.",
                "EN": "Incorrect email or password.",
            } as ErrorLanguage;
        }

        const { token } = await response.json();
        localStorage.setItem("authToken", token);
    },

    logout() {
        localStorage.removeItem("authToken");
    },

    getToken() {
        return localStorage.getItem("authToken");
    },
};
