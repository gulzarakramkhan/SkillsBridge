import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  activeFreelancer,
  getFreelancerProfile,
  getAllFreelancers,
  getMyApplication,
} from "../controllers/freelancerControllers.js";
import roleCheckMiddleware from "../middlewares/roleCheckMiddleware.js";

import upload from "../config/upload.js";

const router = express.Router();

router.post(
  "/active",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleware("client")),
  upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "resume", maxCount: 1 },
  ]),
  asyncHandler(activeFreelancer),
);

router.get("/", asyncHandler(getAllFreelancers));

// Route to get all applications of a freelancer
router.get(
  "/my-applications",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleware("freelancer")),
  asyncHandler(getMyApplication),
);

router.get("/:id", asyncHandler(getFreelancerProfile));

export default router;
