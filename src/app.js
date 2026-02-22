import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";


const app = express(); 

app.use(cors({
    origin: process.env.CORS_ORIGIN, 
    credentials: true
}));

app.use(express.json({
    limit: "16kb"
}));

app.use(express.urlencoded({ extended: true  , limit: "16kb"}));
app.use(express.static("public"));
app.use(cookieParser());

import studyRoutes from "./routes/study.routes.js";
import userRoutes from "./routes/user.routes.js";

app.use("/api/study", studyRoutes);
app.use("/api/users", userRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", time: new Date() });
});

export {app};