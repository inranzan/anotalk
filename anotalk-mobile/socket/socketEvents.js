import { getSocket } from "./socket";

export const getContacts = (payload, off = false) => {
    const socket = getSocket();

    if (!socket) {
        console.log("Socket is not connected.");
        return;
    }

    if (off) {
        // turn off event listening
        socket.off("getContacts", payload); // payload is callback
    } else if (typeof payload == "function") {
        socket.off("getContacts", payload);
        socket.on("getContacts", payload); // payload as callback
    } else {
        socket.emit("getContacts", payload); // sending paylaod as data
    }
};

export const createNewConversation = (payload, off = false) => {
    const socket = getSocket();

    if (!socket) {
        console.log("Socket is not connected.");
        return;
    }

    if (off) {
        // turn off event listening
        socket.off("newConversation", payload); // payload is callback
    } else if (typeof payload == "function") {
        socket.off("newConversation", payload);
        socket.on("newConversation", payload); // payload as callback
    } else {
        socket.emit("newConversation", payload); // sending paylaod as data
    }
};

export const getConversations = (payload, off = false) => {
    const socket = getSocket();

    if (!socket) {
        console.log("Socket is not connected.");
        return;
    }

    if (off) {
        // turn off event listening
        socket.off("getConversations", payload); // payload is callback
    } else if (typeof payload == "function") {
        socket.off("getConversations", payload);
        socket.on("getConversations", payload); // payload as callback
    } else {
        socket.emit("getConversations", payload); // sending paylaod as data
    }
};

export const newMessage = (payload, off = false) => {
    const socket = getSocket();

    if (!socket) {
        console.log("Socket is not connected.");
        return;
    }

    if (off) {
        // turn off event listening
        socket.off("newMessage", payload); // payload is callback
    } else if (typeof payload == "function") {
        socket.off("newMessage", payload);
        socket.on("newMessage", payload); // payload as callback
    } else {
        socket.emit("newMessage", payload); // sending paylaod as data
    }
};

export const getMessages = (payload, off = false) => {
    const socket = getSocket();

    if (!socket) {
        console.log("Socket is not connected.");
        return;
    }

    if (off) {
        // turn off event listening
        socket.off("getMessages", payload); // payload is callback
    } else if (typeof payload == "function") {
        socket.off("getMessages", payload);
        socket.on("getMessages", payload); // payload as callback
    } else {
        socket.emit("getMessages", payload); // sending paylaod as data
    }
};
