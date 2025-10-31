import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import { generateToken } from "../utils/generateJWT";

export const register = async (req: Request, res: Response) => {
  try {
    let { name, email, password } = req.body;
    const userRepo = AppDataSource.getRepository(User);

    const existing = await userRepo.findOneBy({ email });
    if (existing) return res.status(400).json({ message: "User already exists" });

    if (!name) {
      name = email.split('@')[0];
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = userRepo.create({ name, email, password: hashed });
    await userRepo.save(user);

    const token = generateToken(user.id);
    res.status(201).json({ token, message: "User Registered Successfully" });
  } catch (error) {
    console.log({ error })
    res.status(500).json({ message: "Error registering user", error: { error } });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const userRepo = AppDataSource.getRepository(User);

  const user = await userRepo.findOneBy({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });

  const token = generateToken(user.id);
  res.json({ token, user });
};
