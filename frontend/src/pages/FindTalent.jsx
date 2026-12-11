import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  Star,
  ArrowUpRight,
  BriefcaseBusiness,
  Clock3,
  BadgeCheck,
} from "lucide-react";

import styles from "./FindTalent.module.css";
import api from "../api/api";

const categories = [
  "All Talent",
  "Web Development",
  "UI/UX Design",
  "Graphic Design",
  "Content Writing",
  "Digital Marketing",
];

const freelancers = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Full Stack Developer",
    location: "Lucknow, India",
    rating: 4.9,
    projects: 24,
    hourlyRate: "₹800/hr",
    bio: "I build scalable web applications using React, Node.js and MongoDB.",
    skills: ["React", "Node.js", "MongoDB", "Express"],
    initials: "AS",
    available: true,
  },
  {
    id: 2,
    name: "Priya Verma",
    role: "UI/UX Designer",
    location: "Delhi, India",
    rating: 5.0,
    projects: 18,
    hourlyRate: "₹700/hr",
    bio: "Creating clean, intuitive and user-friendly digital experiences.",
    skills: ["Figma", "UI Design", "Wireframing", "Prototyping"],
    initials: "PV",
    available: true,
  },
  {
    id: 3,
    name: "Rahul Mehta",
    role: "Frontend Developer",
    location: "Mumbai, India",
    rating: 4.8,
    projects: 31,
    hourlyRate: "₹650/hr",
    bio: "Specialized in responsive websites and modern frontend development.",
    skills: ["React", "JavaScript", "Tailwind CSS", "Next.js"],
    initials: "RM",
    available: false,
  },
  {
    id: 4,
    name: "Ananya Singh",
    role: "Graphic Designer",
    location: "Jaipur, India",
    rating: 4.9,
    projects: 16,
    hourlyRate: "₹500/hr",
    bio: "Helping brands communicate through thoughtful visual design.",
    skills: ["Photoshop", "Illustrator", "Branding", "Canva"],
    initials: "AS",
    available: true,
  },
];

function FindTalent() {
  const [freelancerData, setFreelancerData] = useState([]);
  const [loading, setLoading] = useState(false);

  async function getFreelancers() {
    setLoading(true);
    const response = await api.get("/freelancer");
    const data = response.data.data;
    console.log(data);
    setFreelancerData(data);
    setLoading(false);
  }

  function getProfileImageUrl(profilePicUrl) {
    const IMAGE_URL = `${import.meta.env.VITE_API_URL}/uploads/${profilePicUrl}`;
    return IMAGE_URL;
  }

  useEffect(() => {
    getFreelancers();
  }, []);

  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}>
          <section className={styles.hero}>
            <span className={styles.eyebrow}>FIND THE RIGHT PEOPLE</span>

            <h1>
              Find talent for your <span>next project.</span>
            </h1>

            <p>
              Discover skilled freelancers and connect with people who can bring
              your ideas to life.
            </p>

            <div className={styles.searchBox}>
              <Search size={19} />
              <input
                type="text"
                placeholder="Search by name, skill or expertise..."
              />
              <button type="button">Search</button>
            </div>

            <div className={styles.popularSearches}>
              <span>Popular:</span>
              <button>React Developer</button>
              <button>UI/UX Designer</button>
              <button>WordPress</button>
            </div>
          </section>

          <section className={styles.talentSection}>
            <div className={styles.sectionHeader}>
              <div>
                <h2>Explore talent</h2>
                <p>Find professionals for every kind of work.</p>
              </div>

              <span className={styles.resultCount}>
                {freelancerData.length} freelancers
              </span>
            </div>

            <div className={styles.filters}>
              {categories.map((category, index) => (
                <button
                  key={category}
                  className={`${styles.filterButton} ${
                    index === 0 ? styles.activeFilter : ""
                  }`}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>

            <div className={styles.freelancerList}>
              {freelancerData.map((freelancer) => (
                <article className={styles.freelancerCard} key={freelancer._id}>
                  <div className={styles.profileTop}>
                    <div className={styles.avatar}>
                      <img
                        src={getProfileImageUrl(freelancer.profilePic)}
                        alt={freelancer.user?.name + " 's profile image"}
                      />
                    </div>

                    <div className={styles.profileInfo}>
                      <div className={styles.nameRow}>
                        <h3>{freelancer.user?.name}</h3>
                        <BadgeCheck size={17} className={styles.verified} />
                      </div>

                      <p className={styles.role}>{freelancer.expertise}</p>

                      <div className={styles.location}>
                        <MapPin size={14} />
                        {freelancer.location || "N/A"}
                      </div>
                    </div>

                    <button
                      type="button"
                      className={styles.profileArrow}
                      aria-label="View freelancer"
                    >
                      <ArrowUpRight size={19} />
                    </button>
                  </div>

                  <p className={styles.bio}>{freelancer.bio}</p>

                  <div className={styles.skills}>
                    {freelancer.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                  <div className={styles.cardFooter}>
                    <div className={styles.stats}>
                      <span>
                        <BriefcaseBusiness size={15} />
                        {freelancer.projects?.length} projects
                      </span>

                      <span>
                        <BriefcaseBusiness size={15} />
                        Experience: {freelancer.experience}
                      </span>
                      
                    </div>

                    <div className={styles.actions}>
                      <strong>₹{freelancer.hourlyRate}/ hr</strong>
                      <Link
                        to={`/freelancer/${freelancer._id}`}
                        className={styles.viewButton}
                      >
                        View Profile
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default FindTalent;
