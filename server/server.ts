import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db";
import path from "path";

import userRoutes from './routes/userRoutes';
import authRoutes from "./routes/authRoutes";
import adminRoutes from "./routes/adminRoutes";

dotenv.config();
connectDB();

const PORT = 3002;
const app = express();

app.use("/uploads", express.static(path.join(__dirname, "./uploads")));
app.use(cors());
app.use(express.json());

// routes
// app.get("/",(req,res)=>{
//     res.send("This is test");
// });
app.use("/api/user",userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});