import express from "express";
import helmet from "helmet";
import cors from "cors";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cookieparser from "cookie-parser";
import aiRouter from "./route/aiRouter.js";

const app = express();


app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use("/api/ai",aiRouter)
app.use(cookieparser());

app.use(helmet());

app.use("/api/students", studentRouter);

app.get("/api/student", (req, res) => {
    res.status(200).json({
        message: "student api"
    });
});
app.use(errorHandler);

export default app;