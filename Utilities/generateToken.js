import jwt from "jsonwebtoken";

export const generateToken = (userInfo) => {
  const token = jwt.sign({userInfo}, process.env.ACCESS_TOKEN, { expiresIn: "3d" });
  return token;
};
