import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedCard from './AnimatedCard'

const ServiceCard = ({ icon: Icon, title, description, link, delay = 0 }) => {
  return (
    <AnimatedCard 
      delay={delay} 
      className="bg-white rounded-lg shadow-elegant p-6 h-full flex flex-col"
    >
      <div className="text-accent-600 mb-4">
        <Icon size={40} />
      </div>
      <h3 className="text-xl font-bold text-primary-800 mb-3">{title}</h3>
      <p className="text-secondary-600 mb-5 flex-grow">{description}</p>
      <Link 
        to={link} 
        className="text-primary-800 font-medium hover:text-primary-600 inline-flex items-center group"
      >
        Learn More
        <motion.span 
          initial={{ x: 0 }}
          whileHover={{ x: 5 }}
          className="ml-2"
        >
          →
        </motion.span>
      </Link>
    </AnimatedCard>
  )
}

export default ServiceCard