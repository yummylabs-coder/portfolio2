import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Outline from './pages/Outline'
import OpenCyber from './pages/OpenCyber'
import Yummy from './pages/Yummy'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/outline" element={<Outline />} />
        <Route path="/opencyber" element={<OpenCyber />} />
        <Route path="/yummy" element={<Yummy />} />
      </Routes>
    </>
  )
}
