import authService from "@/services/authService";
import { connectSocket, disconnectSocket } from "@/socket/socket";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { jwtDecode } from "jwt-decode";
import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);

    const router = useRouter();

    useEffect(() => {
        loadToken();
    }, []);

    // load token

    const loadToken = async () => {
        const storedToken = await AsyncStorage.getItem("token");
        console.log(storedToken);

        if (!storedToken) {
            gotoWelcomePage();
            return;
        }

        const decoded = jwtDecode(storedToken);

        if (storedToken) {
            try {
                if (decoded.exp && decoded.exp < Date.now() / 1000) {
                    // token has expired
                    await AsyncStorage.removeItem("token");
                    gotoWelcomePage();
                    return;
                }

                setToken(storedToken);
                await connectSocket();
                setUser(decoded.user);

                gotoHomePage();
            } catch (error) {
                gotoWelcomePage();
                console.log("failed to decode token: ", error);
            }
        } else {
            gotoWelcomePage();
        }
    };

    const gotoWelcomePage = () => {
        setTimeout(() => {
            router.push("/(auth)/welcome");
        }, 1500);
    };
    const gotoHomePage = () => {
        setTimeout(() => {
            router.push("/(main)/home");
        }, 1500);
    };

    // update token
    const updateToken = async (token) => {
        if (token) {
            setToken(token);
            await AsyncStorage.setItem("token", token);

            // decode token to get user info
            const decoded = jwtDecode(token);
            console.log("DECODED TOKEN: ", decoded);
            setUser(decoded.user);
        }
    };

    const login = async (username, password) => {
        const response = await authService.login(username, password);

        await updateToken(response.token);
        await connectSocket();

        router.replace("/(main)/home");
    };

    const register = async ({ username, password }) => {
        const response = await authService.register({ username, password });

        await updateToken(response.token);
        await connectSocket();

        router.replace("/(main)/home");
    };

    const logout = async () => {
        setToken(null);
        setUser(null);
        await AsyncStorage.removeItem("token");
        await disconnectSocket();

        router.replace("/(auth)/welcome");
    };

    return (
        <AuthContext.Provider value={{ token, user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        console.log("useAuth must be called within the AuthContext.");
    }

    return context;
};
