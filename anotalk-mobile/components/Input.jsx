import { colors, radius, spacingX } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import React, { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

const Input = ({
    containerStyle,
    placeholder,
    icon,
    inputStyle,
    secureTextEntry = false,
    inputRef,
    onChangeText,
}) => {
    const [isFocused, setIsFocused] = useState(false);
    return (
        <View
            style={[
                styles.container,
                containerStyle,
                isFocused && styles.focusedContainer,
            ]}
        >
            {icon}
            <TextInput
                style={[styles.input, inputStyle]}
                secureTextEntry={secureTextEntry}
                placeholder={placeholder}
                placeholderTextColor={colors.neutral400}
                ref={inputRef}
                onChangeText={onChangeText}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
            />
        </View>
    );
};

export default Input;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        backgroundColor: "#111", // Dark background
        height: verticalScale(56),
        borderRadius: radius.full,
        borderCurve: "continuous",
        gap: spacingX._10,
        paddingHorizontal: spacingX._15,
        borderColor: "#333", // Dark border
    },
    focusedContainer: {
        borderColor: colors.primary,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: colors.text, // Light text
    },
});
