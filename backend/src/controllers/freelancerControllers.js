import freelancerModel from "../models/Freelancer.js";
import userModel from "../models/User.js";
import proposalModel from "../models/Proposals.js";

async function activeFreelancer(req, res) {
  const { bio, skills, hourlyRate, experience, projects, location, expertise } =
    req.body;
  const { userId } = req.user;
  const { profilePic, resume } = req.files;
  const newFreelancer = new freelancerModel({
    user: userId,
    bio,
    skills: JSON.parse(skills),
    hourlyRate,
    experience,
    projects: JSON.parse(projects),
    profilePic: profilePic[0].filename,
    resume: resume[0].filename,
    location,
    expertise,
  });

  const newFreelancerData = await newFreelancer.save();
  await userModel.findByIdAndUpdate(userId, { role: "freelancer" });
  return res.send({
    success: true,
    message: "Freelancer Account Created Successfully",
    data: newFreelancerData,
  });
}

async function getFreelancerProfile(req, res) {
  const freelancerId = req.params.id;
  const freelancerData = await freelancerModel
    .findById(freelancerId)
    .populate("user");
  return res.send({ success: true, message: "Success", data: freelancerData });
}

async function getAllFreelancers(req, res) {
  const allFreelancers = await freelancerModel.find().populate("user");
  return res.send({ success: true, message: "Success", data: allFreelancers });
}

async function getMyApplication(req, res) {
  const freelancerId = req.user.freelancer._id;
  const allApplications = await proposalModel
    .find({ freelancer: freelancerId })
    .populate({
      path: "project",
      populate: { path: "client" },
    });

  return res.send({ success: true, message: "Success", data: allApplications });
}

export {
  activeFreelancer,
  getFreelancerProfile,
  getAllFreelancers,
  getMyApplication,
};
