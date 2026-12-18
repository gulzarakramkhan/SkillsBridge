import projectModel from "../models/Projects.js";
import proposalModel from "../models/Proposals.js";
import contractModel from "../models/Contract.js";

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
  const allProjects = await projectModel.find({ status: "pending" });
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

async function acceptProposal(req, res) {
  const { proposalId, freelancerId } = req.body;
  const { userId } = req.user; // clientId
  // Getting the proposal data
  const proposalData = await proposalModel.findById(proposalId);
  const projectId = proposalData.project;

  // Updating the status of project to in-progress
  await projectModel.findByIdAndUpdate(projectId, { status: "in-progress" });

  // Creating the new contract
  const newContract = new contractModel({
    freelancer: freelancerId,
    client: userId,
    proposal: proposalId,
    status: "active",
    aggredAmount: proposalData.bidAmount,
  });

  const newContractData = await newContract.save();
  proposalData.status = "accept";
  await proposalData.save();

  return res.send({
    success: true,
    message: "Contract Created Successfully",
    data: newContractData,
  });
}

async function markProjectComplete(req, res) {
  const { projectId } = req.body;
  const projectData = await projectModel.findById(projectId);
  const proposalData = await proposalModel.findOne({
    project: projectId,
    status: "accept",
  });
  const proposalId = proposalData._id;
  const contractData = await contractModel.findOne({ proposal: proposalId });
  contractData.status = "completed";
  projectData.status = "completed";
  await projectData.save();
  await contractData.save();

  return res.send({
    success: true,
    message: "Project Marked as Completed Succssfully",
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
  acceptProposal,
  markProjectComplete,
};
