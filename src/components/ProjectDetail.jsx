import { Link } from 'react-router-dom'
import { getProjectType, getSkills } from '../data/portfolio'
import ProjectCover from './ProjectCover'
import SkillBadge from './SkillBadge'

export default function ProjectDetail({ project }) {
  return (
    <article className="project-detail">
      <Link to="/project" className="button button--secondary detail-back">프로젝트 목록</Link>
      <div className="detail-overview">
        <header>
          <div className="card-title-row">
            <p className="eyebrow">{getProjectType(project.type)}</p>
            {project.isExample && <span className="example-tag">예시</span>}
          </div>
          <h1>{project.title}</h1>
          <p className="page-description">{project.summary}</p>
          <dl className="detail-facts">
            <div><dt>개발 기간</dt><dd>{project.period}</dd></div>
            <div><dt>과목</dt><dd>{project.course}</dd></div>
          </dl>
          <ul className="skill-list" aria-label="사용 기술">
            {getSkills(project.skillIds).map(skill => <li key={skill.id}><SkillBadge skill={skill} /></li>)}
          </ul>
        </header>
        <ProjectCover project={project} />
      </div>
      <div className="detail-sections">
        <section className="content-card">
          <h2>주요 기능</h2>
          <ul className="feature-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        </section>
        <section className="content-card">
          <h2>담당 역할</h2>
          <p>{project.role}</p>
          <h2>배운 점</h2>
          <p>{project.learning}</p>
        </section>
      </div>
      {project.link && (project.link.kind === 'internal' ? (
        <Link className="button button--primary" to={project.link.url}>{project.link.label}</Link>
      ) : (
        <a className="button button--primary" href={project.link.url} target="_blank" rel="noreferrer">{project.link.label} <span className="sr-only">(새 탭)</span></a>
      ))}
    </article>
  )
}
