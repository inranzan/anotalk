import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Typo from "./Typo";
import { colors, radius, spacingY } from "@/constants/theme";
import BackButton from "./BackButton";

const Header = ({ title, style }) => {
    return (
        <View style={[styles.container, style]}>
            <View style={styles.back}>
                <BackButton route={"/(main)/home"} />
            </View>
            {title && (
                <Typo fontWeight={"600"} size={22} color={colors.text}>
                    {title}
                </Typo>
            )}
        </View>
    );
};

export default Header;

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        paddingVertical: spacingY._10,
        gap: spacingY._10,
    },
    back: {
        borderWidth: 2,
        borderRadius: radius.full,
        borderCurve: "continuous",
        borderColor: "#333",
    },
});
