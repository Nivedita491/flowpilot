import { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <BrowserRouter>
      <AppRoutes darkMode={darkMode} onToggleDark={() => setDarkMode((d) => !d)} />
    </BrowserRouter>
  )
}
