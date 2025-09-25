import { checkSchema, validationResult } from "express-validator";
import { StatusCodes } from "http-status-codes";

const questionSchema = checkSchema({
  question: {
    notEmpty: {
      errorMessage: "Question title is required",
    },
    isLength: {
      options: { min: 10 },
      errorMessage: "Question must be at least 10 characters long",
    },
  },
  questionDescription: {
    notEmpty: {
      errorMessage: "Question description is required",
    },
    isLength: {
      options: { min: 20 },
      errorMessage: "Description must be at least 20 characters long",
    },
  },
});

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ msg: errors.array() });
  }
  next();
};

export const validateQuestion = [questionSchema, handleValidation];
