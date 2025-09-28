import { Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import TeamDetail from './pages/teamDetail'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/nfl-team/:teamId" element={<TeamDetail />} />
    </Routes>
  )
}

export default App
