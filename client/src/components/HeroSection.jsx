import { motion } from 'framer-motion'

const HeroSection = ({ title, subtitle, bgImage, cta = true }) => {
  return (
    <div 
      className="relative min-h-[80vh] flex items-center justify-center"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      
      <div className="container-custom relative z-10 text-center text-white py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">{title}</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-100">{subtitle}</p>
          
          {cta && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <a 
                href="#consultation" 
                className="bg-accent-600 hover:bg-accent-700 text-white text-lg font-medium py-3 px-8 rounded-md transition-all duration-300 inline-block"
              >
                Free Consultation
              </a>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default HeroSection