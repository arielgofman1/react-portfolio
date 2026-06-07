import profilePic from "../assets/profile.jpg";

function About() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>About Me</h1>

      <img
        src={profilePic}
        alt="Ariel Gofman"
        width="250"
        style={{
          borderRadius: "10px",
          marginBottom: "20px"
        }}
      />

      <h2>Ariel Gofman</h2>

      <p>
        I am a software development student with experience in IT support,
        networking, web development, and VoIP technologies.
      </p>

      <p>
        My technical skills include Java, JavaScript, React, HTML, CSS,
        networking fundamentals, troubleshooting, and VoIP systems.
      </p>

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noreferrer"
      >
        Download My Resume
      </a>
    </div>
  );
}

export default About;