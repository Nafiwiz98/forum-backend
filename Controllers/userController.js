import User from "../Models/user.js";
import bcrypt from "bcryptjs";
import { hashpassword } from "../Utilities/bcrypt.js";
import { StatusCodes } from "http-status-codes";
import { generateToken } from "../Utilities/generateToken.js";

export const createUser = async (req, res) => {
  const { username, firstname, lastname, email, password } = req.body;
  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "Email already registered" });
  }
  // Check if username already exists
  const existingUsername = await User.findOne({ username });
  if (existingUsername) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "Username already taken" });
  }

  try {
    const hashedPwd = await hashpassword(password);
    const newUser = new User({
      username,
      firstname,
      lastname,
      email,
      password: hashedPwd,
    });
    const savedUser = await newUser.save();
    res
      .status(StatusCodes.CREATED)
      .json({ msg: "You have registered successfully", user: savedUser });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ msg: "User by this email does not exist." });
    }
    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (isMatch === false) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ msg: "Incorrect password please try again." });
    }
    const userInfo = {
      username: existingUser.username,
      id: existingUser._id,
    };
    const token = generateToken(userInfo);
    res.status(StatusCodes.OK).json({ msg: "login successful", token });
  } catch (err) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: err.message });
  }
};

export const dashboard = (req, res) => {
  const username = req.user.username;
  res.status(200).json({ msg: `Here is your dash board ${username}` , user: req.user});
};
