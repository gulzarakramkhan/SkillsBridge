import styles from "./FreelancerProfile.module.css";
import { useParams } from "react-router-dom";
import api from "../api/api";
import { useEffect, useState } from "react";

function FreelancerProfile() {
  const { id } = useParams();
  const [freelancerData, setFreelancerData] = useState({
    user: { name: "" },
    skills: [],
    projects: [],
  });

  async function getData() {
    try {
      const response = await api.get(`/freelancer/${id}`);
      console.log(response);
      if (response.data?.success) {
        setFreelancerData(response.data?.data);
      }
    } catch (err) {
      console.log(err);
    }
  }

  function getFileUrl(url) {
    // 1796724303343-user-logo.webp --> http://localhost:4400/uploads/1796724303343-user-logo.webp
    const BACKEND_URL = `${import.meta.env.VITE_API_URL}/uploads/${url}`;
    return BACKEND_URL;
  }

  useEffect(() => {
    getData();
  }, []);

  const {
    user,
    bio,
    skills,
    hourlyRate,
    experience,
    projects,
    profilePic,
    resume,
    location,
    expertise,
  } = freelancerData;

  const { name, email } = user;

  return (
    <div className={styles.profilePage}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <span>Freelancers</span>
          <span>/</span>
          <span className={styles.activeBreadcrumb}>Profile</span>
        </div>

        {/* Profile Header */}
        <section className={styles.profileHeader}>
          <div className={styles.profileMain}>
            <div className={styles.avatar}>
              {profilePic ? (
                <img src={getFileUrl(profilePic)} alt={name} />
              ) : (
                <span>{name.charAt(0).toUpperCase()}</span>
              )}
            </div>

            <div className={styles.profileInfo}>
              <span className={styles.profileBadge}>FREELANCER PROFILE</span>

              <h1>{name}</h1>

              <p className={styles.expertise}>{expertise}</p>

              <div className={styles.metaInfo}>
                <span>
                  <span className={styles.metaIcon}>⌖</span>
                  {location}
                </span>

                <span>
                  <span className={styles.metaIcon}>◷</span>
                  {experience} Experience
                </span>
              </div>
            </div>
          </div>

          <div className={styles.headerActions}>
            <div className={styles.rateBox}>
              <span>Hourly Rate</span>
              <h2>₹{hourlyRate}</h2>
              <small>per hour</small>
            </div>

            {resume && (
              <a
                href={getFileUrl(resume)}
                download={`${name}'s resume`}
                className={styles.resumeBtn}
              >
                Download Resume ↗
              </a>
            )}
          </div>
        </section>

        {/* Main Content */}
        <div className={styles.contentGrid}>
          <main className={styles.mainContent}>
            {/* About */}
            <section className={styles.sectionCard}>
              <div className={styles.sectionHeader}>
                <h2>About Me</h2>
              </div>

              <p className={styles.bio}>{bio}</p>
            </section>

            {/* Skills */}
            <section className={styles.sectionCard}>
              <div className={styles.sectionHeader}>
                <h2>Skills & Expertise</h2>
                <span>{skills.length} Skills</span>
              </div>

              <div className={styles.skillsList}>
                {skills.map((skill, index) => (
                  <span key={index} className={styles.skillTag}>
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className={styles.sectionCard}>
              <div className={styles.sectionHeader}>
                <h2>Projects & Portfolio</h2>
                <span>{projects.length} Projects</span>
              </div>

              <div className={styles.projectsList}>
                {projects.map((project, index) => (
                  <div className={styles.projectCard} key={index}>
                    <div className={styles.projectIcon}>{index + 1}</div>

                    <div className={styles.projectInfo}>
                      <h3>{project.details}</h3>

                      <a href={project.link} target="_blank" rel="noreferrer">
                        View Project ↗
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </main>

          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <h3>Professional Overview</h3>

              <div className={styles.overviewItem}>
                <span>Email</span>
                <strong>{email}</strong>
              </div>

              <div className={styles.overviewItem}>
                <span>Expertise</span>
                <strong>{expertise || "N/A"}</strong>
              </div>

              <div className={styles.overviewItem}>
                <span>Experience</span>
                <strong>{experience}</strong>
              </div>

              <div className={styles.overviewItem}>
                <span>Location</span>
                <strong>{location || "N/A"}</strong>
              </div>

              <div className={styles.overviewItem}>
                <span>Total Projects</span>
                <strong>{projects.length}</strong>
              </div>
            </div>

            <div className={styles.resumeCard}>
              <div className={styles.resumeIcon}>PDF</div>

              <h3>Resume Available</h3>

              <p>
                View the freelancer's professional resume and explore their
                experience.
              </p>

              <a href={getFileUrl(resume)} target="_blank" rel="noreferrer">
                View Resume ↗
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default FreelancerProfile;
