import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { motion } from 'framer-motion'
import ChatSystemIcon from '../social-media-icon/social-media-icon'

const Layout = () => {
  const location = useLocation()
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <motion.main 
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="flex-grow"
      >
        <Outlet />
      </motion.main>
      <Footer />
    <div className="fixed bottom-6 right-6 z-50">
        <ChatSystemIcon />
      </div>

    </div>
  )
}

export default Layout