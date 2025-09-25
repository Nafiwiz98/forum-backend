import express from "express";
import {
  askQuestion,
  getAllQuestions,
  getSingleQuestion,
} from "../Controllers/questionController.js";
import { verifyToken } from "../Middlewares/verifyToken.js";
import { validateQuestion } from "../Validators/ValidateQuestion.js";

const questionRouter = express.Router();

questionRouter.get("/all-questions", verifyToken, getAllQuestions);
questionRouter.post("/ask-question", verifyToken, validateQuestion, askQuestion);
questionRouter.get("/:id", verifyToken, getSingleQuestion);


export default questionRouter;
