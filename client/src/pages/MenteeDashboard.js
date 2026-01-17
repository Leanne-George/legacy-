import aboutBg from "../assets/about-bg.jpeg";
import { useNavigate } from "react-router-dom";

function MenteeDashboard() {
  const navigate = useNavigate();

  const founders = [
    { id: "f1", name: "Aditi Sharma", expertise: "FinTech Founder" },
    { id: "f2", name: "Meera Iyer", expertise: "HealthTech Entrepreneur" },
    { id: "f3", name: "Riya Kapoor", expertise: "Startup Legal Advisor" }
  ];

  return (
    <div style={page}>
      <div style={overlay}></div>

      <div style={content}>
        <h1 style={heading}>Community</h1>
        <p style={subtext}>
          Connect with experienced women founders and explore mentorship
          opportunities
        </p>

        <div style={grid}>
          {founders.map((founder) => (
            <div
              key={founder.id}
              style={card}
              onClick={() => navigate(`/founder/${founder.id}`)}
            >
              <div style={avatar}></div>

              <h3 style={name}>{founder.name}</h3>
              <p style={expertise}>{founder.expertise}</p>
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
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "40px"
};

const card = {
  background: "rgba(255,255,255,0.08)",
  borderRadius: "20px",
  padding: "30px",
  textAlign: "center",
  cursor: "pointer",
  transition: "transform 0.2s ease"
};

const avatar = {
  width: "120px",
  height: "120px",
  borderRadius: "50%",
  backgroundColor: "#8b6f47",
  margin: "0 auto 20px"
};

const name = {
  fontSize: "20px",
  marginBottom: "5px"
};

const expertise = {
  fontSize: "16px",
  opacity: 0.8
};

export default MenteeDashboard;
