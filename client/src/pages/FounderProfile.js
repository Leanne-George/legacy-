import { useParams } from "react-router-dom";
import { useState } from "react";
import aboutBg from "../assets/about-bg.jpeg";

const founders = {
  f1: {
    name: "Aditi Sharma",
    expertise: "FinTech Founder",
    bio: "Founder of a digital payments startup with 8+ years of experience scaling fintech products across India."
  },
  f2: {
    name: "Meera Iyer",
    expertise: "HealthTech Entrepreneur",
    bio: "Built and exited a women-focused health platform. Passionate about mentorship and sustainable growth."
  },
  f3: {
    name: "Riya Kapoor",
    expertise: "Startup Legal Advisor",
    bio: "Legal advisor for early-stage startups specializing in compliance, fundraising, and IP protection."
  }
};

function FounderProfile() {
  const { id } = useParams();
  const [requested, setRequested] = useState(false);

  const founder = founders[id];

  if (!founder) return null;

  return (
    <div style={page}>
      <div style={overlay}></div>

      <div style={content}>
        <div style={avatar}></div>

        <h1 style={name}>{founder.name}</h1>
        <p style={expertise}>{founder.expertise}</p>

        <p style={bio}>{founder.bio}</p>

        {requested ? (
          <p style={status}>Mentorship request sent</p>
        ) : (
          <button style={button} onClick={() => setRequested(true)}>
            Request Mentorship
          </button>
        )}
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
  background: "rgba(0,0,0,0.65)"
};

const content = {
  position: "relative",
  zIndex: 2,
  maxWidth: "700px",
  padding: "160px 90px"
};

const avatar = {
  width: "160px",
  height: "160px",
  borderRadius: "50%",
  backgroundColor: "#8b6f47",
  marginBottom: "30px"
};

const name = {
  fontSize: "32px",
  letterSpacing: "2px",
  marginBottom: "10px"
};

const expertise = {
  fontSize: "18px",
  marginBottom: "30px",
  opacity: 0.85
};

const bio = {
  fontSize: "18px",
  lineHeight: "1.8",
  marginBottom: "40px"
};

const button = {
  padding: "14px 36px",
  backgroundColor: "#8b4a1b",
  border: "none",
  color: "#f3e8d1",
  fontSize: "16px",
  letterSpacing: "1px",
  cursor: "pointer"
};

const status = {
  fontSize: "16px",
  color: "#b5ffb5",
  letterSpacing: "1px"
};

export default FounderProfile;
