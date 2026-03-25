import React from "react";
import { StyleSheet, View } from "react-native";

import Button from "@/components/Button";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, spacingX, spacingY } from "@/constants/theme";
import { useRouter } from "expo-router";
// removed Animated

const Welcome = () => {
    const router = useRouter();

    const pushToRegister = () => {
        router.push("/(auth)/register");
    };

    return (
        <ScreenWrapper showPattern={true}>
            <View style={styles.container}>
                <View style={{ alignItems: "center" }}>
                    <Typo size={42} color={colors.white} fontWeight="900">
                        Anotalk
                    </Typo>
                </View>
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <Typo size={60} color={colors.primary} fontWeight="bold">
                        ***
                    </Typo>
                </View>
                <View>
                    <Typo size={33} color={colors.white} fontWeight="bold">
                        Talk to anyone,
                    </Typo>

                    <Typo size={33} color={colors.white} fontWeight="bold">
                        anonymously.
                    </Typo>
                </View>

                <Button
                    style={{ backgroundColor: colors.white }}
                    onPress={pushToRegister}
                >
                    <Typo size={18} color={colors.black} fontWeight="bold">
                        Initialize
                    </Typo>
                </Button>
            </View>
        </ScreenWrapper>
    );
};

export default Welcome;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "space-around",
        paddingHorizontal: spacingX._20,
        paddingVertical: spacingY._10,
    },
    background: {
        flex: 1,
        backgroundColor: colors.neutral900,
    },
    // Removed image style
});
