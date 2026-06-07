import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";

function Projects() {
  return (
    <section>
      <h1>Projects</h1>

      <div>
        <img src={project1} alt="Portfolio Website" width="300" />
        <h2>React Portfolio Website</h2>
        <p>Developed a personal portfolio using React.</p>
        <p>Completion Date: 2026</p>
      </div>

      <div>
        <img src={project2} alt="IT Support Project" width="300" />
        <h2>IT Support Project</h2>
        <p>Provided technical troubleshooting and support.</p>
        <p>Completion Date: 2025</p>
      </div>

      <div>
        <img src={project3} alt="VoIP Project" width="300" />
        <h2>VoIP Deployment Project</h2>
        <p>Configured and maintained VoIP systems.</p>
        <p>Completion Date: 2025</p>
      </div>
    </section>
  );
}

export default Projects;