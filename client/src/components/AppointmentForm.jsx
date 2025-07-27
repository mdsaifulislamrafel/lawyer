/* eslint-disable no-unused-vars */
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import { url } from '../utils/url'

const AppointmentForm = () => {
  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm()
  
  const services = [
    {
      category: 'Criminal Law',
      items: [
        'Criminal Defense',
        'DUI Defense',
        'Drug Offenses',
        'Violent Crimes',
        'White Collar Crimes',
        'Federal Crimes'
      ]
    },
    {
      category: 'Family Law',
      items: [
        'Divorce',
        'Child Custody',
        'Child Support',
        'Alimony',
        'Adoption',
        'Domestic Violence'
      ]
    },
    {
      category: 'Personal Injury',
      items: [
        'Car Accidents',
        'Truck Accidents',
        'Motorcycle Accidents',
        'Slip and Fall',
        'Medical Malpractice',
        'Wrongful Death'
      ]
    },
    {
      category: 'Business Law',
      items: [
        'Business Formation',
        'Contract Review',
        'Business Litigation',
        'Employment Law',
        'Intellectual Property',
        'Mergers & Acquisitions'
      ]
    }
  ]
  
  const availableTimes = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM'
  ]
  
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
      
    //   setSubmitted(true)
      reset()
      
      // Reset submission status after 5 seconds
      setTimeout(() => {
        // setSubmitted(false)
      }, 5000)
    } catch (error) {
      console.error('Submission error:', error)
    }
  }
  
  // Get tomorrow's date as minimum date for appointment
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]
  
  // Get date 30 days from now as maximum date
  const maxDate = new Date()
  maxDate.setDate(maxDate.getDate() + 30)
  const maxDateStr = maxDate.toISOString().split('T')[0]
  
  return (
    <div className="bg-white rounded-lg shadow-elegant p-6 md:p-8">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-secondary-700 mb-2">Full Name *</label>
            <input
              type="text"
              id="name"
              {...register("name", { 
                required: "Name is required",
                minLength: { value: 2, message: "Name must be at least 2 characters" }
              })}
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>
          
          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-secondary-700 mb-2">Email Address *</label>
            <input
              type="email"
              id="email"
              {...register("email", { 
                required: "Email is required",
                pattern: { 
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address"
                }
              })}
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>
          
          {/* Phone Field */}
          <div>
            <label htmlFor="phone" className="block text-secondary-700 mb-2">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              {...register("phone", { 
                required: "Phone number is required",
                pattern: { 
                  value: /^[0-9+-]+$/,
                  message: "Invalid phone number"
                }
              })}
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent ${
                errors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.phone && (
              <p className="mt-1 text-red-500 text-sm">{errors.phone.message}</p>
            )}
          </div>
          
          {/* Service Category Field */}
          <div>
            <label htmlFor="serviceCategory" className="block text-secondary-700 mb-2">Service Category *</label>
            <select
              id="serviceCategory"
              {...register("serviceCategory", { required: "Please select a service category" })}
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent ${
                errors.serviceCategory ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select Category</option>
              {services.map((category, index) => (
                <option key={index} value={category.category}>
                  {category.category}
                </option>
              ))}
            </select>
            {errors.serviceCategory && (
              <p className="mt-1 text-red-500 text-sm">{errors.serviceCategory.message}</p>
            )}
          </div>
          
          {/* Specific Service Field */}
          <div>
            <label htmlFor="service" className="block text-secondary-700 mb-2">Specific Service *</label>
            <select
              id="service"
              {...register("service", { required: "Please select a specific service" })}
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent ${
                errors.service ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select Service</option>
              {services.find(cat => cat.category === watch("serviceCategory"))?.items.map((service, index) => (
                <option key={index} value={service}>
                  {service}
                </option>
              ))}
            </select>
            {errors.service && (
              <p className="mt-1 text-red-500 text-sm">{errors.service.message}</p>
            )}
          </div>
          
          {/* Date Field */}
          <div>
            <label htmlFor="date" className="block text-secondary-700 mb-2">Preferred Date *</label>
            <input
              type="date"
              id="date"
              min={minDate}
              max={maxDateStr}
              {...register("date", { required: "Please select a date" })}
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent ${
                errors.date ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.date && (
              <p className="mt-1 text-red-500 text-sm">{errors.date.message}</p>
            )}
          </div>
          
          {/* Time Field */}
          <div>
            <label htmlFor="time" className="block text-secondary-700 mb-2">Preferred Time *</label>
            <select
              id="time"
              {...register("time", { required: "Please select a time" })}
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent ${
                errors.time ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select Time</option>
              {availableTimes.map((time, index) => (
                <option key={index} value={time}>{time}</option>
              ))}
            </select>
            {errors.time && (
              <p className="mt-1 text-red-500 text-sm">{errors.time.message}</p>
            )}
          </div>
        </div>
        
        {/* Message Field */}
        <div>
          <label htmlFor="message" className="block text-secondary-700 mb-2">Case Details</label>
          <textarea
            id="message"
            rows="4"
            {...register("message")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent"
          ></textarea>
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full bg-primary-800 hover:bg-primary-900 text-white font-medium py-3 px-4 rounded-md transition-all duration-300 ${
            isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting ? 'Scheduling...' : 'Schedule Appointment'}
        </button>
        
        <p className="text-sm text-secondary-500 text-center mt-4">
          * Required fields
        </p>
      </form>
    </div>
  )
}

export default AppointmentForm