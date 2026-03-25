import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import React, { useState } from "react";
import ScreenWrapper from "@/components/ScreenWrapper";
import Header from "@/components/Header";
import { colors, spacingX, spacingY } from "@/constants/theme";
import Avatar from "@/components/Avatar";
import { LogOut, Pencil } from "lucide-react-native";
import Typo from "@/components/Typo";
import Input from "@/components/Input";
import { useAuth } from "@/context/authContext";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";

const ProfileModal = () => {
    const { user, logout } = useAuth();
    const router = useRouter();

    const [userData, setUserData] = useState({
        username: user?.username,
    });

    const handleLogout = async () => {
        router.back();
        await logout();
    };

    const showLogoutAlert = () => {
        Alert.alert("Confirm", "Are you sure you want to logout?", [
            {
                text: "Cancel",
                onPress: () => console.log("logout canceled."),
                style: "cancel",
            },
            {
                text: "Logout",
                onPress: () => handleLogout(),
                style: "destructive",
            },
        ]);
    };

    // Avatar upload removed

    return (
        <ScreenWrapper isModal={true} style={styles.container}>
            <View style={styles.header}>
                <Header title={"Settings"} />
            </View>

            {/* form */}
            <ScrollView>
                <View style={styles.avatar}>
                    <Avatar url={null} size={170} />
                </View>

                <View style={styles.userDetails}>
                    <Typo color={colors.text}>username</Typo>
                    <Typo
                        color={colors.text}
                        size={verticalScale(28)}
                        fontWeight="800"
                    >
                        {userData?.username}
                    </Typo>
                </View>

                <TouchableOpacity
                    style={styles.logout}
                    onPress={showLogoutAlert}
                >
                    <LogOut size={verticalScale(32)} color={colors.white} />
                </TouchableOpacity>
            </ScrollView>
        </ScreenWrapper>
    );
};

export default ProfileModal;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingVertical: spacingY._60,
        paddingBottom: spacingY._15,
        gap: spacingY._5,
    },

    header: {
        // paddingBottom: spacingY._15,
    },

    // editIcon removed

    userDetails: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingTop: spacingY._15,
        paddingBottom: spacingY._15,
    },

    logout: {
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        width: verticalScale(60),
        height: verticalScale(60),
        borderRadius: 100,
        backgroundColor: colors.rose,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        padding: spacingY._7,
    },
});
