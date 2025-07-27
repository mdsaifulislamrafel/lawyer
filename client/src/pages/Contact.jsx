/* eslint-disable react/no-unescaped-entities */
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import AppointmentForm from '../components/AppointmentForm'
import AnimatedCard from '../components/AnimatedCard'

const Contact = () => {
  const contactInfo = [
    {
      icon: FaPhone,
      title: "Phone",
      details: "(123) 456-7890",
      link: "tel:+1234567890"
    },
    {
      icon: FaEnvelope,
      title: "Email",
      details: "info@justicelaw.com",
      link: "mailto:info@justicelaw.com"
    },
    {
      icon: FaMapMarkerAlt,
      title: "Office",
      details: "123 Legal Avenue, Suite 101, New York, NY 10001",
      link: "https://maps.google.com/?q=123+Legal+Avenue+New+York+NY+10001"
    },
    {
      icon: FaClock,
      title: "Hours",
      details: "Monday-Friday: 9am-6pm\nSaturday: 10am-2pm\nSunday: Closed",
      link: null
    }
  ]
  
  return (
    <div>
      {/* Hero Section */}
      <HeroSection 
        title="Contact Us"
        subtitle="Get in touch with our team to discuss your legal needs"
        bgImage="https://images.pexels.com/photos/5699376/pexels-photo-5699376.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        cta={false}
      />
      
      {/* Contact Info Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionTitle 
                title="Get In Touch" 
                subtitle="We're here to help. Contact us through any of these channels or use the form to send us a message."
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {contactInfo.map((item, index) => (
                  <AnimatedCard 
                    key={index}
                    delay={index * 0.1} 
                    className="bg-white rounded-lg shadow-elegant p-6"
                    whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                  >
                    <div className="flex items-start">
                      <div className="text-accent-600 mr-4">
                        <item.icon size={28} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-primary-800 mb-2">{item.title}</h3>
                        {item.link ? (
                          <a 
                            href={item.link} 
                            className="text-secondary-700 hover:text-primary-800 transition-colors"
                            target={item.title === "Office" ? "_blank" : "_self"}
                            rel={item.title === "Office" ? "noopener noreferrer" : ""}
                          >
                            {item.details.split('\n').map((line, i) => (
                              <div key={i}>{line}</div>
                            ))}
                          </a>
                        ) : (
                          <div className="text-secondary-700">
                            {item.details.split('\n').map((line, i) => (
                              <div key={i}>{line}</div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </AnimatedCard>
                ))}
              </div>
              
              <div className="bg-primary-800 text-white rounded-lg shadow-elegant p-6">
                <h3 className="text-xl font-bold mb-4">Free Initial Consultation</h3>
                <p className="mb-4">
                  We offer a free initial consultation to discuss your case and explain how we can help. 
                  During this consultation, we'll assess your legal situation, explain your options, 
                  and answer any questions you may have.
                </p>
                <p>
                  Call us at <a href="tel:+1234567890" className="text-accent-400 hover:text-accent-300 transition-colors">(123) 456-7890</a> to schedule yours today.
                </p>
              </div>
            </div>
            
            <div>
              <SectionTitle 
                title="Schedule an Appointment" 
                subtitle="Book a consultation with our experienced attorneys"
              />
              
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
      
      {/* Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <SectionTitle 
            title="Our Location" 
            subtitle="We're conveniently located in downtown New York, easily accessible by public transportation"
            center={true}
          />
          
          <div className="rounded-lg overflow-hidden shadow-elegant h-[400px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193578.74109041138!2d-74.11976373946234!3d40.697403441436294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1650000000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact