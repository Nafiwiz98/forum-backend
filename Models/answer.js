import mongoose from "mongoose";

const answerSchema = mongoose.Schema(
  {
    answerText: {
      type: String,
      required: true,
      minlength: 10,
    },
    answeredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Answer = mongoose.model("Answer", answerSchema);
export default Answer;
