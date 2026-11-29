export default function Footer({ profile }) {
  return (
    <footer className="site-footer">
      <div className="site-width footer-inner">
        <p>© 2026 {profile.name}<span className="footer-separator">·</span>고급 웹프로그래밍</p>
        {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
      </div>
    </footer>
  )
}
