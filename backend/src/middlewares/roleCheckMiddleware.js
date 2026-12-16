import freelancerModel from "../models/Freelancer.js";
function roleCheckMiddleware(checkRole) {
  return async (req, res, next) => {
    const { role, userId } = req.user;
    if (role != checkRole) {
      return res
        .status(400)
        .send({ success: false, message: "Unauthorized Access" });
    }

    if (role == "freelancer") {
      const freelancerData = await freelancerModel.findOne({ user: userId });
      req.user.freelancer = freelancerData;
    }
    next();
  };
}

export default roleCheckMiddleware;
