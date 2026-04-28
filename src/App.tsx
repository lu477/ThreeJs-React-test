import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { SceneEditor } from './pages/SceneEditor'
import { Library } from './pages/Library'
import { Settings } from './pages/Settings'

function Nav() {
  const link = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded text-sm font-medium transition-colors ${
      isActive ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'
    }`

  return (
    <nav className="flex items-center gap-2 px-4 h-12 bg-gray-900 border-b border-gray-800 shrink-0">
      <span className="text-white font-bold mr-4">3JS Editor</span>
      <NavLink to="/" end className={link}>Scene</NavLink>
      <NavLink to="/library" className={link}>Library</NavLink>
      <NavLink to="/settings" className={link}>Settings</NavLink>
    </nav>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col w-screen h-screen bg-gray-950">
        <Nav />
        <div className="flex-1 overflow-hidden">
          <Routes>
            <Route path="/" element={<SceneEditor />} />
            <Route path="/library" element={<Library />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
