import { Platform } from "react-native";

export const API_URL =
    Platform.OS === "android"
        ? "http://192.168.1.14:5000"
        : "http://localhost:5000";
