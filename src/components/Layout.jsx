import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { profile, projects } from '../data/portfolio'
import Header from './Header'
import { navigation } from './Navigation'
import Footer from './Footer'

function getPageTitle(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return '개발 포트폴리오'

  const page = navigation.find(item => item.path === path)
  if (page) return page.label

  const project = projects.find(item => path === `/project/${item.id}`)
  return project?.title ?? '페이지를 찾을 수 없습니다'
}

export default function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    document.title = `${getPageTitle(pathname)} | ${profile.name}`
    if (previousPath.current !== pathname) {
      mainRef.current.focus({ preventScroll: true })
      window.scrollTo(0, 0)
      previousPath.current = pathname
    }
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#main-content">본문 바로가기</a>
      <Header profile={profile} />
      <main id="main-content" className="site-width site-content" tabIndex={-1} ref={mainRef}>
        <Outlet />
      </main>
      <Footer profile={profile} />
    </>
  )
}
