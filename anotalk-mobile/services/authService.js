import { API_URL } from "@/constants/app";
import axios from "axios";

const login = async ({ username, password }) => {
    try {
        const response = await axios.post(`${API_URL}/auth/login`, {
            username,
            password,
        });

        const data = response.data;

        return data;
    } catch (error) {
        console.log("LOGIN ERROR: ", error);
        const message = error?.response?.data?.message || "Login failed.";

        throw new Error(message);
    }
};

const register = async ({ username, password }) => {
    try {
        console.log(username);
        const response = await axios.post(`${API_URL}/auth/register`, {
            username,
            password,
        });

        const data = response.data;

        return data;
    } catch (error) {
        console.log("REGISTER ERROR: ", error);
        const message =
            error?.response?.data?.message || "Registration failed.";

        throw new Error(message);
    }
};

const authService = {
    login,
    register,
};

export default authService;
