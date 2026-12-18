import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  createProject,
  updateProject,
  deleteProject,
  getClientProjects,
  getAllProjects,
  getProjectDetails,
  applyProject,
  acceptProposal,
  markProjectComplete,
} from "../controllers/projectControllers.js";
import roleCheckMiddleware from "../middlewares/roleCheckMiddleware.js";

const router = express.Router();

// Create project
router.post("/", asyncHandler(authMiddleware), asyncHandler(createProject));

// Update project
router.put("/", asyncHandler(authMiddleware), asyncHandler(updateProject));

// Delete project
router.delete("/", asyncHandler(authMiddleware), asyncHandler(deleteProject));

// Get all the projects of a client
router.get(
  "/my-projects",
  asyncHandler(authMiddleware),
  asyncHandler(getClientProjects),
);

// Get all projects
router.get("/", asyncHandler(getAllProjects));

// Get Single project
router.get("/:projectId", asyncHandler(getProjectDetails));

// Apply on a project
router.post(
  "/apply",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleware("freelancer")),
  asyncHandler(applyProject),
);

// Accepting the project by client
router.post(
  "/accept",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleware("client")),
  asyncHandler(acceptProposal),
);

router.post(
  "/mark-complete",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleware("client")),
  asyncHandler(markProjectComplete),
);

export default router;
