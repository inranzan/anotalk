import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    FlatList,
    TextInput,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import React, { useState, useRef, useEffect } from "react";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useAuth } from "@/context/authContext";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import BackButton from "@/components/BackButton";
import Avatar from "@/components/Avatar";
import { Image as ImageIcon, Send } from "lucide-react-native";
import { verticalScale } from "@/utils/styling";
import { newMessage, getMessages } from "@/socket/socketEvents";

const Conversation = () => {
    const data = useLocalSearchParams();
    const router = useRouter();
    const { user } = useAuth();
    const flatListRef = useRef(null);
    const isDirect = data?.type === "direct";
    const participants = JSON.parse(data?.participants);
    const otherUser = participants.find((p) => p._id != user.id);

    console.log("user id: ", user.id);
    // console.log("other user id: ", otherUser?.id);

    const [text, setText] = useState("");

    useEffect(() => {
        newMessage(newMessageHandler);
        getMessages(getMessagesHandler);

        getMessages({
            conversationId: data?.id,
        });

        return () => {
            newMessage(newMessageHandler, true);
            getMessages(getMessagesHandler, true);
        };
    }, []);

    const newMessageHandler = (data) => {
        console.log("newMessageHandler: ", data);

        setMessages((prev) => [...prev, data.data]);
    };

    const [messages, setMessages] = useState([]);

    const getMessagesHandler = (data) => {
        console.log("getMessagesHandler: ", data);

        if (data.success) {
            setMessages(data.data);
        }
    };

    useEffect(() => {
        // Scroll to bottom when messages load or change
        setTimeout(() => {
            flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
    }, [messages]);

    const handleSend = () => {
        if (!text.trim()) return;

        const message = {
            _id: Date.now().toString(),
            conversationId: data?.id,
            content: text,
            senderId: user?.id,
            createdAt: new Date().toISOString(),
        };

        newMessage(message); // socket emit
        setText("");
    };

    const renderMessage = ({ item }) => {
        const isMyMessage = item.senderId?._id === user?.id;

        return (
            <View
                style={[
                    styles.messageRow,
                    isMyMessage ? styles.myRow : styles.otherRow,
                ]}
            >
                {!isMyMessage && (
                    <Avatar
                        url={item.senderId?.avatar}
                        size={28}
                    />
                )}

                <View
                    style={[
                        styles.messageContainer,
                        isMyMessage ? styles.myMessage : styles.otherMessage,
                    ]}
                >
                    {!isMyMessage && (
                        <Typo size={12} color={colors.primary}>
                            {item.senderId?.username}
                        </Typo>
                    )}

                    <Typo size={15}>
                        {item.content}
                    </Typo>
                </View>
            </View>
        );
    };

    return (
        <ScreenWrapper isModal={false} showPattern={false} style={{ paddingBottom: 0 }}>
            <View style={styles.container}>
                {/* Custom Header */}
                <View style={styles.header}>
                    <BackButton route={"/(main)/home"} />
                    <View style={styles.headerInfo}>
                        <Avatar
                            url={data?.avatar}
                            size={40}
                            isGroup={data?.type === "group"}
                        />
                        <View style={styles.headerText}>
                            <Typo size={18} fontWeight={"600"} color={colors.text}>
                                {isDirect ? otherUser?.username : data?.username || "User"}
                            </Typo>
                        </View>
                    </View>
                </View>

                {/* Messages List */}
                <FlatList
                    ref={flatListRef}
                    data={messages}
                    keyExtractor={(item) => item?._id.toString()}
                    renderItem={renderMessage}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />

                {/* Input Area */}
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : undefined}
                    keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
                >
                    <View style={styles.inputContainer}>

                        <TextInput
                            style={styles.input}
                            placeholder="Type a message..."
                            placeholderTextColor={colors.neutral400}
                            value={text}
                            onChangeText={setText}
                            multiline
                        />

                        <TouchableOpacity
                            style={styles.sendBtn}
                            onPress={handleSend}
                            disabled={!text.trim()}
                        >
                            <Send
                                strokeWidth={2}
                                color={text.trim() ? colors.primaryDark : colors.neutral400}
                            />
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </ScreenWrapper>
    );
};

export default Conversation;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: spacingX._20,
        paddingVertical: spacingY._15,
        borderBottomWidth: 1,
        borderBottomColor: "#333",
        backgroundColor: "#111",
        gap: spacingX._15,
    },
    headerInfo: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
        gap: spacingX._10,
    },
    headerText: {
        flex: 1,
    },
    listContent: {
        paddingHorizontal: spacingX._15,
        paddingVertical: spacingY._15,
        gap: spacingY._10,
    },
    messageContainer: {
        maxWidth: "80%",
        padding: spacingX._12,
        borderRadius: radius._15,
        marginBottom: spacingY._5,
    },
    myMessage: {
        alignSelf: "flex-end",
        backgroundColor: colors.myBubble || "#dcf8c6",
        borderBottomRightRadius: 0,
    },
    otherMessage: {
        alignSelf: "flex-start",
        backgroundColor: colors.otherBubble || "#222",
        borderBottomLeftRadius: 0,
        borderWidth: 1,
        borderColor: "#333",
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: spacingX._15,
        paddingVertical: spacingY._10,
        backgroundColor: "#111",
        borderTopWidth: 1,
        borderTopColor: "#333",
        gap: spacingX._10,
    },
    input: {
        flex: 1,
        minHeight: verticalScale(40),
        maxHeight: verticalScale(100),
        backgroundColor: "#222",
        borderRadius: radius._20,
        paddingHorizontal: spacingX._15,
        paddingTop: Platform.OS === 'ios' ? spacingY._10 : spacingY._10,
        paddingBottom: Platform.OS === 'ios' ? spacingY._10 : spacingY._10,
        fontSize: 16,
        color: colors.text,
        textAlignVertical: "center",
    },
    attachBtn: {
        padding: spacingX._5,
    },
    sendBtn: {
        padding: spacingX._5,
    },
    messageRow: {
        flexDirection: "row",
        alignItems: "flex-end",
        gap: 6,
    },

    myRow: {
        justifyContent: "flex-end",
    },

    otherRow: {
        justifyContent: "flex-start",
    },
});