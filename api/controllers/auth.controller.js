import User from "../models/user.model.js";

export const signup = async (req, res) => {
    const { username, email, password } = req.body;
    const newUser = new User({ username, email, password });
    await newUser.save();
    const user = await User.findById(newUser._id).select("-password");

    res.status(201).json({
        message: "User created successfully",
        user,
    });
}