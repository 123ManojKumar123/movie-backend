import jwt from "jsonwebtoken";

export const generateToken = (userId, res) => {
  const payload = { id: userId };
  const token = jwt.sign(payload, process.env.JWT_SECRET || "your_jwt_secret", {
    expiresIn: process.env.JWT_EXPIRES || "7d",
  });
  res.cookie("jwt", token, {
    httpOnly: true, // Prevents client-side JavaScript from accessing the cookie
    secure: process.env.NODE_ENV === "production", // Ensures the cookie is only sent over HTTPS in production
    sameSite: "Strict", // Helps prevent CSRF attacks
    maxAge:
      (process.env.JWT_EXPIRES ? parseInt(process.env.JWT_EXPIRES) : 7) *
      24 *
      60 *
      60 *
      1000, // Convert days to milliseconds
  });
  return token;
};
