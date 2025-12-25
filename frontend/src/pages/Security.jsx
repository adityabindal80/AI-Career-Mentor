function Security() {
  return (
    <div style={container}>
      <h1 style={title}>Security Policy</h1>

      <p>
        Security is a top priority at <b>AI Career Mentor</b>. We take reasonable
        measures to protect user data and platform integrity.
      </p>

      <h2>1. Data Protection</h2>
      <ul>
        <li>Secure backend APIs</li>
        <li>Controlled access to stored resumes</li>
        <li>Encrypted communication (HTTPS)</li>
      </ul>

      <h2>2. Authentication</h2>
      <p>
        User authentication is required to access protected features such as
        resume upload and dashboards.
      </p>

      <h2>3. Resume Handling</h2>
      <p>
        Uploaded resumes are used only for analysis and recommendation purposes
        and are not shared externally.
      </p>

      <h2>4. Vulnerability Reporting</h2>
      <p>
        If you discover a security vulnerability, please report it responsibly
        to the project maintainers.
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

export default Security;
