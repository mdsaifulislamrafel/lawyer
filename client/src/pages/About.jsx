import { motion } from 'framer-motion'
import { FaBalanceScale, FaGavel, FaHandshake, FaAward } from 'react-icons/fa'
import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import AnimatedCard from '../components/AnimatedCard'

const About = () => {
  const teamMembers = [
    {
      name: "Jonathan Pierce",
      position: "Founding Partner",
      image: "https://images.pexels.com/photos/5668859/pexels-photo-5668859.jpeg?auto=compress&cs=tinysrgb&w=600",
      bio: "With over 30 years of experience, Jonathan leads our criminal defense and personal injury practices. He has won numerous high-profile cases and is recognized as one of the top litigators in the state."
    },
    {
      name: "Sarah Williams",
      position: "Senior Partner",
      image: "https://images.pexels.com/photos/5668882/pexels-photo-5668882.jpeg?auto=compress&cs=tinysrgb&w=600",
      bio: "Sarah specializes in family law and has helped hundreds of families navigate complex legal issues with compassion and skill. She is certified in mediation and collaborative law."
    },
    {
      name: "Michael Rodriguez",
      position: "Partner",
      image: "https://images.pexels.com/photos/5668788/pexels-photo-5668788.jpeg?auto=compress&cs=tinysrgb&w=600",
      bio: "Michael's expertise in business law and intellectual property has made him a trusted advisor to startups and established corporations alike. He brings strategic thinking to every case."
    },
    {
      name: "Rebecca Zhang",
      position: "Associate Attorney",
      image: "https://images.pexels.com/photos/5668765/pexels-photo-5668765.jpeg?auto=compress&cs=tinysrgb&w=600",
      bio: "Rebecca focuses on real estate law and contract disputes. Her attention to detail and thorough approach have earned her a reputation for excellence among clients."
    }
  ]
  
  const values = [
    {
      icon: FaBalanceScale,
      title: "Integrity",
      description: "We adhere to the highest ethical standards in everything we do, providing honest advice and transparent communication.",
    },
    {
      icon: FaGavel,
      title: "Excellence",
      description: "We are committed to delivering exceptional legal services through thorough preparation, strategic thinking, and skilled advocacy.",
    },
    {
      icon: FaHandshake,
      title: "Compassion",
      description: "We understand the challenges our clients face and approach each case with empathy, respect, and genuine concern.",
    },
    {
      icon: FaAward,
      title: "Results",
      description: "We measure our success by the outcomes we achieve for our clients, fighting relentlessly to protect their interests.",
    }
  ]
  
  return (
    <div>
      {/* Hero Section */}
      <HeroSection 
        title="About Justice Law"
        subtitle="A dedicated team of legal professionals committed to protecting your rights and interests"
        bgImage="https://images.pexels.com/photos/5668859/pexels-photo-5668859.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        cta={false}
      />
      
      {/* Our Story Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-primary-800 mb-6">Our Story</h2>
              <p className="text-lg text-secondary-700 mb-4">
                Founded in 1995 by Jonathan Pierce, Justice Law began as a small practice focused on criminal defense. With a vision of providing exceptional legal representation to people from all walks of life, the firm quickly earned a reputation for integrity, dedication, and results.
              </p>
              <p className="text-lg text-secondary-700 mb-4">
                Over the years, we've grown into a full-service law firm with experienced attorneys practicing across multiple legal areas. Our growth has been driven by a commitment to excellence and a client-centered approach that prioritizes understanding each client's unique needs.
              </p>
              <p className="text-lg text-secondary-700">
                Today, Justice Law is recognized as one of the leading firms in the region, having helped thousands of clients navigate complex legal challenges and achieve favorable outcomes. Despite our growth, we maintain the personalized service and attention to detail that has been our hallmark since day one.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img 
                src="https://images.pexels.com/photos/5668882/pexels-photo-5668882.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Justice Law Team Meeting" 
                className="rounded-lg shadow-elegant w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Our Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <SectionTitle 
            title="Our Core Values" 
            subtitle="These principles guide everything we do and shape our approach to the practice of law"
            center={true}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <AnimatedCard 
                key={index}
                delay={index * 0.1} 
                className="bg-white rounded-lg shadow-elegant p-6 text-center"
              >
                <div className="text-accent-600 mb-4">
                  <value.icon size={48} />
                </div>
                <h3 className="text-xl font-bold text-primary-800 mb-3">{value.title}</h3>
                <p className="text-secondary-600">{value.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      
      {/* Meet Our Team Section */}
      <section className="py-20">
        <div className="container-custom">
          <SectionTitle 
            title="Meet Our Team" 
            subtitle="Our experienced attorneys are dedicated to providing exceptional representation and personalized service"
            center={true}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <AnimatedCard 
                key={index}
                delay={index * 0.1} 
                className="bg-white rounded-lg shadow-elegant overflow-hidden flex flex-col md:flex-row"
              >
                <div className="md:w-1/3">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-6 md:w-2/3">
                  <h3 className="text-xl font-bold text-primary-800 mb-1">{member.name}</h3>
                  <p className="text-accent-600 font-medium mb-3">{member.position}</p>
                  <p className="text-secondary-600">{member.bio}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      
      {/* Recognition Section */}
      <section className="py-20 bg-primary-800 text-white">
        <div className="container-custom text-center">
          <SectionTitle 
            title="Recognition & Achievements" 
            subtitle="Our commitment to excellence has been recognized by numerous organizations and publications"
            center={true}
            light={true}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <AnimatedCard 
              delay={0.1} 
              className="bg-white bg-opacity-10 rounded-lg p-6 text-center backdrop-blur-sm"
            >
              <div className="text-accent-500 text-5xl font-bold mb-4">250+</div>
              <h3 className="text-xl font-bold mb-2">Successful Cases</h3>
              <p className="text-gray-300">
                We've helped hundreds of clients achieve favorable outcomes in a wide range of legal matters
              </p>
            </AnimatedCard>
            
            <AnimatedCard 
              delay={0.2} 
              className="bg-white bg-opacity-10 rounded-lg p-6 text-center backdrop-blur-sm"
            >
              <div className="text-accent-500 text-5xl font-bold mb-4">15+</div>
              <h3 className="text-xl font-bold mb-2">Industry Awards</h3>
              <p className="text-gray-300">
                Our firm and attorneys have been recognized for excellence by leading legal organizations
              </p>
            </AnimatedCard>
            
            <AnimatedCard 
              delay={0.3} 
              className="bg-white bg-opacity-10 rounded-lg p-6 text-center backdrop-blur-sm"
            >
              <div className="text-accent-500 text-5xl font-bold mb-4">98%</div>
              <h3 className="text-xl font-bold mb-2">Client Satisfaction</h3>
              <p className="text-gray-300">
                We pride ourselves on delivering exceptional service and maintaining high client satisfaction
              </p>
            </AnimatedCard>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About