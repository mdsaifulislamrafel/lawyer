import { useState } from 'react'
import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import BlogCard from '../components/BlogCard'
import { FaSearch } from 'react-icons/fa'

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  
  const categories = [
    'All',
    'Criminal Law',
    'Family Law',
    'Personal Injury',
    'Business Law',
    'Real Estate',
    'Intellectual Property'
  ]
  
  const blogPosts = [
    {
      id: 1,
      image: "https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      title: "Understanding Your Rights During a Police Stop",
      excerpt: "Learn about your constitutional rights during police encounters and how to protect yourself while respecting law enforcement.",
      date: "June 15, 2023",
      author: "James Wilson",
      category: "Criminal Law",
      slug: "understanding-rights-police-stop"
    },
    {
      id: 2,
      image: "https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      title: "5 Crucial Steps to Take After a Car Accident",
      excerpt: "The actions you take immediately following a car accident can significantly impact your health and potential legal case.",
      date: "May 28, 2023",
      author: "Rebecca Thomas",
      category: "Personal Injury",
      slug: "steps-after-car-accident"
    },
    {
      id: 3,
      image: "https://images.pexels.com/photos/5668859/pexels-photo-5668859.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      title: "The Importance of Having a Will: Protecting Your Legacy",
      excerpt: "Estate planning is essential for everyone, regardless of age or wealth. Learn why having a proper will is crucial.",
      date: "April 12, 2023",
      author: "Amanda Rodriguez",
      category: "Family Law",
      slug: "importance-of-having-will"
    },
    {
      id: 4,
      image: "https://images.pexels.com/photos/5668766/pexels-photo-5668766.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      title: "Navigating Child Custody Disputes: A Compassionate Approach",
      excerpt: "Child custody battles can be emotionally challenging. Here's how to approach the process with your children's best interests in mind.",
      date: "March 5, 2023",
      author: "Michael Chen",
      category: "Family Law",
      slug: "navigating-child-custody-disputes"
    },
    {
      id: 5,
      image: "https://images.pexels.com/photos/5668788/pexels-photo-5668788.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      title: "Starting a Business? Legal Considerations for Entrepreneurs",
      excerpt: "From entity selection to contracts and intellectual property protection, these legal considerations are essential for new business owners.",
      date: "February 18, 2023",
      author: "David Smith",
      category: "Business Law",
      slug: "legal-considerations-entrepreneurs"
    },
    {
      id: 6,
      image: "https://images.pexels.com/photos/5668654/pexels-photo-5668654.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      title: "Trademark vs. Copyright: Understanding the Difference",
      excerpt: "Learn the key differences between trademarks and copyrights and how to properly protect your intellectual property.",
      date: "January 30, 2023",
      author: "Sarah Johnson",
      category: "Intellectual Property",
      slug: "trademark-vs-copyright"
    }
  ]
  
  // Filter posts based on search term and category
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.category.toLowerCase().includes(searchTerm.toLowerCase());
                          
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });
  
  return (
    <div>
      {/* Hero Section */}
      <HeroSection 
        title="Legal Insights & Resources"
        subtitle="Stay informed with our latest articles, tips, and legal updates"
        bgImage="https://images.pexels.com/photos/5668481/pexels-photo-5668481.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        cta={false}
      />
      
      {/* Blog Posts Section */}
      <section className="py-20">
        <div className="container-custom">
          <SectionTitle 
            title="Our Legal Blog" 
            subtitle="Explore our articles covering important legal topics, practical advice, and recent legal developments"
            center={true}
          />
          
          {/* Search and Filter */}
          <div className="mb-12 flex flex-col md:flex-row gap-6">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              />
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
            
            <div className="md:w-1/4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              >
                {categories.map((category, index) => (
                  <option key={index} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          {/* Blog Posts */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <BlogCard 
                  key={post.id}
                  image={post.image}
                  title={post.title}
                  excerpt={post.excerpt}
                  date={post.date}
                  author={post.author}
                  slug={post.slug}
                  delay={index * 0.1}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-secondary-700 mb-2">No articles found</h3>
              <p className="text-secondary-600">Try adjusting your search or browse all categories</p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="mt-4 px-4 py-2 bg-primary-800 text-white rounded-md hover:bg-primary-900 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
          
          {/* Pagination (simplified for demonstration) */}

        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-lg text-secondary-700 mb-8">
              Stay up-to-date with our latest articles, news, and legal insights delivered straight to your inbox.
            </p>
            
            <form className="flex flex-col md:flex-row gap-4">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-grow px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                required
              />
              <button 
                type="submit"
                className="bg-primary-800 hover:bg-primary-900 text-white font-medium py-3 px-6 rounded-md transition-all duration-300"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sm text-secondary-500 mt-4">
              We respect your privacy. You can unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog