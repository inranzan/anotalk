import { colors } from "@/constants/theme";
import React from "react";
import {
    Dimensions,
    ImageBackground,
    Platform,
    StatusBar,
    StyleSheet,
    View,
} from "react-native";

const { height } = Dimensions.get("window");

const ScreenWrapper = ({
    children,
    style,
    isModal,
    showPattern = false, // Ignored now
    bgOpacity,
}) => {
    let paddingTop = Platform.OS === "ios" ? height * 0.06 : height * 0.04;
    let paddingBottom = 0;

    if (isModal) {
        paddingTop = height * 0.02;
        paddingBottom = 0;
    }
    return (
        <View
            style={[
                styles.container,
                { backgroundColor: isModal ? "#111" : "#000" },
                style,
            ]}
        >
            <View style={[{ flex: 1, paddingTop, paddingBottom }, style]}>
                <StatusBar
                    barStyle={"light-content"}
                    backgroundColor={"transparent"}
                />
                {children}
            </View>
        </View>
    );
};

export default ScreenWrapper;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
