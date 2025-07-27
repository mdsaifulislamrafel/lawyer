import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaBalanceScale, FaUserTie, FaGavel, FaHandshake, FaBriefcase, FaHome } from 'react-icons/fa'
import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import TestimonialCard from '../components/TestimonialCard'
import AnimatedCard from '../components/AnimatedCard'
import BlogCard from '../components/BlogCard'

const Home = () => {
  const services = [
    {
      icon: FaBalanceScale,
      title: 'Criminal Defense',
      description: 'Experienced defense for all criminal charges from misdemeanors to felonies with a proven track record of success.',
      link: '/services#criminal-defense'
    },
    {
      icon: FaUserTie,
      title: 'Family Law',
      description: 'Compassionate legal guidance for divorce, child custody, support, and other family matters during difficult times.',
      link: '/services#family-law'
    },
    {
      icon: FaGavel,
      title: 'Personal Injury',
      description: 'Dedicated advocacy for injury victims to secure the compensation and justice they deserve after an accident.',
      link: '/services#personal-injury'
    },
    {
      icon: FaHandshake,
      title: 'Business Law',
      description: 'Strategic legal solutions for businesses of all sizes, from startups to established corporations.',
      link: '/services#business-law'
    },
    {
      icon: FaHome,
      title: 'Real Estate',
      description: 'Comprehensive legal services for residential and commercial real estate transactions and disputes.',
      link: '/services#real-estate'
    },
    {
      icon: FaBriefcase,
      title: 'Intellectual Property',
      description: 'Protection for your creative works, inventions, and business identity through strategic IP planning.',
      link: '/services#intellectual-property'
    }
  ]

  const testimonials = [
    {
      text: "I was facing serious charges that could have changed my life forever. Justice Law provided exceptional representation and got my case dismissed. I can't thank them enough for their expertise and dedication.",
      name: "Michael Brown",
      position: "Criminal Defense Client",
      image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      text: "Going through a divorce was the hardest time in my life, but having Justice Law by my side made it manageable. They fought for my rights while showing genuine concern for my well-being.",
      name: "Sarah Johnson",
      position: "Family Law Client",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      text: "After my accident, I was overwhelmed with medical bills and insurance claims. Justice Law took over and secured a settlement far beyond what I expected. True professionals who deliver results.",
      name: "David Martinez",
      position: "Personal Injury Client",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ]

  const blogPosts = [
    {
      image: "https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      title: "Understanding Your Rights During a Police Stop",
      excerpt: "Learn about your constitutional rights during police encounters and how to protect yourself while respecting law enforcement...",
      date: "June 15, 2023",
      author: "James Wilson",
      slug: "understanding-rights-police-stop"
    },
    {
      image: "https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      title: "5 Crucial Steps to Take After a Car Accident",
      excerpt: "The actions you take immediately following a car accident can significantly impact your health and potential legal case...",
      date: "May 28, 2023",
      author: "Rebecca Thomas",
      slug: "steps-after-car-accident"
    },
    {
      image: "https://images.pexels.com/photos/5668859/pexels-photo-5668859.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      title: "The Importance of Having a Will: Protecting Your Legacy",
      excerpt: "Estate planning is essential for everyone, regardless of age or wealth. Learn why having a proper will is crucial...",
      date: "April 12, 2023",
      author: "Amanda Rodriguez",
      slug: "importance-of-having-will"
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <HeroSection 
        title="Expert Legal Representation When You Need It Most"
        subtitle="Dedicated attorneys fighting for your rights and best interests with decades of combined experience"
        bgImage="https://images.pexels.com/photos/5668481/pexels-photo-5668481.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
      />

      {/* About/Intro Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-primary-800 mb-6">
                Justice & Excellence <br/>Since 1995
              </h2>
              <p className="text-lg text-secondary-700 mb-6">
                For over 25 years, Justice Law has been a trusted legal partner for individuals and businesses facing complex legal challenges. Our team of experienced attorneys combines legal expertise with a client-centered approach.
              </p>
              <p className="text-lg text-secondary-700 mb-8">
                We understand that legal issues can be stressful and overwhelming. That's why we are committed to providing personalized attention, clear communication, and strategic representation to achieve the best possible outcomes for our clients.
              </p>
              <Link 
                to="/about" 
                className="btn-primary inline-block"
              >
                Learn More About Us
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img 
                src="https://images.pexels.com/photos/5668504/pexels-photo-5668504.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Justice Law Office" 
                className="rounded-lg shadow-elegant w-full"
              />
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-lg shadow-elegant hidden lg:block">
                <div className="flex items-center space-x-4">
                  <div className="text-accent-600 text-5xl font-bold">25+</div>
                  <div className="text-primary-800">
                    <div className="font-semibold">Years of</div>
                    <div className="font-bold text-lg">Experience</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container-custom">
          <SectionTitle 
            title="Our Practice Areas" 
            subtitle="We offer comprehensive legal services across multiple practice areas to meet your specific needs"
            center={true}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                link={service.link}
                delay={index * 0.1}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              to="/services" 
              className="btn-primary inline-block"
            >
              View All Practice Areas
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-primary-800 text-white">
        <div className="container-custom">
          <SectionTitle 
            title="Why Choose Justice Law" 
            subtitle="We are committed to providing exceptional legal representation with integrity and dedication"
            center={true}
            light={true}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedCard className="text-center p-6" delay={0.1}>
              <div className="bg-white bg-opacity-10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <FaBalanceScale size={40} className="text-accent-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Experience</h3>
              <p className="text-gray-300">
                Our team brings decades of combined legal experience across diverse practice areas.
              </p>
            </AnimatedCard>
            
            <AnimatedCard className="text-center p-6" delay={0.2}>
              <div className="bg-white bg-opacity-10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <FaUserTie size={40} className="text-accent-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Personalized Approach</h3>
              <p className="text-gray-300">
                We take the time to understand your unique situation and develop customized strategies.
              </p>
            </AnimatedCard>
            
            <AnimatedCard className="text-center p-6" delay={0.3}>
              <div className="bg-white bg-opacity-10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <FaGavel size={40} className="text-accent-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Results Driven</h3>
              <p className="text-gray-300">
                Our track record speaks for itself with numerous successful cases and satisfied clients.
              </p>
            </AnimatedCard>
            
            <AnimatedCard className="text-center p-6" delay={0.4}>
              <div className="bg-white bg-opacity-10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <FaHandshake size={40} className="text-accent-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Client Communication</h3>
              <p className="text-gray-300">
                We maintain open communication and keep you informed throughout your case.
              </p>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <SectionTitle 
            title="Client Testimonials" 
            subtitle="Don't just take our word for it. Here's what our clients have to say about their experience with Justice Law."
            center={true}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard 
                key={index}
                text={testimonial.text}
                name={testimonial.name}
                position={testimonial.position}
                image={testimonial.image}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Recent Blog Posts */}
      <section className="py-20">
        <div className="container-custom">
          <SectionTitle 
            title="Latest Legal Insights" 
            subtitle="Stay informed with our latest articles covering important legal topics and advice"
            center={true}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <BlogCard 
                key={index}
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
          
          <div className="text-center mt-12">
            <Link 
              to="/blog" 
              className="btn-primary inline-block"
            >
              View All Articles
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="consultation" className="py-20 bg-primary-800 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Discuss Your Case?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Contact us today for a free consultation with one of our experienced attorneys.
            </p>
            <Link 
              to="/contact" 
              className="bg-accent-600 hover:bg-accent-700 text-white text-lg font-medium py-3 px-8 rounded-md transition-all duration-300 inline-block"
            >
              Schedule a Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home