import BackButton from "@/components/BackButton";
import Button from "@/components/Button";
import Input from "@/components/Input";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { useAuth } from "@/context/authContext";
import { useRouter } from "expo-router";
import { Lock, User } from "lucide-react-native";
import React, { useRef, useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";

const Login = () => {
    const { login } = useAuth();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async () => {
        console.log(username);
        if (!username || !password) {
            Alert.alert("Sign Up", "Please fill in all fields");
            return;
        }

        try {
            setLoading(true);
            await login({ username, password });
        } catch (error) {
            Alert.alert("Registration Error", error.message);
        } finally {
            setLoading(false);
        }
    };
    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScreenWrapper showPattern={true}>
                <View style={styles.container}>
                    <View style={styles.header}>
                        <BackButton />
                    </View>

                    <View style={styles.content}>
                        <ScrollView
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={styles.form}
                        >
                            <View
                                style={{
                                    gap: spacingY._10,
                                    marginBottom: spacingY._30,
                                }}
                            >
                                <Typo
                                    size={28}
                                    color={colors.text}
                                    fontWeight="bold"
                                >
                                    Login
                                </Typo>

                                <Typo
                                    size={16}
                                    color={"#aaa"}
                                    fontWeight="500"
                                >
                                    Enter credentials securely.
                                </Typo>
                            </View>
                            <View style={{ gap: spacingY._20 }}>
                                {/* Form inputs */}
                                <Input
                                    placeholder={"username"}
                                    icon={<User color={colors.text} />}
                                    onChangeText={(text) => setUsername(text)}
                                />
                                <Input
                                    placeholder={"password"}
                                    icon={<Lock color={colors.text} />}
                                    onChangeText={(text) => setPassword(text)}
                                    secureTextEntry={true}
                                />

                                <Button
                                    loading={loading}
                                    onPress={handleSubmit}
                                >
                                    <Typo
                                        size={18}
                                        color={colors.black}
                                        fontWeight="bold"
                                    >
                                        Login
                                    </Typo>
                                </Button>
                            </View>

                            <View style={styles.loginRedirect}>
                                <Typo
                                    size={14}
                                    color={"#aaa"}
                                    fontWeight="500"
                                >
                                    No profile?{" "}
                                </Typo>
                                <TouchableOpacity
                                    onPress={() =>
                                        router.push("/(auth)/register")
                                    }
                                >
                                    <Typo
                                        size={14}
                                        color={colors.primary}
                                        fontWeight="500"
                                    >
                                        Create one
                                    </Typo>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </View>
                </View>
            </ScreenWrapper>
        </KeyboardAvoidingView>
    );
};

export default Login;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: "row",
        justifyContent: "flex-start",
        paddingBottom: spacingX._25,
        paddingTop: spacingX._10,
        paddingHorizontal: spacingX._20,
    },
    content: {
        flex: 1,
        backgroundColor: "#111",
        borderTopLeftRadius: radius._50,
        borderTopRightRadius: radius._50,
        borderCurve: "continuous",
        paddingTop: spacingX._30,
        paddingHorizontal: spacingX._30,
    },
    loginRedirect: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: spacingY._30,
    },
});
