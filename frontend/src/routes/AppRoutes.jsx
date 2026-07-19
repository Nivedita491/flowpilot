import { Routes, Route } from 'react-router-dom'
import { PATHS } from './paths'
import MainLayout from '../layouts/MainLayout'
import Dashboard from '../pages/Dashboard'
import Tasks from '../pages/Tasks'
import Calendar from '../pages/Calendar'
import Documents from '../pages/Documents'
import Analytics from '../pages/Analytics'
import Settings from '../pages/Settings'

export default function AppRoutes({ darkMode, onToggleDark }) {
  return (
    <Routes>
      <Route element={<MainLayout darkMode={darkMode} onToggleDark={onToggleDark} />}>
        <Route path={PATHS.DASHBOARD} element={<Dashboard />} />
        <Route path={PATHS.TASKS} element={<Tasks />} />
        <Route path={PATHS.CALENDAR} element={<Calendar />} />
        <Route path={PATHS.DOCUMENTS} element={<Documents />} />
        <Route path={PATHS.ANALYTICS} element={<Analytics />} />
        <Route path={PATHS.SETTINGS} element={<Settings darkMode={darkMode} onToggleDark={onToggleDark} />} />
      </Route>
    </Routes>
  )
}
