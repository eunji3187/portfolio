import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Introduction from './pages/Introduction'
import Project from './pages/Project'
import ProjectDetails from './sections/project/ProjectDetails'
import Contest from './pages/Contest'
import Career from './pages/Career'
import NotFound from './pages/NotFound'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="introduction" element={<Introduction />} />
          <Route path="project" element={<Project />}>
            <Route path=":projectId" element={<ProjectDetails />} />
          </Route>
          <Route path="contest" element={<Contest />} />
          <Route path="career" element={<Career />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
