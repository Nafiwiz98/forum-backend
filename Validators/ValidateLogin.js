import { checkSchema, validationResult } from "express-validator";

const loginValidationSchema = checkSchema({
  email: {
    notEmpty: { errorMessage: "Please provide email" },
    isEmail: { errorMessage: "Email must be valid" },
  },
  password: {
    notEmpty: { errorMessage: "Please provide password" },
    isString: { errorMessage: "Password must be string" },
    isLength: {
      options: { min: 6 },
      errorMessage: "Password must be at least 6 characters",
    },
  },
});

const handleValidationResult = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ msg: errors.array() });
  }
  next();
};

export const validateLogin = [loginValidationSchema, handleValidationResult];
