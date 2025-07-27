import { FaBalanceScale, FaUserTie, FaGavel, FaHandshake, FaBriefcase, FaHome } from 'react-icons/fa'
import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import AnimatedCard from '../components/AnimatedCard'

const Services = () => {
  const practiceAreas = [
    {
      id: "criminal-defense",
      icon: FaBalanceScale,
      title: "Criminal Defense",
      description: "Our criminal defense attorneys provide aggressive representation for clients facing charges ranging from misdemeanors to serious felonies. We conduct thorough investigations, challenge evidence, and develop strategic defense plans to protect your rights and freedom.",
      services: [
        "DUI/DWI Defense",
        "Drug Offenses",
        "Assault and Violent Crimes",
        "White Collar Crimes",
        "Federal Criminal Defense",
        "Juvenile Offenses"
      ]
    },
    {
      id: "family-law",
      icon: FaUserTie,
      title: "Family Law",
      description: "Our family law attorneys guide clients through sensitive family matters with compassion and expertise. We focus on achieving fair resolutions while minimizing conflict and emotional stress for all parties involved, especially children.",
      services: [
        "Divorce and Separation",
        "Child Custody and Support",
        "Alimony and Spousal Support",
        "Property Division",
        "Prenuptial Agreements",
        "Adoption and Guardianship"
      ]
    },
    {
      id: "personal-injury",
      icon: FaGavel,
      title: "Personal Injury",
      description: "When you've been injured due to someone else's negligence, our personal injury attorneys fight to secure the compensation you deserve. We handle all aspects of your claim so you can focus on recovery while we pursue justice on your behalf.",
      services: [
        "Car and Truck Accidents",
        "Slip and Fall Injuries",
        "Medical Malpractice",
        "Workplace Injuries",
        "Product Liability",
        "Wrongful Death Claims"
      ]
    },
    {
      id: "business-law",
      icon: FaHandshake,
      title: "Business Law",
      description: "Our business attorneys provide comprehensive legal services for businesses at every stage of development. From formation to growth, acquisitions, and dispute resolution, we offer practical advice and strategic solutions to support your business goals.",
      services: [
        "Business Formation and Planning",
        "Contract Drafting and Review",
        "Employment Law Compliance",
        "Mergers and Acquisitions",
        "Business Litigation",
        "Intellectual Property Protection"
      ]
    },
    {
      id: "real-estate",
      icon: FaHome,
      title: "Real Estate Law",
      description: "Our real estate attorneys handle all aspects of residential and commercial real estate transactions and disputes. We ensure your interests are protected throughout the process, from contract negotiation to closing and beyond.",
      services: [
        "Residential and Commercial Transactions",
        "Property Disputes and Litigation",
        "Landlord-Tenant Matters",
        "Real Estate Development",
        "Construction Contracts and Disputes",
        "Zoning and Land Use"
      ]
    },
    {
      id: "intellectual-property",
      icon: FaBriefcase,
      title: "Intellectual Property",
      description: "Our intellectual property attorneys help clients protect their creative works, inventions, and business identities. We develop comprehensive IP strategies to safeguard your valuable intangible assets and enforce your rights when necessary.",
      services: [
        "Trademark Registration and Defense",
        "Copyright Protection",
        "Patent Applications",
        "IP Licensing Agreements",
        "Trade Secret Protection",
        "IP Litigation and Enforcement"
      ]
    }
  ]
  
  return (
    <div>
      {/* Hero Section */}
      <HeroSection 
        title="Our Legal Services"
        subtitle="Comprehensive legal solutions tailored to your specific needs and circumstances"
        bgImage="https://images.pexels.com/photos/5668846/pexels-photo-5668846.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        cta={false}
      />
      
      {/* Practice Areas Section */}
      <section className="py-20">
        <div className="container-custom">
          <SectionTitle 
            title="Our Practice Areas" 
            subtitle="We offer a wide range of legal services to meet the diverse needs of our clients"
            center={true}
          />
          
          <div className="space-y-16">
            {practiceAreas.map((area, index) => (
              <div key={index} id={area.id} className="scroll-mt-24">
                <AnimatedCard 
                  delay={0.1}
                  className="bg-white rounded-lg shadow-elegant overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-8 bg-primary-800 text-white flex flex-col justify-center items-center text-center">
                      <div className="text-accent-500 mb-4">
                        <area.icon size={64} />
                      </div>
                      <h3 className="text-2xl font-bold mb-4">{area.title}</h3>
                      <ul className="text-gray-300 space-y-2">
                        {area.services.map((service, idx) => (
                          <li key={idx} className="flex items-center">
                            <span className="mr-2">•</span> {service}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-8 md:col-span-2">
                      <h3 className="text-2xl font-bold text-primary-800 mb-4">{area.title}</h3>
                      <p className="text-lg text-secondary-700 mb-6">
                        {area.description}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-6 rounded-lg">
                          <h4 className="font-bold text-primary-800 mb-3">Our Approach</h4>
                          <p className="text-secondary-600">
                            We begin with a comprehensive assessment of your situation, develop a customized strategy, and implement it with skill and dedication. Our goal is to achieve the best possible outcome while minimizing stress and expense.
                          </p>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-lg">
                          <h4 className="font-bold text-primary-800 mb-3">Why Choose Us</h4>
                          <p className="text-secondary-600">
                            Our attorneys in this practice area have specialized expertise and a proven track record of success. We combine in-depth knowledge of the law with personalized attention to deliver exceptional representation.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedCard>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Consultation Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom text-center">
          <SectionTitle 
            title="Schedule a Consultation" 
            subtitle="Talk to one of our experienced attorneys to discuss your legal needs and how we can help"
            center={true}
          />
          
          <div className="max-w-xl mx-auto">
            <div className="bg-white rounded-lg shadow-elegant p-8">
              <p className="text-lg text-secondary-700 mb-6">
                We offer initial consultations to discuss your case and explain how we can assist you. Our team will:
              </p>
              
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-start">
                  <div className="text-accent-600 mr-3">✓</div>
                  <span>Assess your legal situation and needs</span>
                </li>
                <li className="flex items-start">
                  <div className="text-accent-600 mr-3">✓</div>
                  <span>Explain your options and potential outcomes</span>
                </li>
                <li className="flex items-start">
                  <div className="text-accent-600 mr-3">✓</div>
                  <span>Outline our approach and fee structure</span>
                </li>
                <li className="flex items-start">
                  <div className="text-accent-600 mr-3">✓</div>
                  <span>Answer any questions you may have</span>
                </li>
              </ul>
              
              <a 
                href="/contact" 
                className="bg-primary-800 hover:bg-primary-900 text-white font-medium py-3 px-6 rounded-md transition-all duration-300 inline-block"
              >
                Request a Consultation
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services