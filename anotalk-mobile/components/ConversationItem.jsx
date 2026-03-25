import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { colors, spacingX, spacingY } from "@/constants/theme";
import Avatar from "./Avatar";
import Typo from "./Typo";
import { useAuth } from "@/context/authContext";
import { useRouter } from "expo-router";

const ConversationItem = ({ item, showDivider }) => {

    const { user } = useAuth();
    const router = useRouter()

    const lastMessage = item.lastMessage;
    const isDirect = item.type == "direct";
    const avatar = item.avatar;
    const otherUser = isDirect ? item.participants.find((p) => p._id != user.id) : null;


    const getMessageContent = () => {
        if (!lastMessage) return "Say Hi!";

        return lastMessage?.attachment ? "Image" : lastMessage.content;
    };


    const openConversation = () => {
        router.push({
            pathname: "/(main)/conversation",
            params: {
                id: item._id,
                username: item.username,
                avatar: user.avatar,
                type: item.type,
                participants: JSON.stringify(item.participants),
            }
        })
    };

    return (
        <View>
            <TouchableOpacity
                style={styles.conversationItem}
                onPress={openConversation}
            >
                <View>
                    <Avatar
                        url={avatar}
                        size={47}
                        isGroup={item.type == "group"}
                    />
                </View>

                <View style={{ flex: 1 }}>
                    <View style={styles.row}>
                        <Typo size={17} fontWeight={"600"}>
                            {isDirect ? otherUser?.username : item?.username}
                        </Typo>
                    </View>

                    <Typo
                        size={15}
                        color={"#aaa"}
                        textProps={{ numberOfLines: 1 }}
                        fontWeight="400"
                    >
                        {getMessageContent()}
                    </Typo>
                </View>
            </TouchableOpacity>

            {showDivider && <View style={styles.divider} />}
        </View>
    );
};

export default ConversationItem;

const styles = StyleSheet.create({
    conversationItem: {
        gap: spacingX._10,
        marginVertical: spacingY._15,
        flexDirection: "row",
        alignItems: "center",
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    divider: {
        height: 1,
        width: "95%",
        alignSelf: "center",
        backgroundColor: "#333",
    },
});
