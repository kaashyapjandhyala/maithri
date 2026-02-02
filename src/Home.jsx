import { Canvas } from "@react-three/fiber";
import Service3DAccent from "./three/Service3DAccent";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={styles.app}>
      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.logo}>Maithri</div>
      <nav style={styles.nav}>
  <Link style={styles.navLink} to="/">Home</Link>
  <Link style={styles.navLink} to="/services">Services</Link>
  <a style={styles.navLink} href="#product">Our Product</a>
  <a style={styles.navLink} href="#contact">Contact</a>
</nav>
      </header>

      {/* HERO / COMPANY INTRO */}
      {/* HERO / COMPANY INTRO */}
<section style={styles.hero}>
  <div style={styles.heroBgAnimation} />

  <div style={styles.heroContent}>
    <h1 style={styles.heroTitle}>
      Building Intelligent Digital Experiences
    </h1>

    <p style={styles.heroText}>
      We are a technology-driven company focused on designing and
      developing digital products that are scalable, intuitive, and
      deeply aligned with human needs.
    </p>

    <p style={styles.heroSubText}>
      From modern web platforms and mobile applications to data-driven
      analytics systems, we help organizations transform ideas into
      reliable digital solutions that grow with their vision.
    </p>
  </div>
</section>


      {/* SERVICES */}
      {/* SERVICES */}
<section id="services" style={styles.section}>
  <h2 style={styles.sectionTitle1}>Our Services</h2>

  {/* 3D ACCENT (BACKGROUND ONLY) */}
  <div style={{ height: 0, marginBottom: 60 }}>
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1} />

      <Service3DAccent position={[-2, 0, 0]} />
      <Service3DAccent position={[0, 0, 0]} />
      <Service3DAccent position={[2, 0, 0]} />
    </Canvas>
  </div>

  {/* SERVICE CARDS */}
  <div style={styles.cards}>
    {services.map((service, i) => (
      <div
        key={i}
        style={styles.card}
        onMouseEnter={e => {
          e.currentTarget.style.transform = "translateY(-12px) scale(1.03)";
          e.currentTarget.style.boxShadow =
            "0 20px 40px rgba(79,195,247,0.15)";
          e.currentTarget.style.border =
            "1px solid rgba(79,195,247,0.5)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = "none";
          e.currentTarget.style.boxShadow = "none";
          e.currentTarget.style.border =
            "1px solid rgba(79,195,247,0.2)";
        }}
      >
        <h3 style={{ marginBottom: 12 }}>{service.title}</h3>
        <p style={{ color: "#cbd5e1", lineHeight: 1.6 }}>
          {service.text}
        </p>
      </div>
    ))}
  </div>
</section>
<section style={styles.sectionAlt}>
  <h2 style={styles.sectionTitle}>How We Work</h2>

  <div style={styles.cards}>
    <div style={styles.card}{...handleCardHover}>
      <h3>Understanding the Problem</h3>
      <p>
        We start by deeply understanding your business goals, users,
        and challenges. This ensures that every solution we build
        aligns with real-world needs.
      </p>
    </div>

    <div style={styles.card}{...handleCardHover}>
      <h3>Design & Architecture</h3>
      <p>
        Our team designs clean user experiences and scalable system
        architectures that are built to grow and adapt over time.
      </p>
    </div>

    <div style={styles.card}{...handleCardHover}>
      <h3>Build, Test & Evolve</h3>
      <p>
        We develop, test, and continuously refine products to ensure
        performance, reliability, and long-term success.
      </p>
    </div>
  </div>
</section>
<section style={styles.section}>
  <h2 style={styles.sectionTitle}>Why Choose Us</h2>

  <div style={styles.cards}>
    <div style={styles.card}{...handleCardHover}>
      <h3>Human-Centric Approach</h3>
      <p>
        We prioritize usability, clarity, and emotional connection
        in every digital experience we create.
      </p>
    </div>

    <div style={styles.card}{...handleCardHover}>
      <h3>Scalable & Secure Solutions</h3>
      <p>
        Our systems are built with scalability and security at their
        core, ensuring long-term reliability.
      </p>
    </div>

    <div style={styles.card}{...handleCardHover}>
      <h3>Future-Ready Technology</h3>
      <p>
        We adopt modern tools and architectures to ensure your product
        remains relevant in a fast-evolving digital landscape.
      </p>
    </div>
  </div>
</section>



      {/* MAITHRI PRODUCT */}
      <section id="product" style={styles.sectionAlt}>
        <h2 style={styles.sectionTitle}>Maithri</h2>
        <p style={styles.sectionText}>
          Maithri is an AI-powered platform built with a human-first
          philosophy. It focuses on understanding emotions, behaviors,
          and engagement patterns to deliver intelligent support and
          personalized experiences.
          <br /><br />
          By blending artificial intelligence with empathetic design,
          Maithri aims to create digital spaces where users feel
          understood, supported, and connected.
        </p>
      </section>

      {/* CONTACT FORM */}
      <section id="contact" style={styles.sectionform}>
        <h2 style={styles.sectionTitle}>Let’s Work Together</h2>

        <div style={styles.form}>
          <input style={styles.input} placeholder="Name of Organization" />
          <input style={styles.input} placeholder="Type of Organization" />
          <input style={styles.input} placeholder="Contact Number" />
          <button style={styles.button}>Submit</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <p>Email: maithri104@gmail.com</p>
        <p>Phone: +91 XXXXX XXXXX</p>
        <p>Location: India</p>
      </footer>
    </div>
  );
}

