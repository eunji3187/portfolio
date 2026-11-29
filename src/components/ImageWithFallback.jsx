import { useState } from 'react'

export default function ImageWithFallback({ src, alt, children }) {
  const [failedSource, setFailedSource] = useState(null)

  if (!src || src === failedSource) return children

  return <img className="asset-image" src={src} alt={alt} onError={() => setFailedSource(src)} />
}
