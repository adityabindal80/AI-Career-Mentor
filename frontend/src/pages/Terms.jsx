function Terms() {
  return (
    <div style={container}>
      <h1 style={title}>Terms & Conditions</h1>

      <p>
        By accessing or using <b>AI Career Mentor</b>, you agree to comply with
        the following terms and conditions.
      </p>

      <h2>1. Use of the Platform</h2>
      <p>
        This platform is intended for educational and career guidance purposes
        only. Users must provide accurate information for meaningful results.
      </p>

      <h2>2. Resume Uploads</h2>
      <p>
        By uploading your resume, you confirm that the document belongs to you
        and does not violate any copyright or privacy laws.
      </p>

      <h2>3. AI Recommendations</h2>
      <p>
        Recommendations provided by the platform are advisory in nature and
        should not be considered guaranteed career outcomes.
      </p>

      <h2>4. Account Responsibility</h2>
      <p>
        You are responsible for maintaining the confidentiality of your login
        credentials.
      </p>

      <h2>5. Termination</h2>
      <p>
        We reserve the right to suspend or terminate accounts that misuse the
        platform.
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

export default Terms;
