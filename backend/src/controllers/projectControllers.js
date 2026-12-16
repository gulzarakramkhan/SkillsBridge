import projectModel from "../models/Projects.js";
import proposalModel from "../models/Proposals.js";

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
  const clientProjects = await projectModel.find({ client: userId }).lean();
  const data = [];
  for (let clientProject of clientProjects) {
    const projectId = clientProject._id;
    const allApplicants = await proposalModel
      .find({ project: projectId })
      .populate("freelancer")
      .lean();
    data.push({ ...clientProject, applicants: allApplicants });
  }
  return res.send({
    success: true,
    message: "Success",
    data: data,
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

async function getProjectDetails(req, res) {
  const { projectId } = req.params;
  const projectDetails = await projectModel
    .findById(projectId)
    .populate("client");
  return res.send({ success: true, message: "Success", data: projectDetails });
}

async function applyProject(req, res) {
  const { projectId, bidAmount, completeDays, proposalText } = req.body;
  const freelancerId = req.user.freelancer._id;
  const proposal = new proposalModel({
    project: projectId,
    freelancer: freelancerId,
    bidAmount,
    completeDays,
    proposalText,
  });

  const newProposal = await proposal.save();
  return res.send({
    success: true,
    message: "Project Applied Successfully",
    data: newProposal,
  });
}
export {
  createProject,
  updateProject,
  deleteProject,
  getClientProjects,
  getAllProjects,
  getProjectDetails,
  applyProject,
};
