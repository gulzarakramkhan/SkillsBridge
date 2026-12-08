import styles from "./Header.module.css";
import { useUser } from "../context/UserContext";
import { Link } from "react-router-dom";
import UserAvatar from "./UserAvatar";

const Header = () => {
  const { user } = useUser();
  return (
    <header className={styles.header}>
      {/* Logo */}
      <Link to="/" className={styles.logo}>
        <span className={styles.logoIcon}>S</span>
        <span className={styles.logoText}>SkillsBridge</span>
      </Link>

      {/* Navigation */}
      <nav className={styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/find-work">Find Work</Link>
        <Link to="/find-talent">Find Talent</Link>
        <Link to="/how-it-works">How it Works</Link>
      </nav>

      {/* Auth Buttons */}
      <div className={styles.actions}>
        {user ? (
          <UserAvatar />
        ) : (
          <>
            <Link to="/login" className={styles.loginBtn}>
              Log In
            </Link>

            <Link to="/register" className={styles.signupBtn}>
              Sign Up
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
