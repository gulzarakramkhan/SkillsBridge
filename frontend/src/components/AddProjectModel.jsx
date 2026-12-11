import { X } from "lucide-react";
import styles from "./AddProjectModel.module.css";
function AddProjectModel() {
  return (
    <div className={styles.overlay}>
      <form action="">
        {/* Form Header */}
        <div className={styles.formHeader}>
          <h1>Add Project</h1>
          <X />
        </div>

        {/* Form Body */}
        <div className={styles.modelBody}>
          <div className={styles.modelRow}>
            <label htmlFor="">Title</label>
            <input type="text" />
          </div>

          <div className={styles.modelRow}>
            <label htmlFor="">Title</label>
            <input type="text" />
          </div>

          <div className={styles.modelRow}>
            <label htmlFor="">Title</label>
            <input type="text" />
          </div>

          <div className={styles.modelRow}>
            <label htmlFor="">Title</label>
            <input type="text" />
          </div>

          <div className={styles.modelRow}>
            <label htmlFor="">Title</label>
            <input type="text" />
          </div>

          <div className={styles.modelRow}>
            <label htmlFor="">Title</label>
            <input type="text" />
          </div>
        </div>

        {/* Save Model Button */}
        <button className={styles.saveProject} type="submit">
          Save Project
        </button>
      </form>
    </div>
  );
}

export default AddProjectModel;
