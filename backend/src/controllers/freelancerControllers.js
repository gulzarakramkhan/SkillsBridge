import freelancerModel from "../models/Freelancer.js";
import userModel from "../models/User.js";

async function activeFreelancer(req, res) {
  try{
  const { bio, skills, hourlyRate, experience, projects,expertise, location } = req.body;
  const { userId } = req.user;
  const { profilePic, resume } = req.files || {}; //Safe Destructuring (if req.files undefined then no crashes)

  // Check that profile pic is required or not
  if (!profilePic || profilePic.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Profile Picture is required",
    });
  }
  const newFreelancer = new freelancerModel({
    user: userId,
    bio,
    expertise,
    location,
    skills: skills ? JSON.parse(skills) : [],
    hourlyRate,
    experience,
    projects: projects ? JSON.parse(projects) : [],
    profilePic: profilePic[0].filename,
    resume: resume && resume.length > 0 ? resume[0].filename : null,
  });

  const newFreelancerData = await newFreelancer.save();
  await userModel.findByIdAndUpdate(userId, { role: "freelancer" });
  return res.send({
    success: true,
    message: "Freelancer Account Created Successfully",
    data: newFreelancerData,
  });
} catch (error) {
  console.error("Error in activeFreelancer:", error);
  return res.status(500).json({
    success: false,
    message: error.message || "Internal Server Error",
  });
}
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

export { activeFreelancer, getFreelancerProfile, getAllFreelancers };
