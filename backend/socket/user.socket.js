import { Server as io, Socket as socket } from "socket.io";
import User from "../models/user.model.js";

export function registerUserEvents(io, socket) {
    socket.on("testSocket", (data) => {
        socket.emit("testSocket", { message: "its working!!" });
    });

    socket.on("getContacts", async () => {
        try {
            const currentUserId = socket.data.userId;

            if (!currentUserId) {
                socket.emit("getContacts", {
                    success: false,
                    message: "Unauthorized",
                });
            }
            // find users
            const users = await User.find(
                { _id: { $ne: currentUserId } },
                { password: 0 }, // exclude password
            ).lean(); // fetch js objects

            const contacts = users.map((user) => ({
                id: user._id.toString(),
                username: user.username,
                avatar: user.avatar || "",
            }));

            socket.emit("getContacts", {
                success: true,
                data: contacts,
            });
        } catch (error) {
            console.log("getContacts error: ", error);
            socket.emit("getContacts", {
                success: false,
                message: "Failed to fetch contacts.",
            });
        }
    });
}
