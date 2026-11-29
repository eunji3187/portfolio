import ProfileVisual from '../../components/ProfileVisual'
import SkillBadge from '../../components/SkillBadge'

export default function ProfilePanel({ profile, skills }) {
  return (
    <div className="profile-panel">
      <div className="profile-overview">
        <ProfileVisual profile={profile} />
        <section className="content-card profile-card">
          <h2>기본 정보</h2>
          <dl className="profile-facts">
            <div><dt>이름</dt><dd>{profile.name}</dd></div>
            <div><dt>학교</dt><dd>{profile.school}</dd></div>
            <div><dt>학과</dt><dd>{profile.department}</dd></div>
            <div><dt>학년</dt><dd>{profile.year}</dd></div>
            <div><dt>관심 분야</dt><dd>{profile.interests.join(' · ')}</dd></div>
            <div><dt>이메일</dt><dd>{profile.email ? <a href={`mailto:${profile.email}`}>{profile.email}</a> : '등록된 이메일 없음'}</dd></div>
          </dl>
        </section>
      </div>
      <section className="content-card skills-panel">
        <h2>기술 스택</h2>
        <ul className="skill-list full-skills">
          {skills.map(skill => <li key={skill.id}><SkillBadge skill={skill} showDescription /></li>)}
        </ul>
      </section>
    </div>
  )
}
