import styles from "./MyProjects.module.css";
import AddProjectModel from "../components/AddProjectModel";
import { useEffect, useState } from "react";
import api from "../api/api";
const projects = [
  {
    _id: "1",
    title: "E-commerce Website Development",
    description:
      "Looking for an experienced MERN stack developer to build a modern e-commerce platform with payment integration, product management and admin dashboard.",
    budget: 25000,
    category: "Web Development",
    requiredSkills: ["React.js", "Node.js", "MongoDB", "Express.js"],
    status: "pending",
    deadline: "30 Dec 2026",
    applicants: [
      {
        _id: "101",
        freelancer: {
          name: "Rahul Sharma",
          expertise: "MERN Stack Developer",
          profilePic:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
          experience: "2 Years",
          location: "Lucknow, India",
        },
        bidAmount: 22000,
        completeDays: 15,
        proposalText:
          "I have 2 years of experience in MERN stack development. I have previously developed multiple e-commerce applications with payment integration and admin dashboards.",
        status: "pending",
      },
      {
        _id: "102",
        freelancer: {
          name: "Amit Verma",
          expertise: "Full Stack Developer",
          profilePic:
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100",
          experience: "3 Years",
          location: "Delhi, India",
        },
        bidAmount: 24000,
        completeDays: 20,
        proposalText:
          "I specialize in building scalable web applications using React and Node.js. I can deliver a complete solution with clean code and responsive UI.",
        status: "pending",
      },
    ],
  },
  {
    _id: "2",
    title: "Student Management System",
    description:
      "Need a student management system for an educational institute with attendance, fee management and student records.",
    budget: 18000,
    category: "Web Development",
    requiredSkills: ["React.js", "Node.js", "MongoDB"],
    status: "in-progress",
    deadline: "25 Dec 2026",
    applicants: [
      {
        _id: "103",
        freelancer: {
          name: "Priya Singh",
          expertise: "Frontend Developer",
          profilePic:
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
          experience: "1.5 Years",
          location: "Lucknow, India",
        },
        bidAmount: 16000,
        completeDays: 12,
        proposalText:
          "I have experience developing educational dashboards and management systems using React.",
        status: "accept",
      },
    ],
  },
  {
    _id: "3",
    title: "Portfolio Website",
    description:
      "A professional portfolio website with animations, responsive design and contact form.",
    budget: 8000,
    category: "Frontend Development",
    requiredSkills: ["React.js", "Tailwind CSS", "JavaScript"],
    status: "completed",
    deadline: "10 Dec 2026",
    applicants: [],
  },
];

const stats = [
  {
    label: "Total Projects",
    value: 3,
    icon: "▦",
    color: "purple",
  },
  {
    label: "Pending",
    value: 1,
    icon: "◷",
    color: "orange",
  },
  {
    label: "In Progress",
    value: 1,
    icon: "↗",
    color: "blue",
  },
  {
    label: "Completed",
    value: 1,
    icon: "✓",
    color: "green",
  },
];

