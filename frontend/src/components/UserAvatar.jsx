import { useEffect, useState } from "react";
import styles from "./UserAvatar.module.css";
import { useUser } from "../context/UserContext";
import { Link, useNavigate } from "react-router-dom";
function UserAvatar() {
  const { user, logout } = useUser();
  const [isShowModel, setIsShowModel] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    function toggleShowModel() {
      setIsShowModel(false);
    }
    document.addEventListener("click", toggleShowModel);
    return () => {
      document.removeEventListener("click", toggleShowModel);
    };
  }, []);

  return (
    <>
      <div className={styles.container}>
        <div
          className={styles.imageContainer}
          onClick={(e) => {
            e.stopPropagation();
            setIsShowModel(!isShowModel);
          }}
        >
          <img
            src="https://static.vecteezy.com/system/resources/previews/019/879/186/large_2x/user-icon-on-transparent-background-free-png.png"
            alt=""
          />
        </div>

        {isShowModel && (
          <div className={styles.model}>
            <h3>Welcome user1</h3>
            <ul>
              {user?.role == "client" ? (
                <li>
                  <Link to="/my-projects">My Projects</Link>
                </li>
              ) : (
                <li>
                  <Link to="/my-applications">My Applications</Link>
                </li>
              )}

              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                Logout
              </button>
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default UserAvatar;
