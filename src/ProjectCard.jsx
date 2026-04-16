import ProjectCard from "./ProjectCard";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Portfólio em React",
      description: "Meu primeiro portfólio feito com React."
    },
    {
      id: 2,
      title: "Página de Destino",
      description: "Uma página simples e responsiva."
    }
  ];

  return (
    <section>
      <h2>Meus Projetos</h2>

      {projects.map(project => (
        <ProjectCard
          key={project.id}
          title={project.title}
          description={project.description}
        />
      ))}
    </section>
  );
}

export default Projects;