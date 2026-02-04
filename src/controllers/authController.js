import { prisma } from "../config/db.js";
import { Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";

const register = async (req, res) => {
  const { name, email, password } = req.body;

  // Check if user exists
  const userExists = await prisma.user.findUnique({ where: { email } });
  if (userExists) {
    return res.status(400).json({ error: "User already exists" });
  }

  // hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create user
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });

  //Generate JWT Token

  const token = generateToken(user.id, res);
  res.status(201).json({
    status: "success",
    data: { id: user.id, name: name, email: email, token },
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  // Check if user exists
  const userExists = await prisma.user.findUnique({ where: { email } });
  if (!userExists) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  // Compare password
  const isPasswordValid = await bcrypt.compare(password, userExists.password);

  if (!isPasswordValid) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = generateToken(userExists.id, res);

  res.status(201).json({
    status: "success",
    data: { id: userExists.id, email: userExists.email, token },
  });
};

const logout = (req, res) => {
  res.clearCookie("jwt", "", {
    expires: new Date(0),
    httpOnly: true,
  });
  res.status(200).json({ message: "User logged out successfully" });
};

export { register, login, logout };
