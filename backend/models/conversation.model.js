import { Schema, model } from "mongoose";

const conversationSchema = new Schema({
    type: {
        type: String,
        enum: ["direct", "group"],
        required: true,
    },
    username: {
        type: String,
        required: true,
    },
    participants: [
        {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    ],
    lastMessage: {
        type: Schema.Types.ObjectId,
        ref: "Message",
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    avatar: {
        type: String,
        default: "",
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

// conversationSchema.pre("save", function (next) {
//     this.updatedAt = new Date();
//     next();
// });

const Conversation = model("Conversation", conversationSchema);

export default Conversation;
