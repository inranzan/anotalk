import { Server as io, Socket as socket } from "socket.io";
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";

export function registerChatEvents(io, socket) {

    socket.on("getConversations", async (data) => {
        console.log("getConversations events: ", data);
        try {
            const userId = socket.data.userId;
            if (!userId) {
                socket.emit("getConversations", {
                    success: false,
                    message: "Unauthorized",
                });
                return;
            }
            const conversations = await Conversation.find({
                participants: { $in: [userId] },
            })
                .sort({ updatedAt: -1 })
                .populate({
                    path: "lastMessage",
                    select: "content senderId attachment createdAt",
                })
                .populate({
                    path: "participants",
                    select: "username avatar",
                })
                .lean();

            socket.emit("getConversations", {
                success: true,
                data: conversations,
            });
        } catch (error) {
            console.log("getConversations error: ", error);
            socket.emit("getConversations", {
                success: false,
                message: "Failed to fetch conversations.",
            });
        }
    });

    socket.on("newConversation", async (data) => {
        console.log("newConversation events: ", data);
        try {
            if (data.type == "direct") {
                // check if already exists
                const existingConversation = await Conversation.findOne({
                    type: "direct",
                    participants: { $all: data.participants, $size: 2 },
                })
                    .populate({
                        path: "participants",
                        select: "username avatar",
                    })
                    .lean();

                if (existingConversation) {
                    socket.emit("newConversation", {
                        success: true,
                        data: {
                            ...existingConversation,
                            isNew: false,
                        },
                    });

                    return;
                }
            }

            // create conversation
            const conversation = await Conversation.create({
                type: data.type,
                username: data.username || "",
                participants: data.participants,
                avatar: data.avatar || "",
                createdBy: socket.data.userId,
            });

            //  get all connected sockets
            const connectedSockets = Array.from(io.sockets.sockets.values()).filter(
                (s) => data.participants.includes(s.data.userId),
            );

            // join this conversation by all online participants
            connectedSockets.forEach((participantSocket) => {
                participantSocket.join(conversation._id.toString());
            });

            // send back to all participants
            const populatedConversation = await Conversation.findById(conversation._id)
                .populate({
                    path: "participants",
                    select: "username avatar",
                })
                .lean();

            if (!populatedConversation) {
                throw new Error("Failed to populate conversation.");
            }

            io.to(conversation._id.toString()).emit("newConversation", {
                success: true,
                data: {
                    ...populatedConversation,
                    isNew: true,
                },
            });
        } catch (error) {
            console.log("newConversation error: ", error);
            socket.emit("newConversation", {
                success: false,
                message: "Failed to fetch conversation.",
            });
        }
    });

    socket.on("newMessage", async (data) => {
        console.log("newMessage events: ", data);
        console.log("conversationId: ", data.conversationId);
        try {
            const conversation = await Conversation.findById(data.conversationId);
            if (!conversation) {
                throw new Error("Conversation not found.");
            }

            const message = await Message.create({
                conversationId: data.conversationId,
                senderId: socket.data.userId,
                content: data.content,
                attachment: data.attachment || null,
                createdAt: new Date().toISOString(),
            });

            conversation.lastMessage = message;
            await conversation.save();

            io.to(conversation._id.toString()).emit("newMessage", {
                success: true,
                data: message,
            });
        } catch (error) {
            console.log("newMessage error: ", error);
            socket.emit("newMessage", {
                success: false,
                message: "Failed to send message.",
            });
        }
    });

    socket.on("getMessages", async (data) => {
        console.log("getMessages events: ", data);
        try {
            const conversation = await Conversation.findById(data.conversationId);

            if (!conversation) {
                throw new Error("Conversation not found.");
            }

            const messages = await Message.find({
                conversationId: data.conversationId,
            })
                .sort({ createdAt: -1 })
                .lean();

            socket.emit("getMessages", {
                success: true,
                data: messages,
            });
        } catch (error) {
            console.log("getMessages error: ", error);
            socket.emit("getMessages", {
                success: false,
                message: "Failed to fetch messages.",
            });
        }
    });
}
