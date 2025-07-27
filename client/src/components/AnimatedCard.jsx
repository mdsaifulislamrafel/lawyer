import { motion } from 'framer-motion'

const AnimatedCard = ({ 
  children, 
  delay = 0, 
  className = "",
  whileHover = { y: -10, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" } 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={whileHover}
      className={`transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default AnimatedCard