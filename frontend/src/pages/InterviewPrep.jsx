function InterviewPrep() {
  return (
    <div style={container}>
      <h1 style={title}>Interview Preparation</h1>

      <p>
        Prepare confidently for technical and HR interviews using structured
        guidance.
      </p>

      <h2>Technical Interviews</h2>
      <ul>
        <li>Data Structures & Algorithms</li>
        <li>Core subject fundamentals</li>
        <li>Project-based questions</li>
      </ul>

      <h2>HR Interviews</h2>
      <ul>
        <li>Tell me about yourself</li>
        <li>Strengths & weaknesses</li>
        <li>Career goals</li>
      </ul>

      <h2>Resume-Based Questions</h2>
      <p>
        Be ready to explain every project and skill listed on your resume in
        detail.
      </p>

      <p style={footer}>
        Practice consistently and revise fundamentals regularly.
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

export default InterviewPrep;
