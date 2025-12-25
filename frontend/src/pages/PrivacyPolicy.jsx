function PrivacyPolicy() {
  return (
    <div style={container}>
      <h1 style={title}>Privacy Policy</h1>

      <p>
        At <b>AI Career Mentor</b>, we value your privacy and are committed to
        protecting your personal information. This Privacy Policy explains how
        we collect, use, and safeguard your data.
      </p>

      <h2>1. Information We Collect</h2>
      <ul>
        <li>Basic account information (name, email)</li>
        <li>Uploaded resumes (PDF files)</li>
        <li>Extracted skills and career-related data</li>
        <li>Usage data for improving recommendations</li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>To analyze resumes and extract skills</li>
        <li>To provide personalized career and skill recommendations</li>
        <li>To improve platform performance and accuracy</li>
      </ul>

      <h2>3. Data Storage</h2>
      <p>
        Your data is securely stored and accessible only to authorized systems.
        We do not sell or share your personal information with third parties.
      </p>

      <h2>4. User Control</h2>
      <p>
        You can request deletion of your data at any time by contacting the
        platform administrator.
      </p>

      <p style={footer}>
        Last updated: {new Date().getFullYear()}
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
const footer = { marginTop: "40px", color: "#555" };

export default PrivacyPolicy;
