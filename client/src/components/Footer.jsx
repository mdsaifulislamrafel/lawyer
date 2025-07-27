import { Link } from 'react-router-dom'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="bg-primary-800 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1 - About */}
          <div>
            <Link to={"/login"}><h3 className="text-xl font-serif font-bold mb-4">Justice Law</h3></Link>
            <p className="text-gray-300 mb-4">
              Providing exceptional legal services with integrity and dedication.
              We fight for your rights and ensure justice is served.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-accent-500 transition-colors">
                <FaFacebookF />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent-500 transition-colors">
                <FaTwitter />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent-500 transition-colors">
                <FaLinkedinIn />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent-500 transition-colors">
                <FaInstagram />
              </a>
            </div>
          </div>
          
          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/case-results" className="text-gray-300 hover:text-white transition-colors">Case Results</Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-300 hover:text-white transition-colors">Blog</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link>
              </li>
            </ul>
          </div>
          
          {/* Column 3 - Practice Areas */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-4">Practice Areas</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white transition-colors">
                  Criminal Defense
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white transition-colors">
                  Family Law
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white transition-colors">
                  Personal Injury
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white transition-colors">
                  Business Law
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white transition-colors">
                  Real Estate Law
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white transition-colors">
                  Intellectual Property
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Column 4 - Contact */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 text-accent-500" />
                <span className="text-gray-300">
                  123 Legal Avenue, Suite 101<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center">
                <FaPhone className="mr-3 text-accent-500" />
                <a href="tel:+1234567890" className="text-gray-300 hover:text-white transition-colors">
                  (123) 456-7890
                </a>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-3 text-accent-500" />
                <a href="mailto:info@justicelaw.com" className="text-gray-300 hover:text-white transition-colors">
                  info@justicelaw.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="bg-primary-900 py-4">
        <div className="container-custom text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} Justice Law. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer