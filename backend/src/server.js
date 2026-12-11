import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import connectToDB from "./config/db/connectToDB.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import freelancerRoutes from "./routes/freelancerRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";

const app = express();
connectToDB(); // Connecting to database

// Adding global middlewares
app.use(
  cors({
    origin: process.env.MODE == "development" ? true : process.env.FRONTEND_URL,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static("uploads")); // Serving the uploads folder at /uploads path

app.get("/health", (req, res) => {
  res.send({ success: true, message: "Server is Running Perfectly!" });
});

// Adding routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/freelancer", freelancerRoutes);
app.use("/api/v1/projects", projectRoutes);

app.use(errorMiddleware); // Adding errorMiddleware
const PORT = process.env.PORT || 4400;

app.listen(PORT, () => {
  console.log(`Server Started
Access at: http://localhost:${PORT}/health`);
});
