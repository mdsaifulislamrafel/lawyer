/* eslint-disable react/no-unescaped-entities */
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { useState } from 'react'
import axios from "axios";
import { url } from '../utils/url';
import toast from 'react-hot-toast';
const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm()
  
  const [submitted, setSubmitted] = useState(false)
  
  const onSubmit = async (data) => {
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1500))
      const response = await axios.post(`${url}/fromData`, data)
      if(response.data.insertedId) {
        toast.success('Form submitted successfully!')
        reset()
      }
      
      // In a real application, you would send the form data to your backend here
      // Example: await axios.post('/api/contact', data)
      
      setSubmitted(true)
      reset()
      
      // Reset submission status after 5 seconds
      setTimeout(() => {
        setSubmitted(false)
      }, 5000)
    } catch (error) {
      console.error('Submission error:', error)
    }
  }
  
  return (
    <div className="bg-white rounded-lg shadow-elegant p-6 md:p-8">
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-8"
        >
          <div className="text-accent-600 text-6xl mb-4">✓</div>
          <h3 className="text-2xl font-bold text-primary-800 mb-2">Thank You!</h3>
          <p className="text-secondary-600">
            Your message has been sent successfully. We'll get back to you shortly.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="name" className="block text-secondary-700 mb-2">Full Name</label>
              <input
                id="name"
                {...register("name", { required: "Name is required" })}
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="email" className="block text-secondary-700 mb-2">Email Address</label>
              <input
                id="email"
                type="email"
                {...register("email", { 
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="phone" className="block text-secondary-700 mb-2">Phone Number</label>
              <input
                id="phone"
                type="tel"
                {...register("phone")}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-secondary-700 mb-2">Subject</label>
              <input
                id="subject"
                {...register("subject", { required: "Subject is required" })}
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent ${
                  errors.subject ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.subject && (
                <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>
              )}
            </div>
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-secondary-700 mb-2">Your Message</label>
            <textarea
              id="message"
              {...register("message", { required: "Message is required" })}
              rows="5"
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent ${
                errors.message ? "border-red-500" : "border-gray-300"
              }`}
            ></textarea>
            {errors.message && (
              <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-primary-800 hover:bg-primary-900 text-white font-medium py-3 px-4 rounded-md transition-all duration-300 ${
              isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      )}
    </div>
  )
}

export default ContactForm