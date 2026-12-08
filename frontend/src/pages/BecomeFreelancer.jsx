import { useState } from "react";
import styles from "./BecomeFreelancer.module.css";
import { X } from "lucide-react";
import api from "../api/api";

const BecomeFreelancer = () => {
  const [data, setData] = useState({
    profilePic: null,
    bio: "",
    expertise: "",
    experience: "",
    hourlyRate: 0,
    location: "",
    skills: [],
    projects: [{ link: "", details: "" }],
    resume: null,
  });

  function handleChange(event) {
    const { value, name } = event.target;
    if (name == "profilePic" || name == "resume") {
      const file = event.target.files[0];
      setData({ ...data, [name]: file });
      return;
    }
    setData({ ...data, [name]: value });
  }

  function handleAddSkill(skill) {
    setData({ ...data, skills: [...data.skills, skill] });
  }

  function handleRemoveSkill(index) {
    setData({
      ...data,
      skills: data.skills.filter((_, curr) => curr != index),
    });
  }

  function handleProjectDetailsChange(index, event) {
    const { name, value } = event.target;
    const tempProjects = [...data.projects];
    tempProjects[index] = { ...tempProjects[index], [name]: value };
    setData({ ...data, projects: tempProjects });
  }

  function handleAddProject() {
    setData({
      ...data,
      projects: [...data.projects, { link: "", details: "" }],
    });
  }

  function handleRemoveProject(index) {
    setData({
      ...data,
      projects: data.projects.filter((_, curr) => curr != index),
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    // console.log(data);
    const formData = new FormData();
    for (let key in data) {
      if (key == "projects" || key == "skills") {
        formData.append(key, JSON.stringify(data[key]));
      } else {
        formData.append(key, data[key]);
      }
    }
    const response = await api.post("/freelancer/active", formData);
    if (response.data.success) {
      alert("Freelancer Profile Created!");
      setData({
        profilePic: null,
        bio: "",
        expertise: "",
        experience: "",
        hourlyRate: 0,
        location: "",
        skills: [],
        projects: [{ link: "", details: "" }],
        resume: null,
      });
    }
    console.log(response);
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Page Header */}
        <div className={styles.header}>
          <div>
            <span className={styles.badge}>✦ FREELANCER REGISTRATION</span>

            <h1>Become a Freelancer</h1>

            <p>
              Create your professional profile and start connecting with
              potential clients.
            </p>
          </div>

          <div className={styles.headerIcon}>S</div>
        </div>

        {/* Main Layout */}
        <div className={styles.layout}>
          {/* Form Section */}
          <div className={styles.formCard}>
            <div className={styles.cardHeader}>
              <div>
                <h2>Professional Profile</h2>
                <p>Fill in your details to get started.</p>
              </div>

              <span className={styles.requiredText}>* Required fields</span>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Profile Information */}
              <div className={styles.section}>
                <h3>Basic Information</h3>

                <div className={styles.profileUpload}>
                  <div className={styles.avatar}>
                    {data.profilePic ? (
                      <img src={URL.createObjectURL(data.profilePic)} />
                    ) : (
                      "+"
                    )}
                  </div>

                  <div>
                    <strong>Profile Picture</strong>
                    <p>Upload a professional profile photo.</p>

                    <label className={styles.uploadButton}>
                      Upload Photo
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        name="profilePic"
                        onChange={handleChange}
                      />
                    </label>
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Professional Bio *</label>

                  <textarea
                    rows="3"
                    placeholder="Tell clients about yourself and your experience..."
                    name="bio"
                    onChange={handleChange}
                    value={data.bio}
                  />
                </div>
              </div>

              <div className={styles.divider} />

              {/* Professional Details */}
              <div className={styles.section}>
                <h3>Professional Details</h3>

                <div className={styles.grid}>
                  <div className={styles.field}>
                    <label>Primary Expertise *</label>

                    <input
                      type="text"
                      placeholder="e.g. Web Development"
                      value={data.expertise}
                      name="expertise"
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.field}>
                    <label>Experience *</label>

                    <select
                      value={data.experience}
                      name="experience"
                      onChange={handleChange}
                    >
                      <option value="" disabled>
                        Select experience
                      </option>
                      <option>Less than 1 year</option>
                      <option>1-2 years</option>
                      <option>2-5 years</option>
                      <option>5-10 years</option>
                      <option>10+ years</option>
                    </select>
                  </div>

                  <div className={styles.field}>
                    <label>Hourly Rate (₹) *</label>

                    <input
                      type="number"
                      placeholder="e.g. 500"
                      value={data.hourlyRate}
                      name="hourlyRate"
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.field}>
                    <label>Location *</label>

                    <input
                      type="text"
                      placeholder="e.g. Lucknow, India"
                      value={data.location}
                      name="location"
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.divider} />

              {/* Skills */}
              <div className={styles.section}>
                <h3>Skills & Technologies</h3>

                <div className={styles.field}>
                  <label>Your Skills *</label>

                  <input
                    type="text"
                    placeholder="Enter your skills..."
                    onKeyDown={(e) => {
                      if (e.key == "Enter") {
                        handleAddSkill(e.target.value);
                        e.target.value = "";
                      }
                    }}
                  />

                  <small>Press Enter to add skill</small>
                </div>

                <div className={styles.skills}>
                  {data.skills.map((skill, index) => (
                    <span key={index}>
                      {skill}
                      <X
                        onClick={() => handleRemoveSkill(index)}
                        className={styles.crossIcon}
                      />
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.divider} />

              {/* Portfolio */}
              <div className={styles.section}>
                <div className={styles.sectionHeading}>
                  <div>
                    <h3>Portfolio Projects</h3>
                    <p>Showcase your previous work.</p>
                  </div>

                  <span className={styles.optional}>OPTIONAL</span>
                </div>

                <div className={styles.projectBox}>
                  {data.projects.map((project, index) => (
                    <div className={styles.projectDetailsContainer} key={index}>
                      <div className={styles.field}>
                        <label>Project URL</label>

                        <input
                          type="url"
                          placeholder="https://yourproject.com"
                          name="link"
                          value={project.link}
                          onChange={(e) => handleProjectDetailsChange(index, e)}
                        />
                      </div>

                      <div className={styles.field}>
                        <label>Project Description</label>

                        <textarea
                          rows="2"
                          placeholder="Describe your project..."
                          name="details"
                          value={project.details}
                          onChange={(e) => handleProjectDetailsChange(index, e)}
                        />

                        <button
                          className={styles.removeProjectBtn}
                          onClick={() => handleRemoveProject(index)}
                        >
                          Remove project
                        </button>
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    className={styles.addButton}
                    onClick={handleAddProject}
                  >
                    + Add Another Project
                  </button>
                </div>
              </div>

              <div className={styles.divider} />

              {/* Resume */}
              <div className={styles.section}>
                <div className={styles.sectionHeading}>
                  <div>
                    <h3>Resume / CV</h3>
                    <p>Upload your professional resume.</p>
                  </div>

                  <span className={styles.optional}>OPTIONAL</span>
                </div>

                <label className={styles.resumeUpload}>
                  <div className={styles.resumeIcon}>↑</div>

                  <div>
                    <strong>Upload your resume</strong>
                    <p>PDF format recommended</p>
                  </div>

                  <span className={styles.browseButton}>Browse</span>

                  <input
                    type="file"
                    accept=".pdf"
                    hidden
                    name="resume"
                    onChange={handleChange}
                  />
                </label>
              </div>

              {/* Footer */}
              <div className={styles.formFooter}>
                <p>
                  By continuing, you agree to SkillsBridge Terms & Conditions.
                </p>

                <input
                  type="submit"
                  className={styles.submitButton}
                  value={"Create Freelancer Profile →"}
                />
              </div>
            </form>
          </div>

          {/* Right Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.promoCard}>
              <span>✦ SKILLSBRIDGE</span>

              <h2>
                Your Skills.
                <br />
                Your Opportunities.
              </h2>

              <p>
                Connect with clients, showcase your expertise and turn your
                skills into meaningful work.
              </p>

              <div className={styles.promoDecoration}>S</div>
            </div>

            <div className={styles.tipsCard}>
              <h3>Build a Strong Profile</h3>

              <div className={styles.tip}>
                <span>01</span>
                <div>
                  <strong>Professional Bio</strong>
                  <p>Tell clients what makes you different.</p>
                </div>
              </div>

              <div className={styles.tip}>
                <span>02</span>
                <div>
                  <strong>Relevant Skills</strong>
                  <p>Highlight your strongest skills.</p>
                </div>
              </div>

              <div className={styles.tip}>
                <span>03</span>
                <div>
                  <strong>Portfolio Projects</strong>
                  <p>Show what you can actually build.</p>
                </div>
              </div>
            </div>

            <div className={styles.trustCard}>
              <span>✓</span>
              <div>
                <strong>Join SkillsBridge</strong>
                <p>Build your professional presence.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BecomeFreelancer;
