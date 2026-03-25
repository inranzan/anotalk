import { colors } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import React from "react";
import { StyleSheet, Text } from "react-native";

const Typo = ({
    children,
    size = 16,
    fontWeight = "600",
    color = colors.text,
    style,
    textProps,
}) => {
    const textStyle = {
        fontSize: verticalScale(size),
        fontWeight,
        color,
    };

    return (
        <Text style={[textStyle, style]} {...textProps}>
            {children}
        </Text>
    );
};

export default Typo;

const styles = StyleSheet.create({});
