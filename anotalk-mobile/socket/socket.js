import { API_URL } from "@/constants/app";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { io } from "socket.io-client";

let socket = null;

export async function connectSocket() {
    const token = await AsyncStorage.getItem("token");

    console.log(token);

    if (!token) {
        throw new Error("No token found. User not logged in.");
    }

    if (!socket) {
        socket = io(API_URL, {
            auth: { token },
            autoConnect: true,
        });

        await new Promise((resolve) => {
            socket.on("connect", () => {
                console.log("Socket connected:", socket.id);
                resolve(true);
            });
        });

        socket.on("disconnect", () => {
            console.log("Socket disconnected.");
        });
    }

    return socket;
}

export function getSocket() {
    return socket;
}

export function disconnectSocket() {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
}
