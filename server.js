import express from "express";
import dotenv from "dotenv";
import { connectdb } from "./Config/db.js";
import userRouter from "./Routes/userRoute.js";
import questionRouter from "./Routes/questionRoute.js";
import answerRouter from "./Routes/answerRoute.js";
import cors from 'cors'

const app = express();
dotenv.config();
app.use(cors())
app.use(express.json());
app.use("/api/user", userRouter);
app.use("/api/question", questionRouter);
app.use("/api/answer", answerRouter);

const runServer = async () => {
  try {
    await connectdb();
    app.listen(process.env.PORT, (err) => {
      err
        ? console.log(err)
        : console.log("Server listening on http://localhost:3000");
    });
  } catch (error) {
    console.log(error.message);
  }
};
runServer();
