import { FaQuoteLeft } from 'react-icons/fa'
import AnimatedCard from './AnimatedCard'

const TestimonialCard = ({ text, name, position, image, delay = 0 }) => {
  return (
    <AnimatedCard 
      delay={delay} 
      className="bg-white rounded-lg shadow-elegant p-6 h-full"
    >
      <div className="mb-4 text-accent-600">
        <FaQuoteLeft size={30} />
      </div>
      <p className="text-secondary-700 italic mb-6">"{text}"</p>
      <div className="flex items-center">
        <img 
          src={image} 
          alt={name} 
          className="w-14 h-14 rounded-full object-cover mr-4" 
        />
        <div>
          <h4 className="font-semibold text-primary-800">{name}</h4>
          <p className="text-secondary-500 text-sm">{position}</p>
        </div>
      </div>
    </AnimatedCard>
  )
}

export default TestimonialCard