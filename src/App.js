import "./App.css";

function App() {

  const projects = [
    {
      id: 1,
      domain: "Healthcare",
      title: "Pharmacy Inventory & Prescription Management",
      description:
        "Smart pharmacy system with stock tracking, billing, prescription scanning and analytics dashboard.",
      tech: "React • Node.js • PostgreSQL • Recharts",
      link: "https://react.dev",
    },

    {
      id: 2,
      domain: "E-Commerce",
      title: "Online Shopping Website",
      description:
        "Modern shopping platform with cart, payment gateway and product management system.",
      tech: "React • MongoDB • Express • Node.js",
      link: "https://nodejs.org",
    },

    {
      id: 3,
      domain: "Portfolio",
      title: "Personal Portfolio Website",
      description:
        "Beautiful portfolio website showcasing projects, skills and resume with smooth animations.",
      tech: "React • CSS • Framer Motion",
      link: "https://vercel.com",
    },
  ];

  const openProject = (project) => {
    alert(`Opening: ${project.title}`);

    window.open(project.link, "_blank");
  };

  return (
    <div className="main">

      {/* Navbar */}

      <div className="navbar">
        <h2 className="logo">Pooja Portfolio</h2>

        <ul className="navLinks">
          <li>Home</li>
          <li>Projects</li>
          <li>Skills</li>
          <li>Contact</li>
        </ul>
      </div>

      {/* Hero Section */}

      <div className="hero">

        <h1 className="heading">
          My Projects
        </h1>

        <p className="subHeading">
          Creative Developer Portfolio Website
        </p>

      </div>

      {/* Project Cards */}

      <div className="projectContainer">

        {projects.map((item) => (

          <div className="card" key={item.id}>

            <div className="top">
              <span className="domain">
                {item.domain}
              </span>
            </div>

            <h2 className="title">
              {item.title}
            </h2>

            <p className="description">
              {item.description}
            </p>

            <div className="tech">
              {item.tech}
            </div>

            <button
              className="btn"
              onClick={() => openProject(item)}
            >
              View Project
            </button>

          </div>

        ))}

      </div>

      {/* Footer */}

      <footer className="footer">
        © 2026 Pooja Portfolio | Made with React
      </footer>

    </div>
  );
}

export default App;