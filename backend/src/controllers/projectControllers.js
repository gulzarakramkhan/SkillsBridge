import projectModel from "../models/Projects.js";

async function createProject(req, res) {
  const { title, description, budget, requiredSkills, deadline, category } = 
  req.body;

  const { userId } = req.user;
  const newProject = new projectModel({
    client: userId,
    title,
    description,
    deadline,
    budget,
    requiredSkills,
    category,
  });

  const newProjectData = await newProject.save();
  return res.send({
    success: true,
    message: "Project Created Successfully",
    data: newProjectData,
  });
}
async function updateProject(req, res) {
  const { title, description, budget, requiredSkills, deadline, projectId } =
    req.body;

  const updatedProjectData = await projectModel.findByIdAndUpdate(projectId, {
    title,
    description,
    budget,
    requiredSkills,
    deadline,
  });

  return res.send({
    success: true,
    message: "Project Updated Successfully",
    data: updatedProjectData,
  });
}

async function deleteProject(req, res) {
  const { projectId } = req.body;
  await projectModel.findByIdAndDelete(projectId);
  return res.send({
    success: true,
    message: "Project Deleted Successfully",
  });
}

async function getClientProjects(req, res) {
  const { userId } = req.user;
  const clientProjects = await projectModel.find({ client: userId });
  return res.send({
    success: true,
    message: "Success",
    data: clientProjects,
  });
}

async function getAllProjects(req, res) {
  const allProjects = await projectModel.find();
  return res.send({
    success: true,
    message: "Success",
    data: allProjects,
  });
}

export {
  createProject,
  updateProject,
  deleteProject,
  getClientProjects,
  getAllProjects,
};
