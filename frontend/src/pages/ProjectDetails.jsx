import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  CalendarDays,
  Wallet,
  Clock3,
  Bookmark,
  BriefcaseBusiness,
  UserRound,
} from "lucide-react";

import styles from "./ProjectDetails.module.css";
import api from "../api/api";
import ApplyProjectModel from "../components/ApplyProjectModel";

const formatBudget = (budget) => {
  if (budget == null) return "Not specified";

  return `₹${Number(budget).toLocaleString("en-IN")}`;
};

const formatDate = (date) => {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const getPostedTime = (date) => {
  const days = Math.floor(
    (Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24),
  );

  if (days <= 0) return "Posted today";
  if (days === 1) return "Posted yesterday";

  return `Posted ${days} days ago`;
};

const ProjectDetails = () => {
  const { projectId } = useParams();
  const [project, setProject] = useState({ requiredSkills: [], client: {} });
  const category = project.category;
  const [isModelOpen, setIsModelOpen] = useState(false);

  async function getProjectData() {
    try {
      const response = await api.get(`/projects/${projectId}`);
      console.log(response);
      if (response.data?.success) {
        setProject(response.data?.data);
      }
    } catch (err) {
      console.log(err);
      alert("Error Fetching the data");
    }
  }

  function handleApplyProject() {
    setIsModelOpen(true);
  }

  useEffect(() => {
    getProjectData();
  }, []);

  return (
    <div className={styles.page}>
      {isModelOpen && (
        <ApplyProjectModel
          setIsModelOpen={setIsModelOpen}
          projectId={projectId}
        />
      )}

      <main className={styles.container}>
        {/* Back Navigation */}
        <Link to="/find-work" className={styles.backLink}>
          <ArrowLeft size={17} />
          Back to Projects
        </Link>

        {/* Project Header */}
        <section className={styles.projectHeader}>
          <div className={styles.headingContent}>
            <div className={styles.categoryBadge}>{category}</div>

            <h1>{project.title}</h1>

            <div className={styles.postMeta}>
              <span>
                <Clock3 size={14} />
                {getPostedTime(project.createdAt)}
              </span>

              <span className={styles.dot}>•</span>

              <span>Project ID: #{project._id}</span>
            </div>
          </div>

          <button
            type="button"
            className={styles.bookmarkButton}
            aria-label="Save project"
          >
            <Bookmark size={19} />
          </button>
        </section>

        {/* Main Layout */}
        <div className={styles.detailsLayout}>
          {/* Left Content */}
          <div className={styles.mainColumn}>
            {/* Description */}
            <section className={styles.contentCard}>
              <h2>Project Description</h2>

              <div className={styles.description}>{project.description}</div>
            </section>

            {/* Required Skills */}
            <section className={styles.contentCard}>
              <h2>Required Skills</h2>

              <p className={styles.sectionSubtitle}>
                Skills required to complete this project.
              </p>

              <div className={styles.skillsList}>
                {project.requiredSkills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </section>

            {/* Project Information */}
            <section className={styles.contentCard}>
              <h2>Project Information</h2>

              <div className={styles.informationGrid}>
                <div className={styles.infoItem}>
                  <span>Project Status</span>
                  <strong className={styles.status}>
                    <span></span>
                    {project.status}
                  </strong>
                </div>

                <div className={styles.infoItem}>
                  <span>Project Created</span>
                  <strong>{formatDate(project.createdAt)}</strong>
                </div>

                <div className={styles.infoItem}>
                  <span>Deadline</span>
                  <strong>{formatDate(project.deadline)}</strong>
                </div>

                <div className={styles.infoItem}>
                  <span>Category</span>
                  <strong>{category}</strong>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className={styles.sideColumn}>
            {/* Budget Card */}
            <section className={styles.budgetCard}>
              <span className={styles.budgetLabel}>Project Budget</span>

              <h2>{formatBudget(project.budget)}</h2>

              <div className={styles.budgetType}>
                <Wallet size={15} />
                Fixed Project Budget
              </div>

              <div className={styles.deadlineBox}>
                <CalendarDays size={17} />

                <div>
                  <span>Project Deadline</span>
                  <strong>{formatDate(project.deadline)}</strong>
                </div>
              </div>

              <button
                type="button"
                className={styles.applyButton}
                onClick={handleApplyProject}
              >
                Apply for Project
                <ArrowLeft className={styles.applyArrow} size={17} />
              </button>

              <p className={styles.applyNote}>
                Sign in to submit your proposal.
              </p>
            </section>

            {/* Client Card */}
            <section className={styles.clientCard}>
              <h3>About the Client</h3>

              <div className={styles.clientInfo}>
                <div className={styles.clientAvatar}>
                  <UserRound size={23} />
                </div>

                <div>
                  <strong>{project.client?.name}</strong>
                  <span>Project Client</span>
                </div>
              </div>

              <div className={styles.clientFooter}>
                <BriefcaseBusiness size={15} />
                Project Posted by Client
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetails;
