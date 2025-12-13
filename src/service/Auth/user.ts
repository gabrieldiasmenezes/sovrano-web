import { api } from "@/api/api";
import { NewUser } from "@/types/apiType";
import { AuthService } from "./auth";

const authHeader = () => ({
    Authorization: `Bearer ${AuthService.getToken()}`,
});

export const UserService = {
    async getMe() {
        const response = await fetch(`${api.baseURL}/users/me`, {
            headers: authHeader(),
        });

        if (!response.ok) throw new Error();
        return response.json();
    },

    async create(user: NewUser) {
        const response = await fetch(`${api.baseURL}/users`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user),
        });

        if (!response.ok) {
            throw {
                "PT-BR": "Erro ao criar a conta.",
                "EN": "Error creating account.",
            };
        }
    },

    async update(name: string, phone: string) {
        const response = await fetch(`${api.baseURL}/users/me`, {
            method: "PUT",
            headers: {
                ...authHeader(),
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, phone }),
        });

        if (!response.ok) throw new Error();
        return response.json();
    },

    async changePassword(currentPassword: string, newPassword: string) {
        const response = await fetch(`${api.baseURL}/users/me/password`, {
            method: "PUT",
            headers: {
                ...authHeader(),
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ currentPassword, newPassword }),
        });

        if (!response.ok) throw new Error();
    },

    async delete() {
        const response = await fetch(`${api.baseURL}/users/me`, {
            method: "DELETE",
            headers: authHeader(),
        });

        if (!response.ok) throw new Error();
    },
};
