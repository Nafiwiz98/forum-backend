import express from "express";
import {
  createUser,
  dashboard,
  loginUser,
} from "../Controllers/userController.js";
import { validateUser } from "../Validators/ValidateUser.js";
import { validateLogin } from "../Validators/ValidateLogin.js";
import { verifyToken } from "../Middlewares/verifyToken.js";

const userRouter = express.Router();

userRouter.post("/register", validateUser, createUser);
userRouter.post("/login", validateLogin, loginUser);
userRouter.get("/dashboard", verifyToken, dashboard);

export default userRouter;
