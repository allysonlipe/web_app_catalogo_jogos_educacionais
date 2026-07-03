import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Jogos from './pages/Jogos'
import { Route, Routes } from 'react-router-dom'

function App() {

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/jogos" element={<Jogos />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
