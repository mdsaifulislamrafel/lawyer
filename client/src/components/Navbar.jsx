import { useState, useEffect, useContext } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import { AuthContext } from "./Provider/AuthProvider";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user } = useContext(AuthContext);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Case Results", path: "/case-results" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);

  const navbarClasses = scrolled
    ? "fixed w-full bg-white shadow-md py-3 transition-all z-50"
    : "fixed w-full bg-transparent py-5 transition-all z-50";

  return (
    <nav className={navbarClasses}>
      <div className="container-custom flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl font-bold text-primary-800">
              <span className="text-accent-600">Justice</span> Law
            </h1>
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-1">
          {menuItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `relative px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  scrolled
                    ? isActive
                      ? "text-accent-600 bg-primary-50"
                      : "text-primary-600 hover:text-accent-600 hover:bg-primary-50"
                    : isActive
                    ? "text-accent-400 bg-white bg-opacity-10"
                    : "text-white hover:text-accent-400 hover:bg-white hover:bg-opacity-10"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="ml-4 bg-accent-600 hover:bg-accent-700 text-white font-medium py-2 px-4 rounded transition-all duration-300"
              >
                Dashboard
              </Link>
            </>
          ) : (
            <>
              <a
                href="tel:+1234567890"
                className="ml-4 bg-accent-600 hover:bg-accent-700 text-white font-medium py-2 px-4 rounded transition-all duration-300"
              >
                Free Consultation
              </a>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`${
              scrolled ? "text-primary-800" : "text-white"
            } hover:text-accent-500 focus:outline-none`}
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-lg"
        >
          <div className="container-custom py-4 flex flex-col space-y-3">
            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded-md transition-all duration-300 ${
                    isActive
                      ? "text-accent-600 bg-primary-50 font-semibold"
                      : "text-primary-600 hover:text-accent-600 hover:bg-primary-50"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <a
              href="tel:+1234567890"
              className="bg-accent-600 hover:bg-accent-700 text-white text-center py-2 px-4 rounded transition-all duration-300 mt-4"
            >
              Free Consultation
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
