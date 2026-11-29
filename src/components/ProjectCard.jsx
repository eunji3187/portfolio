import { Link } from 'react-router-dom'
import { getProjectType, getSkills } from '../data/portfolio'
import ProjectCover from './ProjectCover'
import SkillBadge from './SkillBadge'

export default function ProjectCard({ project }) {
  const skills = getSkills(project.skillIds).slice(0, 3)

  return (
    <article className="project-card">
      <Link to={`/project/${project.id}`} className="project-card-link" aria-label={`${project.title} 상세 보기`}>
        <ProjectCover project={project} />
        <div className="project-card-content">
          <div className="card-title-row">
            <p className="project-type">{getProjectType(project.type)}</p>
            {project.isExample && <span className="example-tag">예시</span>}
          </div>
          <h3>{project.title}</h3>
          <p className="card-summary">{project.summary}</p>
          <ul className="skill-list card-skills" aria-label="주요 사용 기술">
            {skills.map(skill => <li key={skill.id}><SkillBadge skill={skill} /></li>)}
          </ul>
        </div>
      </Link>
    </article>
  )
}
