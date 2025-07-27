import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import CaseResults from './pages/CaseResults'
import Login from './components/Login/Login'
import Dashboard from './components/Dashboard/Dashboard'
import PrivateRoute from './components/Provider/PrivatRoute'
import Gallery from './components/Gallery/Gallery'

function App() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="case-results" element={<CaseResults />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contact" element={<Contact />} />
        <Route path='/login' element={<Login/>} />
        </Route>
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      </Routes>
    </AnimatePresence>
  )
}

export default App