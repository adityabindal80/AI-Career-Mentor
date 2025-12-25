function Community() {
  return (
    <div style={container}>
      <h1 style={title}>Community</h1>

      <p>
        The AI Career Mentor community connects learners, job seekers, and
        mentors.
      </p>

      <h2>Why Join?</h2>
      <ul>
        <li>Share learning resources</li>
        <li>Discuss career paths</li>
        <li>Get peer feedback</li>
      </ul>

      <h2>Community Guidelines</h2>
      <ul>
        <li>Be respectful and supportive</li>
        <li>No spam or self-promotion</li>
        <li>Share accurate information</li>
      </ul>

      <p style={footer}>
        Community features may evolve as the platform grows.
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

export default Community;
