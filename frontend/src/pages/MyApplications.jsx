import { useEffect, useState } from "react";
import styles from "./MyApplications.module.css";
import api from "../api/api";

const applications = [
  {
    id: 1,
    project: {
      title: "Build a Modern E-commerce Website",
      category: "Web Development",
      budget: 800,
      skills: ["React", "Node.js", "MongoDB", "Razorpay"],
    },
    client: {
      name: "Rahul Sharma",
      initial: "RS",
    },
    bidAmount: 650,
    completeDays: 15,
    status: "pending",
    appliedDate: "Dec 14, 2026",
    proposalText:
      "I have experience building scalable e-commerce platforms using MERN stack. I can develop a fully responsive website with secure payment integration and an easy-to-use admin dashboard.",
  },
  {
    id: 2,
    project: {
      title: "Design a SaaS Dashboard UI",
      category: "UI/UX Design",
      budget: 350,
      skills: ["Figma", "UI Design", "Prototyping"],
    },
    client: {
      name: "Michael King",
      initial: "MK",
    },
    bidAmount: 280,
    completeDays: 7,
    status: "accept",
    appliedDate: "Dec 12, 2026",
    proposalText:
      "I specialize in modern SaaS dashboard interfaces. I will create a clean, user-friendly dashboard with reusable components and a consistent design system.",
  },
  {
    id: 3,
    project: {
      title: "Develop a Business Landing Page",
      category: "Frontend Development",
      budget: 250,
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    client: {
      name: "Alex Rodriguez",
      initial: "AR",
    },
    bidAmount: 180,
    completeDays: 5,
    status: "reject",
    appliedDate: "Dec 09, 2026",
    proposalText:
      "I can create a fast, responsive landing page with modern animations and conversion-focused layouts.",
  },
  {
    id: 4,
    project: {
      title: "Build a REST API for Mobile Application",
      category: "Backend Development",
      budget: 500,
      skills: ["Node.js", "Express", "MongoDB", "JWT"],
    },
    client: {
      name: "David Wilson",
      initial: "DW",
    },
    bidAmount: 420,
    completeDays: 12,
    status: "pending",
    appliedDate: "Dec 08, 2026",
    proposalText:
      "I have strong experience developing secure REST APIs using Node.js, Express and MongoDB. I can deliver well-structured APIs with authentication and proper documentation.",
  },
];

const MyApplications = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [applicationsData, setApplicationsData] = useState([]);

  const [selectedApplication, setSelectedApplication] = useState(null);

  const stats = [
    {
      label: "Total Applications",
      value: applications.length,
      icon: "▤",
      color: "purple",
    },
    {
      label: "Pending Review",
      value: applications.filter((a) => a.status === "pending").length,
      icon: "◷",
      color: "orange",
    },
    {
      label: "Accepted",
      value: applications.filter((a) => a.status === "accept").length,
      icon: "✓",
      color: "green",
    },
    {
      label: "Rejected",
      value: applications.filter((a) => a.status === "reject").length,
      icon: "×",
      color: "red",
    },
  ];

  const filters = [
    { label: "All Applications", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Accepted", value: "accept" },
    { label: "Rejected", value: "reject" },
  ];

  const filteredApplications = applicationsData.filter((application) => {
    const matchesFilter =
      activeFilter === "all" || application.status === activeFilter;

    const matchesSearch = application.project.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const getStatus = (status) => {
    const statusMap = {
      pending: "Pending",
      accept: "Accepted",
      reject: "Rejected",
    };

    return statusMap[status] || status;
  };

  async function getData() {
    try {
      const response = await api.get("/freelancer/my-applications");
      console.log(response);
      if (response.data?.success) {
        setApplicationsData(response.data?.data);
      }
    } catch (err) {
      console.log(err);
      alert("Error Fetching Data");
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className={styles.applicationsPage}>
      <div className={styles.container}>
        {/* Page Header */}
        <div className={styles.pageHeader}>
          <div>
            <span className={styles.sectionLabel}>YOUR WORKSPACE</span>
            <h1>My Applications</h1>
            <p>
              Keep track of your project applications and stay updated on your
              opportunities.
            </p>
          </div>

          <a href="/projects" className={styles.exploreBtn}>
            Explore Projects <span>→</span>
          </a>
        </div>

        {/* Statistics */}
        <div className={styles.statsGrid}>
          {stats.map((stat) => (
            <div className={styles.statCard} key={stat.label}>
              <div className={`${styles.statIcon} ${styles[stat.color]}`}>
                {stat.icon}
              </div>

              <div>
                <h2>{stat.value}</h2>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Applications Section */}
        <section className={styles.applicationsSection}>
          <div className={styles.sectionHeader}>
            <div>
              <h2>Your Applications</h2>
              <p>{filteredApplications.length} applications found</p>
            </div>

            <div className={styles.searchBox}>
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Filters */}
          <div className={styles.filterTabs}>
            {filters.map((filter) => (
              <button
                key={filter.value}
                className={
                  activeFilter === filter.value ? styles.activeFilter : ""
                }
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
                <span>
                  {filter.value === "all"
                    ? applications.length
                    : applications.filter((a) => a.status === filter.value)
                        .length}
                </span>
              </button>
            ))}
          </div>

          {/* Application Cards */}
          <div className={styles.applicationList}>
            {filteredApplications.length > 0 ? (
              filteredApplications.map((application) => (
                <article
                  className={styles.applicationCard}
                  key={application._id}
                >
                  <div className={styles.cardTop}>
                    <div className={styles.projectInfo}>
                      <span className={styles.category}>
                        {application.project.category}
                      </span>

                      <h3>{application.project.title}</h3>

                      <div className={styles.clientInfo}>
                        <div className={styles.clientAvatar}>
                          <span>
                            {application?.project?.client?.name
                              ?.charAt(0)
                              ?.toUpperCase()}
                          </span>
                        </div>

                        <span>{application?.project?.client?.name}</span>
                        <span className={styles.dot}>•</span>
                        <span>{application.appliedDate}</span>
                      </div>
                    </div>

                    <span
                      className={`${styles.status} ${styles[application.status]}`}
                    >
                      <span></span>
                      {getStatus(application.status)}
                    </span>
                  </div>

                  <p className={styles.proposalText}>
                    {application.proposalText}
                  </p>

                  <div className={styles.skills}>
                    {application?.project?.requiredSkills?.map(
                      (skill, index) => (
                        <span key={index}>{skill}</span>
                      ),
                    )}
                  </div>

                  <div className={styles.cardBottom}>
                    <div className={styles.bidDetails}>
                      <div>
                        <span>Your Bid</span>
                        <strong>₹{application.bidAmount}</strong>
                      </div>

                      <div>
                        <span>Project Budget</span>
                        <strong>₹{application.project.budget}</strong>
                      </div>

                      <div>
                        <span>Delivery Time</span>
                        <strong>{application.completeDays} Days</strong>
                      </div>
                    </div>

                    <button
                      className={styles.viewBtn}
                      onClick={() => setSelectedApplication(application)}
                    >
                      View Proposal <span>→</span>
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <div className={styles.emptyState}>
                <div>▤</div>
                <h3>No applications found</h3>
                <p>No applications match your current search or filter.</p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveFilter("all");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Proposal Modal */}
      {selectedApplication && (
        <div
          className={styles.modalOverlay}
          onClick={() => setSelectedApplication(null)}
        >
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div>
                <span className={styles.sectionLabel}>APPLICATION DETAILS</span>
                <h2>Your Proposal</h2>
              </div>

              <button
                onClick={() => setSelectedApplication(null)}
                className={styles.closeBtn}
              >
                ×
              </button>
            </div>

            <h3>{selectedApplication.project.title}</h3>

            <div className={styles.modalDetails}>
              <div>
                <span>Client</span>
                <strong>{selectedApplication?.project?.client?.name}</strong>
              </div>

              <div>
                <span>Your Bid</span>
                <strong>₹{selectedApplication.bidAmount}</strong>
              </div>

              <div>
                <span>Delivery</span>
                <strong>{selectedApplication.completeDays} Days</strong>
              </div>
            </div>

            <div className={styles.proposalContent}>
              <span>PROPOSAL DESCRIPTION</span>
              <p>{selectedApplication.proposalText}</p>
            </div>

            <div className={styles.modalFooter}>
              <span
                className={`${styles.status} ${
                  styles[selectedApplication.status]
                }`}
              >
                <span></span>
                {getStatus(selectedApplication.status)}
              </span>

              <button
                onClick={() => setSelectedApplication(null)}
                className={styles.viewBtn}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyApplications;
