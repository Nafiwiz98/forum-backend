import { StatusCodes } from "http-status-codes";
import Answer from "../Models/answer.js";
import Question from "../Models/question.js";

export const getAnswersByQuestionId = async (req, res) => {
  try {
    const { questionId } = req.query;

    if (!questionId) {
      return res.status(400).json({ msg: "Missing questionId in query" });
    }

    const answers = await Answer.find({ question: questionId })
      .populate("answeredBy", "username") // adjust fields as needed
      .sort({ createdAt: -1 }); // newest first

    res.status(200).json(answers);
  } catch (error) {
    console.error("Error fetching answers:", error);
    res.status(500).json({ msg: "Server error while fetching answers" });
  }
};
export const postAnswer = async (req, res) => {
  const { answerText } = req.body;
  const { questionId } = req.params;
  try {
    const answeredBy = req.user.id;
    const newAnswer = new Answer({
      answerText,
      answeredBy,
      question: questionId,
    });
    await newAnswer.save();

    res.status(StatusCodes.CREATED).json({
      msg: "Answer successfully posted",
      answer: newAnswer,
    });
  } catch (err) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: err.message });
  }
};
