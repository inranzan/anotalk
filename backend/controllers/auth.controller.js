import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/token.js";
const register = async (req, res) => {
    const { username, password } = req.body;

    try {
        let user = await User.findOne({ username });

        // if username exists
        if (user) {
            res.status(400).json({
                success: false,
                message: "username already taken.",
            });

            return;
        }

        // hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // create new user
        user = new User({
            username,
            password: hashedPassword,
        });

        // save user
        await user.save();

        // generate token
        const token = generateToken(user);

        res.status(200).json({
            success: true,
            message: "user created success.",
            token,
        });
    } catch (error) {
        console.log("Register Error: ", error);
        res.status(500).json({
            success: false,
            message: "SERVER ERROR.",
        });
    }
};

const login = async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });

        // if username exists
        if (!user) {
            res.status(400).json({
                success: false,
                message: "invalid credentials.",
            });
            return;
        }

        // compare
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            res.status(400).json({
                success: false,
                message: "invalid credentials.",
            });
            return;
        }

        // generate token
        const token = generateToken(user);

        res.status(200).json({
            success: true,
            message: "user login success.",
            token,
        });
    } catch (error) {
        console.log("Register Error: ", error);
        res.status(500).json({
            success: false,
            message: "SERVER ERROR.",
        });
    }
};

const authController = {
    register,
    login,
};

export default authController;
