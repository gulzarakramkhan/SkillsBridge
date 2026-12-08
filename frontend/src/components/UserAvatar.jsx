import { useEffect, useState } from "react";
import styles from "./UserAvatar.module.css";

function UserAvatar() {
  const [isShowModel, setIsShowModel] = useState(false);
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
              <li>A</li>
              <li>B</li>
              <li>C</li>
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default UserAvatar;
