import { checkSchema, validationResult } from "express-validator";

const userValidationSchema = checkSchema({
  username: {
    notEmpty: { errorMessage: "Please provide username", bail: true },

    isString: { errorMessage: "Username must be string", bail: true },
  },
  firstname: {
    notEmpty: { errorMessage: "Please provide firstname", bail: true },

    isString: { errorMessage: "Firstname must be string", bail: true },
  },
  lastname: {
    notEmpty: { errorMessage: "Please provide lastname", bail: true },

    isString: { errorMessage: "Lastname must be string", bail: true },
  },
  email: {
    notEmpty: { errorMessage: "Please provide email", bail: true },

    isEmail: { errorMessage: "Email must be valid" },
  },
  password: {
    notEmpty: { errorMessage: "Please provide password", bail: true },

    isString: { errorMessage: "Password must be string", bail: true },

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

export const validateUser = [userValidationSchema, handleValidationResult];
