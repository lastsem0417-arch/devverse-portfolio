function Projects() {
  return (
    <section className="section">
      <h2>Projects</h2>

      <div className="project">
        <h3>Travel Bucket List</h3>
        <p>
          A simple app to create and manage a personal travel bucket list.
        </p>
        <p><b>What I Learned:</b> DOM manipulation and handling user input.</p>
        <a href="https://github.com/lastsem0417-arch/Travel-bucket-list" target="_blank">
          GitHub Repo
        </a>
      </div>

      <div className="project">
        <h3>Smart Grocery App</h3>
        <p>
          A grocery planning app to manage items efficiently with a clean UI.
        </p>
        <p><b>What I Learned:</b> Real-world problem solving and deployment.</p>
        <a href="https://github.com/lastsem0417-arch/smart-grocery" target="_blank">
          GitHub Repo
        </a>
        <br />
        <a href="https://smart-grocery-frontend.onrender.com/" target="_blank">
          Live Demo
        </a>
      </div>
    </section>
  );
}

export default Projects;
