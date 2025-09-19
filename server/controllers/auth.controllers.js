import genToken from "../config/token.js";
import User from "../models/user.model.js";
import bcrypt from 'bcryptjs';

export const signUp = async (req, res) => {
    const { name, userName, email, password } = req.body;

    try {
        // Validate User Data:
        if (!name || !userName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        // Validate Email:
        const existingUserEmail = await User.findOne({ email });
        if (existingUserEmail) {
            return res.status(400).json({ message: "Email already exists" });
        }
        // Validate Username:
        const existingUserName = await User.findOne({ userName });
        if (existingUserName) {
            return res.status(400).json({ message: "Username already exists" });
        }
        // Password Length:
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }
        // Hash password:
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        // Create User:
        const newUser = await User.create({ name, userName, email, password: hashedPassword });
        // token:
        const token = await genToken(newUser._id);

        res.cookie('jwttoken', token, {
            httpOnly : true,
            sameSite : true, // csrf attacks
            maxAge : 30 * 24 * 60 * 60 * 1000 // 30 days
        });
    
        return res.status(201).json({ message: "User created successfully" });
    } catch (err) {
        console.error("SignUp Error:", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

export const signIn = async (req, res) => {
    const { userName, password } = req.body;

    try {
        if (!userName || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const user = await User.findOne({ userName });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(400).json({ message: "Incorrect password" });
        }
        const token = await genToken(user._id);

        res.cookie('jwttoken', token, {
            httpOnly : true,
            sameSite : true, // csrf attacks
            maxAge : 30 * 24 * 60 * 60 * 1000 // 30 days
        });

        return res.status(200).json({ message: "User logged in successfully" });
    } catch (err) {
        console.error("SignIn Error:", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};