function MyProjects() {
  const [isModelOpen, setIsModelOpen] = useState(false);
  const [projects, setProjects] = useState([]);

  async function getProjectsData() {
    try {
      const response = await api.get("/projects/my-projects");
      console.log(response);
      if (response.data.success) {
        setProjects(response.data?.data);
      }
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getProjectsData();
  }, []);

  function getProfileUrl(url) {
    const IMAGE_URL = `${import.meta.env.VITE_API_URL}/uploads/${url}`;
    return IMAGE_URL;
  }

  async function handleAcceptProposal(proposalId, freelancerId) {
    try {
      const response = await api.post("/projects/accept", {
        proposalId,
        freelancerId,
      });
      if (response.data?.success) {
        alert("Project Accepted Successfully");
      }
    } catch (err) {
      console.log(err);
      alert("Error Accepting Proposal");
    }
  }

  async function handleMarkProjectComplete(projectId) {
    try {
      const response = await api.post("/projects/mark-complete", { projectId });
      console.log(response);
    } catch (err) {
      console.log(err);
      alert("Some Error Occured");
    }
  }

  return (
    <div className={styles.page}>
      {isModelOpen && (
        <AddProjectModel
          isModelOpen={isModelOpen}
          setIsModelOpen={setIsModelOpen}
        />
      )}

      <div className={styles.container}>
        {/* Page Header */}
        <div className={styles.pageHeader}>
          <div>
            <span className={styles.eyebrow}>CLIENT DASHBOARD</span>
            <h1>My Projects</h1>
            <p>
              Manage your projects, review proposals and hire talented
              freelancers.
            </p>
          </div>

          <button
            className={styles.uploadBtn}
            onClick={() => setIsModelOpen(true)}
          >
            <span>+</span> Upload New Project
          </button>
        </div>

        {/* Stats */}
        <div className={styles.statsGrid}>
          {stats.map((stat) => (
            <div className={styles.statCard} key={stat.label}>
              <div className={`${styles.statIcon} ${styles[stat.color]}`}>
                {stat.icon}
              </div>

              <div>
                <p>{stat.label}</p>
                <h2>{stat.value}</h2>
              </div>
            </div>
          ))}
        </div>

        {/* Projects Section */}
        <div className={styles.projectsSection}>
          <div className={styles.sectionTop}>
            <div>
              <h2>Your Projects</h2>
              <p>3 projects posted by you</p>
            </div>

            <div className={styles.applicantSummary}>
              <span className={styles.applicantIcon}>♙</span>3 Total Applicants
            </div>
          </div>

          {/* Filters - UI Only */}
          <div className={styles.filters}>
            <button className={styles.activeFilter}>All Projects</button>
            <button>Pending</button>
            <button>In Progress</button>
            <button>Completed</button>
          </div>

          {/* Project List */}
          <div className={styles.projectList}>
            {projects.map((project) => {
              const acceptedApplicant = project.applicants.find(
                (applicant) => applicant.status === "accept",
              );

              return (
                <div className={styles.projectCard} key={project._id}>
                  {/* Project Header */}
                  <div className={styles.projectHeader}>
                    <div className={styles.projectTitleArea}>
                      <div className={styles.projectIcon}>▦</div>

                      <div>
                        <h3>{project.title}</h3>
                        <span className={styles.category}>
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`${styles.status} ${
                        styles[project.status.replace("-", "")]
                      }`}
                    >
                      {project.status === "in-progress"
                        ? "In Progress"
                        : project.status.charAt(0).toUpperCase() +
                          project.status.slice(1)}
                    </span>
                  </div>

                  {/* Description */}
                  <p className={styles.description}>{project.description}</p>

                  {/* Skills */}
                  <div className={styles.skills}>
                    {project.requiredSkills.map((skill, index) => (
                      <span key={index}>{skill}</span>
                    ))}
                  </div>

                  {/* Project Details */}
                  <div className={styles.projectDetails}>
                    <div>
                      <span>Budget</span>
                      <strong>₹{project.budget.toLocaleString("en-IN")}</strong>
                    </div>

                    <div>
                      <span>Deadline</span>
                      <strong>{project.deadline}</strong>
                    </div>

                    <div>
                      <span>Proposals</span>
                      <strong>{project.applicants.length} Applicants</strong>
                    </div>
                  </div>

                  {/* Applicants */}
                  <div className={styles.projectFooter}>
                    <button className={styles.viewApplicantsBtn}>
                      <span>♙</span>
                      View Applicants ({project.applicants.length})
                      <span>⌄</span>
                    </button>

                    {acceptedApplicant && (
                      <div className={styles.acceptedApplicantContainer}>
                        <span className={styles.hiredText}>
                          ✓ Freelancer Hired
                        </span>

                        <button
                          className={styles.markCompleteButton}
                          onClick={() => handleMarkProjectComplete(project._id)}
                        >
                          Mark Completed
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Applicants List */}
                  <div className={styles.applicantsSection}>
                    <div className={styles.applicantsHeader}>
                      <h4>Project Applicants</h4>
                      <span>{project.applicants.length} Applications</span>
                    </div>

                    {project.applicants.length === 0 ? (
                      <div className={styles.emptyApplicants}>
                        <div>♙</div>
                        <h4>No applicants yet</h4>
                        <p>
                          Freelancers who apply for this project will appear
                          here.
                        </p>
                      </div>
                    ) : (
                      <div className={styles.applicantList}>
                        {project.applicants.map((applicant) => (
                          <div
                            className={styles.applicantCard}
                            key={applicant._id}
                          >
                            <div className={styles.applicantTop}>
                              <div className={styles.applicantProfile}>
                                <img
                                  src={getProfileUrl(
                                    applicant.freelancer.profilePic,
                                  )}
                                  alt={applicant.freelancer.name}
                                />

                                <div>
                                  <h4>{applicant.freelancer.name}</h4>

                                  <p>{applicant.freelancer.expertise}</p>

                                  <small>
                                    {applicant.freelancer.experience}
                                    {" · "}
                                    {applicant.freelancer.location}
                                  </small>
                                </div>
                              </div>

                              <div className={styles.bidInfo}>
                                <span>Proposed Budget</span>
                                <strong>
                                  ₹{applicant.bidAmount.toLocaleString("en-IN")}
                                </strong>
                                <small>{applicant.completeDays} Days</small>
                              </div>
                            </div>

                            <div className={styles.proposalText}>
                              <span>PROPOSAL</span>
                              <p>{applicant.proposalText}</p>
                            </div>

                            <div className={styles.applicantFooter}>
                              <span
                                className={`${styles.applicantStatus} ${
                                  styles[applicant.status]
                                }`}
                              >
                                {applicant.status === "accept"
                                  ? "Accepted"
                                  : "Pending"}
                              </span>

                              {applicant.status === "pending" && (
                                <button
                                  className={styles.acceptBtn}
                                  onClick={() =>
                                    handleAcceptProposal(
                                      applicant._id,
                                      applicant.freelancer._id,
                                    )
                                  }
                                >
                                  ✓ Accept Applicant
                                </button>
                              )}

                              {applicant.status === "accept" && (
                                <span className={styles.acceptedLabel}>
                                  ✓ Selected for this project
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyProjects;
