import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
const generateToken = (user) => {
    const payload = {
        user: {
            id: user._id,
            username: user.username,
            avatar: user.avatar,
            created: user.created,
        },
    };

    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: "7d",
    });
};

export default generateToken;
