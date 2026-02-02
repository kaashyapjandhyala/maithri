import { Link } from "react-router-dom";

export default function ServicesPage() {
  return (
    <div style={styles.page}>
        <Link to="/" style={styles.backLink}>
  ← Back to Home
</Link>

      {/* HERO */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Our Services</h1>
        <p style={styles.heroText}>
          We offer end-to-end digital solutions designed to scale with
          your business and adapt to real-world needs.
        </p>
      </section>

      {/* WEB DESIGN */}
      <ServiceBlock
        title="Web Designing & Development"
        description="We design and develop modern, responsive websites that combine aesthetics, performance, and usability. Our web solutions are optimized for speed, scalability, and long-term growth."
        points={[
          "Responsive & mobile-first design",
          "High-performance architecture",
          "SEO & accessibility friendly",
          "Scalable frontend systems",
        ]}
      />

      {/* MOBILE APPS */}
      <ServiceBlock
        title="Mobile Application Development"
        description="Our mobile applications are built for real users. We focus on smooth performance, secure data handling, and intuitive user experiences across platforms."
        points={[
          "Android & cross-platform apps",
          "Secure backend integration",
          "Optimized performance",
          "Future-ready architecture",
        ]}
        reverse
      />

      {/* ANALYTICS */}
      <ServiceBlock
        title="Analytics & Data Solutions"
        description="We transform complex data into meaningful insights through dashboards and analytics platforms that support confident decision-making."
        points={[
          "Custom dashboards",
          "Business intelligence tools",
          "Real-time analytics",
          "Data visualization & reporting",
        ]}
      />
    </div>
  );
}
function ServiceBlock({ title, description, points, reverse }) {
  return (
    <section
      style={{
        ...styles.serviceBlock,
        flexDirection: reverse ? "row-reverse" : "row",
      }}
    >
      {/* VISUAL */}
      <div style={styles.visual}>
        <div style={styles.visualBox} />
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        <h2 style={styles.serviceTitle}>{title}</h2>
        <p style={styles.serviceText}>{description}</p>

        <ul style={styles.list}>
          {points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
const styles = {
  page: {
    background: "#05070a",
    color: "#fff",
    minHeight: "100vh",
  },

  hero: {
    padding: "120px 80px",
    textAlign: "center",
  },

  heroTitle: {
    fontSize: 48,
    marginBottom: 20,
    color: "#4fc3f7",
  },

  heroText: {
    maxWidth: 700,
    margin: "0 auto",
    fontSize: 18,
    color: "#94a3b8",
  },

  serviceBlock: {
    display: "flex",
    gap: 60,
    padding: "100px 80px",
    alignItems: "center",
  },

  visual: {
    flex: 1,
    height: 300,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  visualBox: {
    width: 260,
    height: 260,
    borderRadius: 20,
    background:
      "linear-gradient(135deg, rgba(79,195,247,0.25), rgba(255,255,255,0.05))",
    boxShadow: "0 30px 60px rgba(79,195,247,0.25)",
  },

  content: {
    flex: 1,
  },

  serviceTitle: {
    fontSize: 32,
    marginBottom: 20,
  },

  serviceText: {
    fontSize: 17,
    lineHeight: 1.7,
    color: "#cbd5e1",
  },

  list: {
    marginTop: 20,
    paddingLeft: 20,
    color: "#94a3b8",
    lineHeight: 1.8,
  },
  backLink: {
  display: "inline-block",
  marginBottom: 40,
  color: "#4fc3f7",
  textDecoration: "none",
  fontSize: 26,
  fontWeight: 500,
  transition: "opacity 0.3s ease",
  padding: "10px 20px",
},

};
