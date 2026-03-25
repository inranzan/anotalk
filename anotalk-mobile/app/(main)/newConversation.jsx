import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import ScreenWrapper from "@/components/ScreenWrapper";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import Header from "@/components/Header";
import Avatar from "@/components/Avatar";
import Input from "@/components/Input";
import Typo from "@/components/Typo";
import { useAuth } from "@/context/authContext";
import Button from "@/components/Button";
import { verticalScale } from "@/utils/styling";
import { getContacts, createNewConversation } from "@/socket/socketEvents";

const newConversation = () => {
    const { isGroup } = useLocalSearchParams();
    const { user } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    let currentUser = user;
    console.log(isGroup);

    const [groupName, setGroupName] = useState("");
    const [selectedParticipants, setSelectedParticipants] = useState([]);
    const [contacts, setContacts] = useState([]);

    // getcontacts
    useEffect(() => {
        getContacts(processGetContacts);
        createNewConversation(processNewConversation);

        setTimeout(() => {
            getContacts({});
        }, 200);

        return () => {
            getContacts(processGetContacts, true);
            createNewConversation(processNewConversation, true);
        };
    }, []);

    const processGetContacts = (res) => {
        console.log("getcontacts: ", res);

        if (res.success) {
            setContacts(res.data);
        }
    };

    const processNewConversation = (res) => {
        console.log("newconversation: ", res);

        setIsLoading(false);

        if (res.success) {
            router.back();
            router.push({
                pathname: "/(main)/conversation",
                params: {
                    conversationId: res.data.id,
                    username: res.data.username,
                    avatar: res.data.avatar,
                    type: res.data.type,
                    participants: JSON.stringify(res.data.participants),
                },
            });
        } else {
            Alert.alert("Error", res.message);
        }
    };

    const toggleParticipant = (user) => {
        setSelectedParticipants((prev) => {
            if (prev.includes(user.id)) {
                return prev.filter((id) => id !== user.id);
            }
            return [...prev, user.id];
        });
    };

    const createGroup = () => {
        if (
            !groupName.trim() ||
            !currentUser ||
            selectedParticipants.length < 2
        ) {
            Alert.alert("Error", "Please fill all the fields.");
            return;
        }

        setIsLoading(true);

        try {
            let avatar = "";

            createNewConversation({
                type: "group",
                participants: [currentUser.id, ...selectedParticipants],
                username: groupName,
                avatar: avatar,
            });
        } catch (error) {
            console.log(error);
        }
    };

    const onSelectUser = (user) => {
        if (!currentUser) {
            Alert.alert(
                "Authentication",
                "Please login to start conversation.",
            );
            return;
        }

        if (isGroupMode) {
            toggleParticipant(user);
        } else {
            createNewConversation({
                type: "direct",
                participants: [currentUser.id, user.id],
                username: currentUser.username,
                avatar: currentUser.avatar,
            });
        }
    };

    const isGroupMode = isGroup == "1";
    const router = useRouter();
    return (
        <ScreenWrapper bgOpacity={0.7} isModal={true} showPattern={false}>
            <View style={styles.container}>
                <Header title={isGroupMode ? "New Group" : "Select User"} />

                {isGroupMode && (
                    <View style={styles.groupInfoContainer}>
                        <View style={styles.avatarContainer}>
                            <TouchableOpacity>
                                <Avatar url={null} isGroup={true} size={140} />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.groupNameContainer}>
                            <Input
                                placeholder="Group Name"
                                value={groupName}
                                onChangeText={setGroupName}
                            />
                        </View>
                    </View>
                )}

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    style={styles.contactList}
                >
                    {contacts.map((user, index) => {
                        const isSelected = selectedParticipants.includes(
                            user.id,
                        );

                        return (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    styles.contactRow,
                                    isSelected && styles.selectedContact,
                                ]}
                                onPress={() => onSelectUser(user)}
                            >
                                <Avatar url={user.avatar} size={45} />
                                <Typo fontWeight={"500"}>{user?.username}</Typo>
                                {isGroupMode && (
                                    <View style={styles.selectionIndicator}>
                                        <View
                                            style={[
                                                styles.checkbox,
                                                isSelected && styles.checked,
                                            ]}
                                        ></View>
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                {isGroupMode && selectedParticipants.length >= 2 && (
                    <View style={styles.createGroupButton}>
                        <Button
                            onPress={createGroup}
                            loading={isLoading}
                            disabled={!groupName.trim()}
                        >
                            <Typo>Create Group</Typo>
                        </Button>
                    </View>
                )}
            </View>
        </ScreenWrapper>
    );
};

export default newConversation;

const styles = StyleSheet.create({
    container: {
        marginHorizontal: spacingX._15,
        flex: 1,
    },
    groupInfoContainer: {
        alignItems: "center",
    },
    avatarContainer: {
        marginTop: spacingY._10,
    },
    groupNameContainer: {
        width: "100%",
        marginTop: spacingY._10,
    },

    contactList: {
        gap: spacingY._12,
        marginTop: spacingY._10,
        paddingTop: spacingY._10,
        paddingBottom: verticalScale(150),
    },
    contactRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacingX._20,
        paddingVertical: spacingY._5,
    },
    selectionIndicator: {
        marginLeft: "auto",
        marginRight: spacingX._10,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 2,
        borderRadius: 10,
        borderColor: colors.primary,
    },
    checked: {
        backgroundColor: colors.primary,
    },

    selectedContact: {
        backgroundColor: "#222",
        borderRadius: radius._20,
    },

    createGroupButton: {
        flex: 1,
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: spacingX._15,
        borderTopColor: "#333",
        backgroundColor: "#111",
    },
});
