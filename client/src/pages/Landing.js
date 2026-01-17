import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import heroImage from "../assets/hero.jpeg";
import aboutBg from "../assets/about-bg.jpeg";
import discoverBg from "../assets/discover-bg.jpeg";

function Landing() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/home") {
      const section = document.getElementById("about");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  return (
    <div style={{ paddingTop: "90px" }}>
      {/* HERO SECTION */}
      <section style={heroSection}>
        <div style={heroOverlay}></div>

        <div style={heroContent}>
          <h1 style={heroTitle}>CARVE YOUR OWN LEGEND</h1>

          <p style={heroSubtitle}>
            Empowering Women to Ignite their Career.
          </p>

          <a href="#about" style={heroButton}>
            GET STARTED
          </a>
        </div>
      </section>

      {/* ABOUT LEGACY SECTION */}
      <section id="about" style={aboutSection}>
        <div style={aboutOverlay}></div>

        <div style={aboutContent}>
          <h1 style={aboutHeading}>ABOUT LEGACY</h1>

          <p style={aboutText}>
            Legacy was created as a space for women to rediscover their direction,
            rebuild confidence, and create futures that feel secure, meaningful,
            and their own.
          </p>

          <p style={aboutText}>
            Careers are rarely linear. Life changes—pauses, pivots,
            responsibilities, and reinvention—are part of the journey. Legacy
            exists to support women through these transitions, whether they’re
            returning to work, changing paths, or building something from the
            ground up.
          </p>

          <p style={aboutText}>
            Here, growth isn’t rushed and success isn’t defined by a single
            outcome. We believe in thoughtful progress, informed decisions, and
            long-term stability.
          </p>
        </div>
      </section>

      {/* DISCOVER SECTION */}
      <section id="discover" style={discoverSection}>
        <div style={discoverOverlay}></div>

        <div style={{ position: "relative", zIndex: 2 }}>
          <h1 style={discoverHeading}>DISCOVER YOUR CAREER PATH</h1>

          <div style={discoverGrid}>
            <div style={discoverCard}>
              <h3>Real-World Expertise</h3>
              <p>
                Learn from professionals, founders, and industry experts who
                share practical insight based on real experience.
              </p>
            </div>

            <div style={discoverCard}>
              <h3>Room to Build</h3>
              <p>
                From early ideas to long-term plans, Legacy supports women who
                want to build sustainable careers—or ventures—at their own pace.
              </p>
            </div>

            <div style={discoverCard}>
              <h3>Supportive Community</h3>
              <p>
                Connect with women navigating similar journeys and grow in a
                space built on trust and support.
              </p>
            </div>

            <div style={discoverCard}>
              <h3>Practical Learning</h3>
              <p>
                Curated content covering careers, startups, and professional
                skills—clear and actionable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONNECT WITH EXPERTS */}
      <section id="experts" style={expertsSection}>
        <div style={expertsOverlay}></div>

        <div style={{ position: "relative", zIndex: 2 }}>
          <h1 style={expertsHeading}>
            CONNECT WITH INDUSTRY EXPERTS IN YOUR FIELD
          </h1>

          <p style={expertsText}>
            Learn directly from women who’ve built, led, and sustained meaningful
            careers.
          </p>

          <div style={expertsGrid}>
            <div style={expertCard}>
              <div style={expertImage}></div>
              <p>Founder Name</p>
            </div>

            <div style={expertCard}>
              <div style={expertImage}></div>
              <p>Founder Name</p>
            </div>

            <div style={expertCard}>
              <div style={expertImage}></div>
              <p>Founder Name</p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="cta" style={ctaSection}>
        <div style={ctaOverlay}></div>

        <div style={ctaContent}>
          <h1 style={ctaHeading}>
            WHAT YOU BUILD TODAY BECOMES WHAT
            <br />
            LASTS TOMORROW.
          </h1>

          <a href="/login" style={ctaButton}>
            JOIN NOW
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={footer}>
        <div style={footerLeft}>
          <h2>Join Us</h2>
        </div>

        <div style={footerRight}>
          <p>ABOUT</p>
          <p>CONTACT</p>
          <p>PRIVACY</p>
          <p>SOCIAL LINKS</p>
        </div>
      </footer>
    </div>
  );
}

