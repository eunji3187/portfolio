import ProjectCard from '../../components/ProjectCard'

export default function ProjectGrid({ projects }) {
  return (
    <ul className="project-grid">
      {projects.map(project => <li key={project.id}><ProjectCard project={project} /></li>)}
    </ul>
  )
}
