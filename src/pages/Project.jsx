import { useState } from 'react'
import { useOutlet } from 'react-router-dom'
import { getSkills, projects, projectTypes } from '../data/portfolio'
import PageHeading from '../components/PageHeading'
import EmptyState from '../components/EmptyState'
import ProjectGrid from '../sections/project/ProjectGrid'

const usedSkillIds = [...new Set(projects.flatMap(project => project.skillIds))]
const filterSkills = getSkills(usedSkillIds)
const typeOptions = [{ id: 'all', label: '전체' }, ...projectTypes]

export default function Project() {
  const [type, setType] = useState('all')
  const [skill, setSkill] = useState('all')
  const detail = useOutlet()

  function resetFilters() {
    setType('all')
    setSkill('all')
  }

  // 목록 라우트가 계속 마운트되어 상세를 보고 돌아와도 필터가 유지됩니다.
  if (detail) return detail

  const visibleProjects = projects.filter(project => {
    const matchesType = type === 'all' || project.type === type
    const matchesSkill = skill === 'all' || project.skillIds.includes(skill)
    return matchesType && matchesSkill
  })

  return (
    <>
      <PageHeading label="Projects" title="프로젝트" description="수업에서 만든 프로젝트를 살펴보고, 구현 과정과 배운 점을 확인할 수 있습니다." />
      <div className="project-filters">
        <div className="filter-group" role="group" aria-label="프로젝트 유형">
          {typeOptions.map(option => (
            <button key={option.id} type="button" className="filter-button" aria-pressed={type === option.id} onClick={() => setType(option.id)}>
              {option.label}
            </button>
          ))}
        </div>
        <div className="select-field">
          <label htmlFor="filter-skill">기술 스택</label>
          <span className="select-wrap">
            <select id="filter-skill" value={skill} onChange={event => setSkill(event.target.value)}>
              <option value="all">모든 기술</option>
              {filterSkills.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </span>
        </div>
      </div>
      <p className="results-count" role="status">프로젝트 {visibleProjects.length}개</p>
      {visibleProjects.length > 0 ? (
        <section aria-label="프로젝트 목록">
          <h2 className="sr-only">프로젝트 목록</h2>
          <ProjectGrid projects={visibleProjects} />
        </section>
      ) : (
        <EmptyState title={projects.length ? '조건에 맞는 프로젝트가 없습니다.' : '등록된 프로젝트가 없습니다.'}>
          {(type !== 'all' || skill !== 'all') && <button type="button" className="button button--secondary" onClick={resetFilters}>필터 초기화</button>}
        </EmptyState>
      )}
    </>
  )
}
