import { Schema, model } from "mongoose";

const userSchema = new Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            minLength: 3,
            maxLength: 30,
        },
        password: {
            type: String,
            required: true,
            minLength: 3,
        },
        avatar: {
            type: String,
            default: "",
        },
        created: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true },
);

const User = model("User", userSchema);

export default User;
