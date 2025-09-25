import express from "express";
import { verifyToken } from "../Middlewares/verifyToken.js";
import { validateAnswer } from "../Validators/ValidateAnswer.js";
import { getAnswersByQuestionId, postAnswer } from "../Controllers/answerController.js";

const answerRouter = express.Router();

answerRouter.post("/post-answer/:questionId", verifyToken, validateAnswer, postAnswer);
answerRouter.get("/", verifyToken, getAnswersByQuestionId);


export default answerRouter