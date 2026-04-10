import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware";
import {
  getUsers,
  deleteUser,
  updateUser,
  createUser
} from "../controllers/adminController";

const router = express.Router();

router.get("/users", protect, adminOnly, getUsers);

router.post("/users", protect, adminOnly, createUser);

router.delete("/users/:id", protect, adminOnly, deleteUser);

router.put("/users/:id", protect, adminOnly, updateUser);

export default router;