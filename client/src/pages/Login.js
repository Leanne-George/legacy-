import aboutBg from "../assets/about-bg.jpeg";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const loginAsMentee = () => {
    localStorage.setItem("role", "mentee");
    localStorage.setItem("userId", "mentee123"); // mock ID
    navigate("/mentee");
  };

  const loginAsFounder = () => {
    localStorage.setItem("role", "founder");
    localStorage.setItem("userId", "founder456"); // mock ID
    navigate("/founder-dashboard");
  };

  return (
    <div style={loginPage}>
      <div style={overlay}></div>

      <div style={content}>
        <h1 style={heading}>Join Legacy</h1>

        <p style={subtext}>
          Select how you want to continue
        </p>

        <div style={buttonGroup}>
          <button style={button} onClick={loginAsMentee}>
            Login as Mentee
          </button>

          <button style={button} onClick={loginAsFounder}>
            Login as Founder
          </button>
        </div>

        <p style={note}>
          Authentication will be enabled in future versions.
        </p>
      </div>
    </div>
  );
}

/* STYLES */

const loginPage = {
  minHeight: "100vh",
  backgroundImage: `url(${aboutBg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  color: "#f3e8d1",
  fontFamily: "'Cormorant Garamond', serif",
  textAlign: "center"
};

const overlay = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.65)"
};

const content = {
  position: "relative",
  zIndex: 2
};

const heading = {
  fontSize: "42px",
  letterSpacing: "2px",
  marginBottom: "10px"
};

const subtext = {
  fontSize: "18px",
  marginBottom: "40px",
  opacity: 0.85
};

const buttonGroup = {
  display: "flex",
  gap: "30px",
  justifyContent: "center"
};

const button = {
  padding: "14px 36px",
  backgroundColor: "#8b4a1b",
  border: "none",
  color: "#fff",
  fontSize: "16px",
  letterSpacing: "1px",
  cursor: "pointer"
};

const note = {
  marginTop: "40px",
  fontSize: "14px",
  opacity: 0.6
};

export default Login;
