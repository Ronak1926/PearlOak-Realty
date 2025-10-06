import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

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
            res.status(201).json({
                message: "User created successfully",
                user,
            });
        } catch (error) {
            next(error);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
};
