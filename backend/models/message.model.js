import { Schema, model } from "mongoose";

const messageSchema = new Schema(
    {
        conversationId: {
            type: Schema.Types.ObjectId,
            ref: "Conversation",
            required: true,
        },
        senderId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        content: {
            type: String,
        },

        attachment: {
            type: String,
        },
    },
    {
        timestamps: true,
    },
);

const Message = model("Message", messageSchema);

export default Message;
