import express from "express";
import helmet from "helmet";
import cors from "cors";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cookieparser from "cookie-parser";
import aiRouter from "./route/aiRouter.js";

const app = express();


app.use(cors({
    origin: process.env.CLIENT_URL,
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
app.get("/health",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Backend is running"
    });
})
app.use(errorHandler);

export default app;