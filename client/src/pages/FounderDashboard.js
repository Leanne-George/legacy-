import { useState } from "react";
import aboutBg from "../assets/about-bg.jpeg";

function FounderDashboard() {
  const [requests, setRequests] = useState([
    { id: "r1", mentee: "Ananya Patel", status: "pending" },
    { id: "r2", mentee: "Sneha Verma", status: "pending" }
  ]);

  const updateStatus = (id, newStatus) => {
    setRequests(
      requests.map((req) =>
        req.id === id ? { ...req, status: newStatus } : req
      )
    );
  };

  return (
    <div style={page}>
      <div style={overlay}></div>

      <div style={content}>
        <h1 style={heading}>Mentorship Requests</h1>
        <p style={subtext}>
          Review and manage mentorship requests from aspiring founders
        </p>

        <div style={grid}>
          {requests.map((req) => (
            <div key={req.id} style={card}>
              <h3 style={menteeName}>{req.mentee}</h3>

              {req.status === "pending" ? (
                <div style={actions}>
                  <button
                    style={acceptBtn}
                    onClick={() => updateStatus(req.id, "accepted")}
                  >
                    Accept
                  </button>

                  <button
                    style={rejectBtn}
                    onClick={() => updateStatus(req.id, "rejected")}
                  >
                    Reject
                  </button>
                </div>
              ) : (
                <p style={status(req.status)}>
                  {req.status.toUpperCase()}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===== STYLES ===== */

const page = {
  minHeight: "100vh",
  backgroundImage: `url(${aboutBg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative",
  fontFamily: "'Cormorant Garamond', serif",
  color: "#f3e8d1"
};

const overlay = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.6)"
};

const content = {
  position: "relative",
  zIndex: 2,
  padding: "140px 90px"
};

const heading = {
  fontSize: "36px",
  letterSpacing: "2px",
  marginBottom: "10px"
};

const subtext = {
  fontSize: "18px",
  marginBottom: "60px",
  maxWidth: "700px",
  opacity: 0.85
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: "40px"
};

const card = {
  background: "rgba(255,255,255,0.08)",
  borderRadius: "20px",
  padding: "30px",
  textAlign: "center"
};

const menteeName = {
  fontSize: "20px",
  marginBottom: "25px"
};

const actions = {
  display: "flex",
  justifyContent: "center",
  gap: "20px"
};

const acceptBtn = {
  padding: "10px 24px",
  backgroundColor: "#4CAF50",
  border: "none",
  color: "#fff",
  cursor: "pointer",
  letterSpacing: "1px"
};

const rejectBtn = {
  padding: "10px 24px",
  backgroundColor: "#b03a2e",
  border: "none",
  color: "#fff",
  cursor: "pointer",
  letterSpacing: "1px"
};

const status = (value) => ({
  fontSize: "14px",
  letterSpacing: "1px",
  color: value === "accepted" ? "#9fff9f" : "#ff9f9f"
});

export default FounderDashboard;
