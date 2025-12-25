function HelpCenter() {
  return (
    <div style={container}>
      <h1 style={title}>Help Center</h1>

      <p>
        Welcome to the AI Career Mentor Help Center. Here you can find answers to
        common questions and guidance on using the platform effectively.
      </p>

      <h2>Getting Started</h2>
      <ul>
        <li>Create an account using your email</li>
        <li>Complete your profile</li>
        <li>Upload your resume for analysis</li>
      </ul>

      <h2>Resume Upload Issues</h2>
      <p>
        Ensure your resume is in PDF format and does not exceed the size limit.
        If issues persist, refresh the page and try again.
      </p>

      <h2>Skill Recommendations</h2>
      <p>
        Skill recommendations are generated based on your uploaded resume and
        selected career goals.
      </p>

      <p style={footer}>Need more help? Contact the platform administrator.</p>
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

export default HelpCenter;
