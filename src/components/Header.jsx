import { Link } from 'react-router-dom'
import Navigation from './Navigation'

export default function Header({ profile }) {
  return (
    <header className="site-header">
      <div className="site-width header-inner">
        <Link to="/" className="brand" aria-label={`${profile.name} 포트폴리오 홈`}>
          <span className="brand-mark" aria-hidden="true">{profile.initials}</span>
          <span className="brand-text">{profile.name}<small>Developer Portfolio</small></span>
        </Link>
        <Navigation />
      </div>
    </header>
  )
}
