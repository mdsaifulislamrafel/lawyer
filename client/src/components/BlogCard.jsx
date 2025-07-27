import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedCard from './AnimatedCard'

const BlogCard = ({ image, title, excerpt, date, author, slug, delay = 0 }) => {
  return (
    <AnimatedCard 
      delay={delay} 
      className="bg-white rounded-lg overflow-hidden shadow-elegant h-full flex flex-col"
    >
      <div className="aspect-w-16 aspect-h-9 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-48 object-cover transition-all duration-500 hover:scale-105" 
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="text-sm text-secondary-500 mb-2 flex items-center">
          <span>{date}</span>
          <span className="mx-2">•</span>
          <span>{author}</span>
        </div>
        <h3 className="text-xl font-bold text-primary-800 mb-3 hover:text-primary-600 transition-colors">
          <Link to={`/blog/${slug}`}>{title}</Link>
        </h3>
        <p className="text-secondary-600 mb-5 flex-grow">{excerpt}</p>
        <Link 
          // to={`/blog/${slug}`} 
          className="text-primary-800 font-medium hover:text-primary-600 inline-flex items-center group mt-auto"
        >
          Read More
          <motion.span 
            initial={{ x: 0 }}
            whileHover={{ x: 5 }}
            className="ml-2"
          >
            →
          </motion.span>
        </Link>
      </div>
    </AnimatedCard>
  )
}

export default BlogCard