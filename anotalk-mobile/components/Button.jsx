import { colors, radius } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Loading from "./Loading";

const Button = ({ children, style, onPress, loading = false }) => {
    if (loading) {
        return (
            <View
                style={[styles.button, style]}
                backgroundColor={colors.primary + "80"}
            >
                <Loading />
            </View>
        );
    }
    return (
        <TouchableOpacity
            style={[styles.button, style]}
            onPress={onPress}
            disabled={loading}
        >
            {children}
        </TouchableOpacity>
    );
};

export default Button;

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.primary,
        borderRadius: radius.full,
        borderCurve: "continuous",
        height: verticalScale(56),
        justifyContent: "center",
        alignItems: "center",
    },
});
