import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const signup = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        console.log(username, email, password);

        const salt = bcrypt.genSaltSync(10); // <- synchronous
        console.log(`salt: ${salt}`);

        const hashedPassword = bcrypt.hashSync(password, salt);
        const newUser = new User({ username, email, password: hashedPassword });
        try {
            await newUser.save();
            const user = await User.findById(newUser._id).select("-password");

            // Sign JWT and set cookie
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
            const isProd = process.env.NODE_ENV === "production";
            res.cookie("token", token, {
                httpOnly: true,
                secure: isProd,
                sameSite: isProd ? "none" : "lax",
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            });

            res.status(201).json({
                message: "User created successfully",
                user,
            });
        } catch (error) {
            // Handle duplicate key error from Mongo/Mongoose
            // error.code === 11000 for duplicate value and error.keyPattern / error.keyValue indicate the fields
            /* 
            {
                "code": 11000,
                "keyPattern": { "email": 1 },
                "keyValue": { "email": "existing@example.com" },
                "message": "E11000 duplicate key error collection: mydb.users index: email_1 dup key: { email: \"existing@example.com\" }"
            } 
            */
            if (error && (error.code === 11000 || error.code === '11000')) {
                const fieldErrors = {};
                const keys = Object.keys(error.keyPattern || error.keyValue || {});
                for (const key of keys) {
                    if (!fieldErrors[key]) fieldErrors[key] = [];
                    if (key === 'username') fieldErrors.username.push('Username is already taken');
                    else if (key === 'email') fieldErrors.email.push('Email is already registered');
                    else fieldErrors[key].push(`${key} is already in use`);
                }
                return res.status(409).json({
                    success: false,
                    fieldErrors,
                });
            }
            // Fallback for other errors
            return res.status(500).json({
                success: false,
                message: 'Failed to create user',
            });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
};

export const signIn = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                fieldErrors: { email: ["Email not registered"] },
            });
        }

        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                fieldErrors: { password: ["Invalid password"] },
            });
        }

        const safeUser = await User.findById(user._id).select("-password");

        // Sign JWT and set cookie
        const token = jwt.sign({ id: safeUser._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
        const isProd = process.env.NODE_ENV === "production";
        res.cookie("token", token, {
            httpOnly: true,
            secure: isProd,
            sameSite: isProd ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });


        res.status(200).json({
            message: "Login successful",
            user: safeUser,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Something went wrong",
            error: error.message,
        });
    }
};

// Google OAuth sign-in/up

export const google = async (req, res) => {
    try {
        const { name, email, photo } = req.body || {};
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required",
            });
        }

        // Check if user already exists
        let user = await User.findOne({ email });

        console.log({ user })


        if (!user) {
            // ✅ Generate username safely
            const base =
                (name || email.split("@")[0] || "user")
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-+|-+$/g, "")
                    .slice(0, 16) +
                Math.random().toString(36).slice(-4);

            let candidate = base || `user-${Math.random().toString(36).slice(-4)}`;
            let attempts = 0;

            // ✅ Ensure unique username
            while (attempts < 5) {
                const exists = await User.findOne({ username: candidate });
                if (!exists) break;
                candidate = `${base}-${Math.floor(Math.random() * 10000)}`.slice(0, 30);
                attempts++;
            }

            // ✅ Generate random password (for schema)
            const randomPassword =
                Math.random().toString(36).slice(-12) +
                Math.random().toString(36).slice(-12);
            const salt = bcrypt.genSaltSync(10);
            const hashedPassword = bcrypt.hashSync(randomPassword, salt);

            // ✅ Create new user
            const newUser = new User({
                username: candidate,
                email,
                password: hashedPassword,
                avatar: photo || "",
            });

            user = await newUser.save();
        } else if (!user.avatar && photo) {
            user.avatar = photo;
            await user.save();
        }



        // ✅ JWT and response
        const safeUser = await User.findById(user._id).select("-password");
        const token = jwt.sign({ id: safeUser._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });

        const isProd = process.env.NODE_ENV === "production";
        res.cookie("token", token, {
            httpOnly: true,
            secure: isProd,
            sameSite: isProd ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            success: true,
            message: "Google authentication successful",
            user: safeUser,
        });
    } catch (error) {
        console.error("Google auth error:", error);
        return res.status(500).json({
            success: false,
            message: "Google authentication failed",
            error: error,
        });
    }
};