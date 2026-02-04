import "dotenv/config";
import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";

// read the token from Authorization header
const authMiddleware = async (req, res, next) => {
  let token;
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer")) {
    token = authHeader.split(" ")[1];
    console.log("Token from header:", token); // need to remove this log later
  } else if (req.cookies && req.cookies?.jwt) {
    token = req.cookies.jwt;
  }
  console.log("Token:", token); // need to remove this log later
  if (!token) {
    return res.status(401).json({ error: "Not authorized, no token" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // it gives the payload (which is userid under id key) we set in generateToken.js
    console.log("Decoded token:", decoded); // need to remove this log later
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user) {
      return res.status(401).json({ error: "Not authorized, user not found" });
    }
    req.user = user;
  } catch (error) {
    console.log("Token verification error:", error); // need to remove this log later
    return res.status(401).json({ error: "Not authorized, token failed" , details: error.message });
  }

  next();
};

export default authMiddleware;
