import express from "express";
import { protect } from "../middleware/authMiddleware";
import { uploadProfileImage, getProfile, updateProfile } from "../controllers/userController";
import { upload } from "../middleware/upload";

const router = express.Router();

router.post("/upload", protect, upload.single("image"), uploadProfileImage);
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

export default router;