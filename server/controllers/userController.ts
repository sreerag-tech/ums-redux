import { Response } from 'express';
import User from "../models/UserModel";
import { AuthRequest } from '../middleware/authMiddleware';

export const uploadProfileImage = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file upload" });
        }

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.profileImage = req.file.filename;
        await user.save();

        res.json({
            message: "Image uploaded",
            image: req.file.filename
        });

    } catch {
        res.status(500).json({ message: 'Upload failed' });
    }
};

export const getProfile = async (req: AuthRequest, res: Response) => {
    try {
        const user = await User.findById(req.user._id).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    } catch {
        res.status(500).json({ message: "Failed to fetch profile" });
    }
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;

        const updated = await user.save();
        res.json(updated);
    } catch {
        res.status(500).json({ message: "Failed to update profile" });
    }
};