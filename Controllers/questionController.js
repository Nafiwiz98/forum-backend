import { StatusCodes } from "http-status-codes";
import Question from "../Models/question.js";

export const getAllQuestions = async (req, res) => {
  try {
    const allQuestions = await Question.find().populate(
      "askedBy",
      "username email"
    );
    //replaces the askedBy field (which is just a user ID) with the actual user document, but only includes the username and email fields.
    res.status(StatusCodes.OK).json(allQuestions);
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const askQuestion = async (req, res) => {
  const { question, questionDescription } = req.body;

  try {
    const askedBy = req.user.id;
    const askedQuestion = new Question({
      question,
      questionDescription,
      askedBy,
    });
    await askedQuestion.save();
    res.status(StatusCodes.CREATED).json({
      msg: "Question posted successfully",
      AskedQuestion: askedQuestion,
    });
  } catch (err) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: err.message });
  }
};

export const getSingleQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const question = await Question.findOne({ _id: id })
      .populate("askedBy", "username")
      // .populate("answers.answeredBy", "username");

    if (!question) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Question not found" });
    }

    res.status(StatusCodes.OK).json(question);
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

