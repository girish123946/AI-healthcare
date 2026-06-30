import { LinearProgress } from "@mui/material";
import "./ProgressCard.scss";

function ProgressCard() {
  return (
    <div className="progress-card">
      <h3>Profile Progress</h3>

      <h2>10% Complete</h2>

      <LinearProgress
        variant="determinate"
        value={10}
        sx={{
          height: 8,
          borderRadius: 10,
          marginTop: "15px",
          marginBottom: "15px",
          "& .MuiLinearProgress-bar": {
            backgroundColor: "#0F8C7A",
          },
        }}
      />

      <p>Estimated Time: 2-3 Minutes</p>
    </div>
  );
}

export default ProgressCard;