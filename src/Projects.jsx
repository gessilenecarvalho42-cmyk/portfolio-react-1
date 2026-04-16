function Projects() {
  const projects = [
    {
      id: 1,
      name: "Portfólio em React",
      description: "Meu primeiro portfólio feito com React."
    },
    {
      id: 2,
      name: "Landing Page",
      description: "Uma página simples e responsiva."
    }
  ];

  return (
    <section>
      <h2>Meus Projetos</h2>

      {projects.map(project => (
        <div key={project.id}>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </section>
  );
}

export default Projects;
``