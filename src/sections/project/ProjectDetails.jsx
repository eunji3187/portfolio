import { Link, useParams } from 'react-router-dom'
import { projects } from '../../data/portfolio'
import ProjectDetail from '../../components/ProjectDetail'
import EmptyState from '../../components/EmptyState'

export default function ProjectDetails() {
  const { projectId } = useParams()
  const project = projects.find(item => item.id === projectId)

  if (!project) {
    return (
      <EmptyState title="프로젝트를 찾을 수 없습니다.">
        <Link to="/project" className="button button--secondary">프로젝트 목록</Link>
      </EmptyState>
    )
  }

  return <ProjectDetail project={project} />
}
