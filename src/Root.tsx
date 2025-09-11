import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Connexion from './Pages/connexion'
import App from './App'
import Replay from './Pages/replay'

export default function Root() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Connexion />} />
        <Route path="/jeu" element={<App />} />
        <Route path="/replay" element={<Replay />} />
      </Routes>
    </Router>
  )
}
