import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={nav}>
      <div style={logo}>Legacy</div>

      <div style={menu}>
        <Link style={link} to="/home">HOME</Link>
        <Link style={link} to="/startup">STARTUPS</Link>
        <Link style={link} to="/portfolio">PORTFOLIO</Link>
        <Link style={link} to="/community">COMMUNITY</Link>
      </div>
    </div>
  );
}

const nav = {
  position: "fixed",        // 🔑 makes it stay while scrolling
  top: 0,
  left: 0,
  width: "100%",
  padding: "25px 70px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  color: "#f3e8d1",
  zIndex: 1000,             // 🔑 stays above all sections
 background: "rgba(0, 0, 0, 0.6)", // subtle dark bg
  backdropFilter: "blur(6px)"       // glass effect (premium)
};

const logo = {
  fontFamily: "'Great Vibes', cursive",
  fontSize: "34px"
};

const menu = {
  display: "flex",
  gap: "35px",
  fontFamily: "'Cormorant Garamond', serif",
  letterSpacing: "2px",
  fontSize: "14px"
};

const link = {
  color: "#f3e8d1",
  textDecoration: "none"
};

export default Navbar;
