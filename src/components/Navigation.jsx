import { NavLink } from 'react-router-dom'

export const navigation = [
  { path: '/', label: 'Home' },
  { path: '/introduction', label: 'About Me' },
  { path: '/project', label: 'Projects' },
  { path: '/contest', label: 'Activities' },
  { path: '/career', label: 'Career' },
]

export default function Navigation() {
  return (
    <nav className="navigation" aria-label="주 메뉴">
      <ul>
        {navigation.map(item => (
          <li key={item.path}>
            <NavLink to={item.path} end={item.path === '/'}>{item.label}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
