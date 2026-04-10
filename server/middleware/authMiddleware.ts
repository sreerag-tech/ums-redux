import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../models/UserModel";

export interface AuthRequest extends Request {
  user?: any;
  file?: any;
}

// PROTECT ROUTE
export const protect = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];

    try {
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "User deleted or no longer exists" });
      }

      next();
      } catch (error) {
        return res.status(401).json({ message: "Invalid token" });
      }
  } else {
    return res.status(401).json({ message: "No token" });
  }
};

// ADMIN ONLY
export const adminOnly = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    return res.status(403).json({ message: "Admin only" });
  }
};