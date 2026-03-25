import { colors, radius } from "@/constants/theme";
import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

const BackButton = ({ style, route }) => {
    const router = useRouter();

    const handleBack = () => {
        router.push(route);
    };

    return (
        <TouchableOpacity
            style={[styles.container, style]}
            onPress={handleBack}
        >
            <ChevronLeft width={20} height={20} color={colors.primary} />
        </TouchableOpacity>
    );
};

export default BackButton;

const styles = StyleSheet.create({
    container: {
        borderRadius: radius.full,
        backgroundColor: "#222",
        width: 40,
        height: 40,
        justifyContent: "center",
        alignItems: "center",
    },
    backButton: {
        fontSize: 20,
        fontWeight: "bold",
    },
});
