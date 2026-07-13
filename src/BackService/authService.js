import api from "../api/axios";

class AuthService {

    async signup(userData) {
        const response = await api.post("/auth/register", userData);
        return response.data;
    }

    async login(credentials) {
        const response = await api.post("/auth/login", credentials);
        return response.data;
    }

    async logout() {
        const response = await api.post("/auth/logout");
        return response.data;
    }

    async getCurrentUser() {
        const response = await api.get("/auth/me");
        return response.data;
    }

    async refreshToken() {
        const response = await api.post("/auth/refresh");
        return response.data;
    }
}

export default new AuthService();