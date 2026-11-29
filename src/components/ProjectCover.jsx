import ImageWithFallback from './ImageWithFallback'
import { profile } from '../data/portfolio'

function CoverPreview({ variant, title }) {
  return (
    <div className={`cover-preview cover-preview--${variant || 'default'}`} role="img" aria-label={`${title} 프로젝트의 개념 이미지`}>
      <div className="preview-window" aria-hidden="true">
        <div className="preview-bar"><i /><i /><i /></div>
        {variant === 'portfolio' ? (
          <div className="preview-portfolio">
            <div className="preview-portfolio-copy"><i /><i /><i /><i /></div>
            <div className="preview-portfolio-tile"><b>{profile.initials}.</b></div>
          </div>
        ) : variant === 'grades' ? (
          <div className="preview-grades">
            <div className="preview-grades-form"><i /><i /><i /></div>
            <div className="preview-grades-row"><i /><i /><b>PASS</b></div>
            <div className="preview-grades-row"><i /><i /><b>PASS</b></div>
          </div>
        ) : variant === 'terminal' ? (
          <div className="preview-terminal">
            <strong>$ java ReadyGo</strong>
            <span><b>09:00–21:00</b> · 10–22°C</span>
            <span>✓&nbsp; 외출 준비물 추천</span>
          </div>
        ) : (
          <div className="preview-default">{'</>'}</div>
        )}
      </div>
    </div>
  )
}

export default function ProjectCover({ project }) {
  return (
    <div className="project-cover">
      <ImageWithFallback src={project.image} alt={`${project.title} 실행 화면`}>
        <CoverPreview variant={project.cover} title={project.title} />
      </ImageWithFallback>
    </div>
  )
}
