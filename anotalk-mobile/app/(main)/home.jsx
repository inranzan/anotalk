import Button from "@/components/Button";
import ConversationItem from "@/components/ConversationItem";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { useAuth } from "@/context/authContext";
import { createNewConversation, getConversations } from "@/socket/socketEvents";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { Plus, Settings } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import newConversation from "./newConversation";

const Home = () => {
    const { user, logout } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [selectedTab, setSelectedTab] = useState(0);

    const [conversations, setConversations] = useState([]);

    // socket handler
    useEffect(() => {
        getConversations(processGetConversations);
        getConversations({});
        createNewConversation(newConversationHandler, true)

        return () => {
            getConversations(processGetConversations, true);
            createNewConversation(newConversationHandler, true)
        };
    }, []);

    const processGetConversations = (res) => {
        console.log("get conversations: ", res);

        if (res.success) {
            setConversations(res.data);
        }
    };

    const newConversationHandler = (res) => {
        if (res.success && res.data?.isNew) {
            setConversations((prev) => [...prev, res.data])
        }
    }

    const directConversations = conversations
        .filter((item) => item.type == "direct")
        .sort((a, b) => {
            const aDate = a?.lastMessage?.createdAt || a?.createdAt;
            const bDate = b?.lastMessage?.createdAt || b?.createdAt;

            return new Date(bDate).getTime() - new Date(aDate).getTime();
        });

    const groupConversations = conversations
        .filter((item) => item.type == "group")
        .sort((a, b) => {
            const aDate = a?.lastMessage?.createdAt || a?.createdAt;
            const bDate = b?.lastMessage?.createdAt || b?.createdAt;

            return new Date(bDate).getTime() - new Date(aDate).getTime();
        });

    const handleLogout = async () => {
        await logout();
    };

    return (
        <ScreenWrapper showPattern={true}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <View style={{ flex: 1 }}>
                        <Typo
                            color={colors.text}
                            size={19}
                            textProps={{ numberOfLines: 1 }}
                            fontWeight={"400"}
                        >
                            {" "}
                            Welcome back,{" "}
                            <Typo
                                fontWeight={"900"}
                                color={colors.primary}
                                size={20}
                            >
                                {user?.username}
                            </Typo>
                        </Typo>
                    </View>

                    <TouchableOpacity
                        style={styles.setting}
                        onPress={() => router.push("/(main)/profileModal")}
                    >
                        <Settings
                            size={verticalScale(22)}
                            color={colors.text}
                        />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                            paddingVertical: spacingY._20,
                        }}
                    >
                        <View style={styles.navBar}>
                            <View style={styles.tabs}>
                                <TouchableOpacity
                                    onPress={() => setSelectedTab(0)}
                                    style={[
                                        styles.tabStyle,
                                        selectedTab == 0 &&
                                        styles.activeTabStyle,
                                    ]}
                                >
                                    <Typo>Direct Messages</Typo>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={() => setSelectedTab(1)}
                                    style={[
                                        styles.tabStyle,
                                        selectedTab == 1 &&
                                        styles.activeTabStyle,
                                    ]}
                                >
                                    <Typo>Groups</Typo>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={styles.conversationList}>
                            {selectedTab == 0 &&
                                directConversations.map((item, index) => {
                                    return (
                                        <ConversationItem
                                            item={item}
                                            key={item._id}
                                            showDivider={
                                                directConversations.length !=
                                                index + 1
                                            }
                                        />
                                    );
                                })}

                            {selectedTab == 1 &&
                                groupConversations.map((item, index) => {
                                    return (
                                        <ConversationItem
                                            item={item}
                                            key={index}
                                            showDivider={
                                                directConversations.length !=
                                                index + 1
                                            }
                                        />
                                    );
                                })}
                        </View>

                        {!loading &&
                            selectedTab == 0 &&
                            directConversations.length == 0 && (
                                <Typo style={{ textAlign: "center" }}>
                                    You don't have any direct messages!
                                </Typo>
                            )}

                        {!loading &&
                            selectedTab == 1 &&
                            groupConversations.length == 0 && (
                                <Typo style={{ textAlign: "center" }}>
                                    You don't have any group messages!
                                </Typo>
                            )}
                    </ScrollView>
                </View>
            </View>
            <Button
                style={styles.newConversation}
                onPress={() => {
                    router.push({
                        pathname: "/(main)/newConversation",
                        params: { isGroup: selectedTab },
                    });
                }}
            >
                <Plus size={verticalScale(22)} />
            </Button>
        </ScreenWrapper>
    );
};

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: "row",
        paddingHorizontal: spacingX._20,
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: spacingY._25,
        paddingTop: spacingY._25,
    },

    setting: {
        padding: verticalScale(10),
        backgroundColor: "#222",
        borderRadius: radius.full,
    },

    content: {
        flex: 1,
        paddingHorizontal: spacingX._20,
        backgroundColor: "#111",
        borderTopLeftRadius: radius._50,
        borderTopRightRadius: radius._50,
        borderCurve: "continuous",
        overflow: "hidden",
    },

    navBar: {
        flexDirection: "row",
        gap: spacingX._15,
        alignItems: "center",
        paddingHorizontal: spacingX._10,
    },

    tabs: {
        flex: 1,
        flexDirection: "row",
        gap: spacingX._10,
        alignItems: "center",
        justifyContent: "center",
    },

    tabStyle: {
        paddingVertical: spacingY._10,
        paddingHorizontal: spacingX._20,
        borderRadius: radius.full,
        backgroundColor: "#222",
    },

    activeTabStyle: {
        backgroundColor: colors.primary,
    },

    conversationList: {
        paddingVertical: spacingY._20,
    },

    newConversation: {
        position: "absolute",
        bottom: spacingX._10,
        right: spacingX._10,
        padding: verticalScale(16),
    },
});
