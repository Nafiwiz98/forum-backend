import { checkSchema, validationResult } from "express-validator";

const answerSchema = checkSchema({
  answerText: {
    notEmpty: {
      errorMessage: "Answer text is required",
    },
    isLength: {
      options: { min: 70 },
      errorMessage: "Answer must be at least 70 characters long",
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

export const validateAnswer = [answerSchema, handleValidation];
