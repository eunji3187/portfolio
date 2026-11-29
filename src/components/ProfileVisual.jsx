import ImageWithFallback from './ImageWithFallback'

export default function ProfileVisual({ profile }) {
  return (
    <figure className="profile-visual">
      <div className="profile-art">
        <ImageWithFallback src={profile.image} alt={`${profile.name} 프로필 사진`}>
          <div className="profile-placeholder" role="img" aria-label={`${profile.name}의 이니셜 ${profile.initials}`}>
            <span className="orbit orbit--outer" aria-hidden="true" />
            <span className="orbit orbit--middle" aria-hidden="true" />
            <span className="orbit orbit--inner" aria-hidden="true" />
            <span className="orbit-node orbit-node--one" aria-hidden="true" />
            <span className="orbit-node orbit-node--two" aria-hidden="true" />
            <span className="orbit-node orbit-node--three" aria-hidden="true" />
            <span className="profile-code" aria-hidden="true">{'</>'}</span>
            <span className="profile-monogram" aria-hidden="true">{profile.initials}<b>.</b></span>
          </div>
        </ImageWithFallback>
      </div>
      <figcaption>
        <span className="profile-caption-icon" aria-hidden="true">⌂</span>
        <span><strong>{profile.school}</strong><small>{profile.department} · {profile.year}</small></span>
      </figcaption>
    </figure>
  )
}
