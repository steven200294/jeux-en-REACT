import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Connexion from './Pages/connexion'
import App from './App'

export default function Root() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Connexion />} />
        <Route path="/jeu" element={<App />} />
      </Routes>
    </Router>
  )
}
