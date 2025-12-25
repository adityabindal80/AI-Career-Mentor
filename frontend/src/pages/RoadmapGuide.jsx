function RoadmapGuide() {
  return (
    <div style={container}>
      <h1 style={title}>Career Roadmap Guide</h1>

      <p>
        This guide helps you understand structured learning paths for different
        technology careers.
      </p>

      <h2>Frontend Developer</h2>
      <ul>
        <li>HTML, CSS, JavaScript</li>
        <li>React / Vue</li>
        <li>Version Control (Git)</li>
      </ul>

      <h2>Backend Developer</h2>
      <ul>
        <li>Node.js / Java / Python</li>
        <li>REST APIs</li>
        <li>Databases (SQL, MongoDB)</li>
      </ul>

      <h2>AI / ML Engineer</h2>
      <ul>
        <li>Python</li>
        <li>Data Structures</li>
        <li>Machine Learning Basics</li>
      </ul>

      <p style={footer}>
        Roadmaps are adaptive and improve as your profile evolves.
      </p>
    </div>
  );
}

const container = {
  maxWidth: "900px",
  margin: "40px auto",
  padding: "20px",
  lineHeight: "1.7",
};

const title = { fontSize: "32px", marginBottom: "20px" };
const footer = { marginTop: "30px", color: "#555" };

export default RoadmapGuide;
