import { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import bcrypt from "bcrypt";

// 🔹 Get profile of logged-in user (secure)
export const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOneBy({ id: userId });

    if (!user) return res.status(404).json({ message: "User not found" });

    const { password, ...rest } = user;
    res.json(rest);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching profile" });
  }
};

// 🔹 Get public user info by ID (no auth needed)
export const getUserById = async (req: Request, res: Response) => {
  try {
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOneBy({ id: parseInt(req.params.id) });

    if (!user) return res.status(404).json({ message: "User not found" });

    const { password, ...rest } = user;
    res.json(rest);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching user" });
  }
};

// 🔹 Delete logged-in user (secure)
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOneBy({ id: userId });

    if (!user) return res.status(404).json({ message: "User not found" });

    await userRepo.remove(user);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting user" });
  }
};

// 🔹 Optional: Get all users (for admin/debug only)
export const getAllUsers = async (_req: Request, res: Response) => {
  try {
    const userRepo = AppDataSource.getRepository(User);
    const users = await userRepo.find({
      select: ["id", "email", "createdAt"],
      order: { createdAt: "DESC" },
    });
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching users" });
  }
};

// 🔹 Optional: Update user password or email
export const updateUser = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { name, email, password } = req.body;

    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOneBy({ id: userId });

    if (!user) return res.status(404).json({ message: "User not found" });

    if (email) user.email = email;
    if (name) user.name = name;
    if (password) user.password = await bcrypt.hash(password, 10);

    await userRepo.save(user);
    const { password: _, ...data } = user; //escaping the password

    res.json({ message: "User updated successfully", data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating user" });
  }
};
