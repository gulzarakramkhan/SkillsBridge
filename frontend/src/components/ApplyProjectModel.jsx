import { X } from "lucide-react";
import styles from "./ApplyProjectModel.module.css";
import { useState } from "react";
import api from "../api/api";

function ApplyProjectModel({ projectId, setIsModelOpen }) {
  const [applyProjectData, setApplyProjectData] = useState({
    bidAmount: "",
    completeDays: "",
    proposalText: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setApplyProjectData({ ...applyProjectData, [name]: value });
  }

  async function handleSubmit(e) {
    try {
      e.preventDefault();
      const response = await api.post("/projects/apply", {
        projectId,
        ...applyProjectData,
      });
      if (response.data?.success) {
        alert("Project Applied Succssfully");
      }
    } catch (err) {
      console.log(err);
    }
  }

  function handleModelClose() {
    setIsModelOpen(false);
  }

  return (
    <div className={styles.overlay}>
      <form action="" onSubmit={handleSubmit}>
        <div className={styles.formHeader}>
          <h1>Apply For Project</h1>
          <X onClick={handleModelClose} className={styles.crossButton} />
        </div>

        <div className={styles.modelBody}>
          <div className={styles.modelRow}>
            <label htmlFor="bidAmount">Bid Amount</label>
            <input
              type="number"
              id="bidAmount"
              name="bidAmount"
              value={applyProjectData.bidAmount}
              onChange={handleChange}
              placeholder="E.g. 50000"
            />
          </div>

          <div className={styles.modelRow}>
            <label htmlFor="completeDays">Completed Days</label>
            <input
              type="number"
              id="completeDays"
              name="completeDays"
              value={applyProjectData.completeDays}
              onChange={handleChange}
              placeholder="E.g. 5"
            />
          </div>

          <div className={styles.modelRow}>
            <label htmlFor="proposalText">Proposal Text</label>
            <textarea
              name="proposalText"
              value={applyProjectData.proposalText}
              onChange={handleChange}
              id="proposalText"
              placeholder="Enter why you are most suitable for this project..."
            ></textarea>
          </div>
        </div>

        <button className={styles.saveProject} type="submit">
          Apply
        </button>
      </form>
    </div>
  );
}

export default ApplyProjectModel;
