import { Link } from 'react-router-dom'
import { getSkills, profile, projects } from '../data/portfolio'
import ProfileVisual from '../components/ProfileVisual'
import SkillBadge from '../components/SkillBadge'
import ProjectGrid from '../sections/project/ProjectGrid'

export default function Home() {
  const featuredProjects = projects.slice(0, 3)

  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">개발 포트폴리오</p>
          <h1 id="home-title">안녕하세요,<br /><em>{profile.name}</em>입니다.</h1>
          <p className="hero-headline">{profile.headline}</p>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <Link className="button button--primary" to="/project">프로젝트 보기</Link>
            <Link className="button button--secondary" to="/introduction">자기소개</Link>
          </div>
        </div>
        <ProfileVisual profile={profile} />
      </section>

      <section className="home-stack" aria-labelledby="home-stack-title">
        <h2 id="home-stack-title">기술 스택</h2>
        <ul className="skill-list">
          {getSkills(profile.homeSkills).map(skill => <li key={skill.id}><SkillBadge skill={skill} /></li>)}
        </ul>
      </section>

      {featuredProjects.length > 0 && (
        <section className="featured-projects" aria-labelledby="featured-title">
          <header className="section-heading">
            <div><h2 id="featured-title">대표 프로젝트</h2><p>수업에서 직접 구현한 웹 화면과 콘솔 프로그램입니다.</p></div>
            <Link className="text-link" to="/project">전체 프로젝트</Link>
          </header>
          <ProjectGrid projects={featuredProjects} />
        </section>
      )}
    </div>
  )
}