/* ================= STYLES ================= */
const handleCardHover = {
  onMouseEnter: (e) => {
    e.currentTarget.style.transform = "translateY(-12px) scale(1.03)";
    e.currentTarget.style.boxShadow =
      "0 20px 40px rgba(79,195,247,0.15)";
    e.currentTarget.style.border =
      "1px solid rgba(79,195,247,0.5)";
  },
  onMouseLeave: (e) => {
    e.currentTarget.style.transform = "none";
    e.currentTarget.style.boxShadow = "none";
    e.currentTarget.style.border =
      "1px solid rgba(79,195,247,0.2)";
  },
};

const services = [
  {
    title: "Web Designing & Development",
    text:
      "We create modern, responsive websites that communicate your brand clearly, perform efficiently, and provide seamless experiences across all devices.",
  },
  {
    title: "Mobile Application Development",
    text:
      "We build scalable, secure mobile applications with a strong focus on performance, usability, and long-term growth.",
  },
  {
    title: "Analytics & Data Solutions",
    text:
      "We design analytics platforms and dashboards that transform raw data into actionable insights for confident decision-making.",
  },
];

const styles = {
  app: {
    minHeight: "100vh",
    backgroundColor: "#05070a",
    color: "#ffffff",
    fontFamily: "Inter, system-ui, sans-serif",
    position: "relative",
  },

  header: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 60px",
    background: "rgba(5,7,10,0.8)",
    backdropFilter: "blur(10px)",
  },

  logo: {
    fontSize: 22,
    fontWeight: 700,
    color: "#4fc3f7",
    letterSpacing: "1px",
  },

  nav: {
    display: "flex",
    gap: 30,
  },

  navLink: {
    color: "#cbd5e1",
    textDecoration: "none",
    fontSize: 15,
  },

 hero: {
  minHeight: "100vh",
  position: "relative",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  padding: "0 20px",
  overflow: "hidden",
},

heroBgAnimation: {
  position: "absolute",
  inset: 0,
  background:
    "radial-gradient(circle at 20% 20%, rgba(79,195,247,0.12), transparent 40%)," +
    "radial-gradient(circle at 80% 80%, rgba(79,195,247,0.08), transparent 40%)," +
    "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.04), transparent 60%)",
  animation: "floatBg 12s ease-in-out infinite alternate",
  zIndex: 0,
},

heroContent: {
  position: "relative",
  zIndex: 1,
  maxWidth: 900,
},
heroSubText: {
  fontSize: 16,
  marginTop: 20,
  color: "#94a3b8",
  lineHeight: 1.7,
},
  heroTitle: {
    fontSize: 48,
    maxWidth: 900,
    lineHeight: 1.2,
    marginBottom: 20,
  },

  heroText: {
    fontSize: 16,
  marginTop: 20,
  color: "#94a3b8",
  lineHeight: 1.7,
  },

  section: {
    padding: "1px 80px",
  },
  sectionform: {
    padding: "0px 550px",
  },
 
  sectionAlt: {
    padding: "100px 80px",
    background: "rgba(255,255,255,0.02)",
  },

  sectionTitle: {
    fontSize: 36,
    marginBottom: 40,
    color: "#4fc3f7",
    textAlign: "center",
  },
  sectionTitle1: {
    fontSize: 36,
    marginBottom: 60,
    color: "#4fc3f7",
    textAlign: "center",
  },

  sectionText: {
    maxWidth: 900,
    fontSize: 18,
    lineHeight: 1.5,
    color: "#cbd5e1",
    textAlign: "center",
    padding: "0 300px",
  },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 30,
  },

  card: {
  background: "rgba(255,255,255,0.04)",
  padding: 30,
  borderRadius: 16,
  border: "1px solid rgba(79,195,247,0.2)",
  transition: "all 0.35s ease",
  cursor: "pointer",
  position: "relative",
},
  form: {
    maxWidth: 800,
    display: "flex",
    flexDirection: "column",
    gap: 16,
    padding:"10px 10px"
  },

  input: {
    padding: 14,
    borderRadius: 8,
    border: "1px solid rgba(79,195,247,0.3)",
    background: "transparent",
    color: "#fff",
    fontSize: 14,
  },

  button: {
    marginTop: 10,
    padding: 14,
    borderRadius: 8,
    border: "none",
    background: "#4fc3f7",
    color: "#05070a",
    fontWeight: 600,
    cursor: "pointer",
  },

  footer: {
    padding: "10px",
    textAlign: "center",
    fontSize: 14,
    color: "#94a3b8",
  },
};
