import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: "Access denied. No token provided." });
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN);
    req.user = decoded.userInfo;

    next();
  } catch (err) {
    res.status(403).json({ msg: "Invalid or expired token." });
  }
};

