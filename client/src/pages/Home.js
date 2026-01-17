import aboutBg from "../assets/about-bg.jpeg";


function Home() {
  return (
   <div style={container}>
  <div style={overlay}></div>
  <div style={content}>

        <h1 style={heading}>ABOUT LEGACY</h1>

        <p style={text}>
          Legacy was created as a space for women to rediscover their direction,
          rebuild confidence, and create futures that feel secure, meaningful,
          and their own.
        </p>

        <p style={text}>
          Careers are rarely linear. Life changes—pauses, pivots,
          responsibilities, and reinvention—are part of the journey. Legacy
          exists to support women through these transitions, whether they’re
          returning to work, changing paths, or building something from the
          ground up.
        </p>

        <p style={text}>
          Here, growth isn’t rushed and success isn’t defined by a single
          outcome. We believe in thoughtful progress, informed decisions, and
          long-term stability.
        </p>
      </div>
    </div>
  );
}

const container = {
  minHeight: "100vh",
  backgroundImage: `url(${aboutBg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative",
  fontFamily: "'Cormorant Garamond', serif"
};


const content = {
  position: "relative",
  zIndex: 2,
  maxWidth: "850px",
  padding: "140px 80px",
  color: "#f3e8d1"
};


const heading = {
  fontSize: "32px",
  letterSpacing: "2px",
  marginBottom: "30px"
};

const text = {
  fontSize: "18px",
  lineHeight: "1.8",
  marginBottom: "25px"
};

const overlay = {
  position: "absolute",
  inset: 0,
  background: "rgba(0, 0, 0, 0.6)"
};


export default Home;