/* ===== STYLES ===== */

const heroSection = {
  height: "100vh",
  backgroundImage: `url(${heroImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative"
};

const heroOverlay = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.55)"
};

const heroContent = {
  position: "relative",
  zIndex: 2,
  padding: "220px 90px",
  maxWidth: "750px",
  color: "#f3e8d1",
  fontFamily: "'Cormorant Garamond', serif"
};

const heroTitle = {
  fontSize: "52px",
  letterSpacing: "2px",
  marginBottom: "20px"
};

const heroSubtitle = {
  fontSize: "18px",
  marginBottom: "40px"
};

const heroButton = {
  padding: "12px 34px",
  backgroundColor: "#8b4a1b",
  color: "#fff",
  textDecoration: "none",
  letterSpacing: "1px"
};

const aboutSection = {
  minHeight: "100vh",
  backgroundImage: `url(${aboutBg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative"
};

const aboutOverlay = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.6)"
};

const aboutContent = {
  position: "relative",
  zIndex: 2,
  maxWidth: "850px",
  padding: "160px 90px",
  color: "#f3e8d1",
  fontFamily: "'Cormorant Garamond', serif"
};

const aboutHeading = {
  fontSize: "32px",
  letterSpacing: "2px",
  marginBottom: "30px"
};

const aboutText = {
  fontSize: "18px",
  lineHeight: "1.9",
  marginBottom: "25px"
};

const discoverSection = {
  minHeight: "100vh",
  padding: "140px 90px",
  backgroundImage: `url(${discoverBg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative",
  color: "#f3e8d1",
  fontFamily: "'Cormorant Garamond', serif"
};

const discoverOverlay = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.55)"
};

const discoverHeading = {
  fontSize: "36px",
  letterSpacing: "2px",
  marginBottom: "60px"
};

const discoverGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "40px"
};

const discoverCard = {
  background: "rgba(255,255,255,0.08)",
  padding: "30px",
  borderRadius: "16px"
};

const expertsSection = {
  minHeight: "100vh",
  padding: "140px 90px",
  backgroundImage: `url(${aboutBg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative",
  color: "#f3e8d1"
};

const expertsOverlay = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.55)"
};

const expertsHeading = {
  fontSize: "34px",
  letterSpacing: "2px",
  marginBottom: "25px",
  maxWidth: "900px",
  color: "#f3e8d1",
  fontFamily: "'Cormorant Garamond', serif"
};


const expertsText = {
  fontSize: "18px",
  maxWidth: "900px",
  marginBottom: "60px"
};

const expertsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "40px"
};

const expertCard = {
  background: "rgba(255,255,255,0.1)",
  padding: "30px",
  borderRadius: "20px",
  textAlign: "center"
};

const expertImage = {
  width: "140px",
  height: "140px",
  borderRadius: "50%",
  backgroundColor: "#8b6f47",
  margin: "0 auto 20px"
};

const ctaSection = {
  height: "100vh",
  backgroundImage: `url(${aboutBg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center"
};

const ctaOverlay = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.6)"
};

const ctaContent = {
  position: "relative",
  zIndex: 2
};

const ctaHeading = {
  fontSize: "38px",
  letterSpacing: "2px",
  marginBottom: "40px",
  lineHeight: "1.4",
  color: "#f3e8d1",                     // 🔑 makes text white
  fontFamily: "'Cormorant Garamond', serif" // 🔑 same as About
};

const ctaButton = {
  padding: "14px 40px",
  backgroundColor: "#8b4a1b",
  color: "#f3e8d1",
  textDecoration: "none",
  fontSize: "16px",
  letterSpacing: "1px",
  fontFamily: "'Cormorant Garamond', serif"
};

const footer = {
  backgroundColor: "#1a1f24",
  color: "#f3e8d1",
  padding: "60px 90px",
  display: "flex",
  justifyContent: "space-between"
};

const footerLeft = {
  fontSize: "24px"
};

const footerRight = {
  textAlign: "right",
  lineHeight: "2",
  fontSize: "14px"
};

export default Landing;