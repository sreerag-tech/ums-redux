import { Request, Response } from "express";
import User from "../models/UserModel";
import bcrypt from "bcryptjs";

// GET USERS + SEARCH
export const getUsers = async (req: Request, res: Response) => {
  try {
    const search = req.query.search as string;

    const keyword = search
      ? {
          name: { $regex: search, $options: "i" }
        }
      : {};

    const users = await User.find(keyword).select("-password");
    res.json(users);
  } catch {
    res.status(500).json({ message: "Error fetching users" });
  }
};

// CREATE USER
export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, isAdmin } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      isAdmin
    });

    res.status(201).json(user);
  } catch {
    res.status(500).json({ message: "Error creating user" });
  }
};

// DELETE USER
export const deleteUser = async (req: Request, res: Response) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    // console.log
    res.json({ message: "User deleted" });
  } catch {
    res.status(500).json({ message: "Error deleting user" });
  }
};

// UPDATE USER
export const updateUser = async (req: Request, res: Response) => {
  try {
    const { name, email, isAdmin } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.name = name || user.name;
    user.email = email || user.email;
    user.isAdmin = isAdmin ?? user.isAdmin;

    await user.save();

    res.json(user);
  } catch {
    res.status(500).json({ message: "Error updating user" });
  }
};