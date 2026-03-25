import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { colors, radius } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
// No expo-image

const Avatar = ({ url, size = 40, style, isGroup = false }) => {
    return (
        <View
            style={[
                styles.avatar,
                { height: verticalScale(size), width: verticalScale(size) },
                style,
            ]}
        >
            <Text style={[styles.avatarText, { fontSize: verticalScale(size) * 0.45 }]}>
                {isGroup ? "G" : "?"}
            </Text>
        </View>
    );
};

export default Avatar;

const styles = StyleSheet.create({
    avatar: {
        alignSelf: "center",
        backgroundColor: "#111",
        height: verticalScale(47),
        width: verticalScale(47),
        borderRadius: radius.full,
        borderWidth: 1,
        borderColor: colors.primary,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
    },
    avatarText: {
        color: colors.primary,
        fontWeight: "bold",
    }
});
