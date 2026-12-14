import styles from "./FindWork.module.css";

import { Search, Bookmark, ArrowUpRight, Clock3, Wallet } from "lucide-react";
import api from "../api/api";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const projects = [
  {
    id: 1,
    category: "Web Development",
    title: "Build a Modern SaaS Dashboard",
    description:
      "Looking for a React developer to build a responsive dashboard with authentication and API integration.",
    skills: ["React", "Node.js", "MongoDB"],
    budget: "₹15,000 - ₹25,000",
    posted: "2 hours ago",
    proposals: "12 proposals",
    featured: true,
  },
  {
    id: 2,
    category: "UI/UX Design",
    title: "Design a Mobile Application UI",
    description:
      "Need a designer to create a clean and user-friendly mobile application design in Figma.",
    skills: ["Figma", "UI Design", "Prototyping"],
    budget: "₹8,000 - ₹12,000",
    posted: "5 hours ago",
    proposals: "8 proposals",
  },
  {
    id: 3,
    category: "Web Development",
    title: "E-commerce Website Development",
    description:
      "Develop an e-commerce website with product management, shopping cart and payment integration.",
    skills: ["MERN", "Express.js", "Razorpay"],
    budget: "₹20,000 - ₹35,000",
    posted: "1 day ago",
    proposals: "18 proposals",
    featured: true,
  },
  {
    id: 4,
    category: "Mobile Development",
    title: "React Native Application",
    description:
      "Build a cross-platform mobile application with authentication and backend API integration.",
    skills: ["React Native", "Expo", "Firebase"],
    budget: "₹25,000 - ₹40,000",
    posted: "1 day ago",
    proposals: "6 proposals",
  },
  {
    id: 5,
    category: "Content Writing",
    title: "Technical Blog Writing",
    description:
      "Looking for a technical writer to create engaging articles about programming and technology.",
    skills: ["Writing", "SEO", "Technology"],
    budget: "₹5,000 - ₹8,000",
    posted: "2 days ago",
    proposals: "9 proposals",
  },
  {
    id: 6,
    category: "Web Development",
    title: "Backend API Development",
    description:
      "Create REST APIs with authentication, database integration and proper documentation.",
    skills: ["Node.js", "Express", "MongoDB"],
    budget: "₹12,000 - ₹20,000",
    posted: "2 days ago",
    proposals: "14 proposals",
  },
];

const categories = [
  "All Projects",
  "Web Development",
  "UI/UX Design",
  "Mobile Development",
  "Content Writing",
];

const FindWork = () => {
  const [projectsData, setProjectsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function getProjects() {
    setLoading(true);
    const response = await api.get("/projects");
    const data = response.data.data;
    console.log(data);
    setProjectsData(data);
    setLoading(false);
  }

  useEffect(() => {
    getProjects();
  }, []);

  function formatPostedDate(createdDate) {
    // Logic to format date
    return createdDate;
  }

  function handleViewDetails(projectId) {
    navigate(`/project/${projectId}`);
  }

  return (
    <div className={styles.page}>
      <main className={styles.container}>
        {/* Page Heading */}
        <section className={styles.heading}>
          <div>
            <h1>Find Projects</h1>
            <p>Explore opportunities and find your next project.</p>
          </div>
        </section>

        {/* Search */}
        <section className={styles.searchSection}>
          <div className={styles.searchBox}>
            <Search size={19} />

            <input
              type="text"
              placeholder="Search projects, skills or keywords..."
            />

            <button type="button">Search</button>
          </div>
        </section>

        {/* Categories */}
        <section className={styles.categories}>
          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              className={index === 0 ? styles.activeCategory : ""}
            >
              {category}
            </button>
          ))}
        </section>

        {/* Projects Heading */}
        <section className={styles.projectsHeader}>
          <div>
            <h2>Available Projects</h2>
            <span>Showing {projectsData.length} projects</span>
          </div>

          <button className={styles.addProject}>Add Project</button>
        </section>

        {/* Project List */}
        <section className={styles.projectList}>
          {projectsData.map((project) => (
            <article className={styles.projectCard} key={project._id}>
              <div className={styles.cardMain}>
                <div className={styles.cardTop}>
                  <span className={styles.category}>{project.category}</span>

                  {project.featured && (
                    <span className={styles.featured}>Featured</span>
                  )}
                </div>

                <h3>{project.title}</h3>

                <p className={styles.description}>{project.description}</p>

                <div className={styles.skills}>
                  {project.requiredSkills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className={styles.projectMeta}>
                  <span>
                    <Clock3 size={14} />
                    {formatPostedDate(project.createdAt)}
                  </span>

                  <span>{project.proposals}</span>
                </div>
              </div>

              <div className={styles.cardSide}>
                <button
                  type="button"
                  className={styles.bookmark}
                  aria-label="Bookmark project"
                >
                  <Bookmark size={19} />
                </button>

                <div className={styles.budget}>
                  <span>Budget</span>
                  <strong>{project.budget}</strong>
                  <small>Fixed Price</small>
                </div>

                <button
                  type="button"
                  className={styles.viewBtn}
                  onClick={() => handleViewDetails(project._id)}
                >
                  View Details
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </section>

        <div className={styles.pagination}>
          <button type="button">Load More Projects</button>
        </div>
      </main>
    </div>
  );
};

export default FindWork;
