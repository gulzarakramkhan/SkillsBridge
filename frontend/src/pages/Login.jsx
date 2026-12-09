import { useState } from "react";
import styles from "./Login.module.css";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useUser();
  const [data, setData] = useState({
    email: "",
    password: "",
  });
const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;
    setData({ ...data, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const response = await login(data);
    if (response.success) {
      alert("Login Successfully");
      navigate("/find-work")
    } else {
      alert(response.message);
    }
  }
  return (
    <div className={styles.loginPage}>
      {/* Left Panel */}
      <div className={styles.leftPanel}>
        <div className={styles.leftContent}>
          <div className={styles.illustration}>
            <div className={styles.imageWrapper}>
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
                alt="Workora professionals"
              />
            </div>

            <div className={styles.floatingCard}>
              <span className={styles.cardIcon}>✓</span>

              <div>
                <h4>Great Work Starts Here</h4>
                <p>Connect with amazing people.</p>
              </div>
            </div>
          </div>

          <div className={styles.leftText}>
            <h1>
              Welcome Back.
              <br />
              Let's Get <span>Things Done.</span>
            </h1>

            <p>
              Your next opportunity is just one login away. Continue building,
              collaborating and growing with SkillsBridge.
            </p>
          </div>

          <div className={styles.leftFooter}>
            <span>10K+ Freelancers</span>
            <span>•</span>
            <span>5K+ Projects</span>
            <span>•</span>
            <span>98% Satisfaction</span>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className={styles.rightPanel}>
        <div className={styles.formContainer}>
          <div className={styles.topText}>
            <p>
              Don't have an account?
              <a href="/register"> Sign up</a>
            </p>
          </div>

          <div className={styles.formHeader}>
            <span className={styles.formBadge}>WELCOME BACK</span>

            <h2>Log in to SkillsBridge</h2>

            <p>Enter your credentials to access your account.</p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className={styles.formGroup}>
              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                name="email"
                value={data.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>

            {/* Password */}
            <div className={styles.formGroup}>
              <div className={styles.passwordLabel}>
                <label htmlFor="password">Password</label>
              </div>

              <div className={styles.passwordWrapper}>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={data.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />

                <button type="button" className={styles.showPassword}>
                  Show
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button type="submit" className={styles.submitBtn}>
              Log In
            </button>
          </form>

          <p className={styles.bottomText}>
            By continuing, you agree to SkillsBridge's Terms of Service and
            Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
