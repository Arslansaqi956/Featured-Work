// Contact.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [gradientPosition, setGradientPosition] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    budget: '',
    service: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [focusedField, setFocusedField] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);

  // Premium Color Scheme
  const colors = {
    from: 'from-blue-600',
    to: 'to-cyan-600',
    fromLight: 'from-blue-50',
    toLight: 'to-cyan-50',
    primary: '#2563eb',
    secondary: '#06b6d4',
    dark: '#1e3a8a',
    light: '#eff6ff',
    bgGradient: 'from-blue-100 via-cyan-50 to-indigo-100',
    accent: 'from-blue-600 to-cyan-600'
  };

  // WhatsApp Number
  const whatsappNumber = "923071567817";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  // Social Media Links - Direct Homepages (No Login Required)
  const socialLinks = {
    facebook: "https://www.facebook.com/",
  };

  const profileImage = "Arslan.png";

  useEffect(() => {
    const interval = setInterval(() => {
      setGradientPosition((prev) => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setMousePosition({ x, y });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    setTimeout(() => {
      console.log('Form submitted:', formData);
      setSubmitStatus('success');
      setIsSubmitting(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        budget: '',
        service: ''
      });
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  // Direct link handlers - opens homepage directly
  const handleSocialClick = (url) => {
    window.open(url, '_blank');
  };

  const handleGitHubClick = () => {
    window.open(socialLinks.github, '_blank');
  };

  // Contact methods
  const contactMethods = [
    {
      icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Email",
      info: "arslansaqi956@gmail.com",
      action: "mailto:arslansaqi956@gmail.com",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
      title: "Phone",
      info: "+92 3071567817",
      action: "tel:+923071567817",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z",
      title: "WhatsApp",
      info: "+92 3071567817",
      action: whatsappLink,
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
      title: "LinkedIn",
      info: "LinkedIn Profile",
      action: socialLinks.linkedin,
      color: "from-blue-600 to-blue-800"
    }
  ];

  const serviceOptions = [
    "Select a service",
    "React.js Development",
    "Next.js Development",
    "UI/UX Design",
    "Mobile App UI",
    "Performance Optimization",
    "Frontend Consulting",
    "Full Website Development"
  ];

  const budgetOptions = [
    "Select budget range",
    "$500 - $1,000",
    "$1,000 - $3,000",
    "$3,000 - $5,000",
    "$5,000 - $10,000",
    "$10,000+"
  ];

  const faqs = [
    {
      q: "What's your typical project timeline?",
      a: "Project timelines vary based on complexity. A typical website takes 2-4 weeks, while complex web applications may take 6-12 weeks. I'll provide a detailed timeline after understanding your requirements."
    },
    {
      q: "Do you offer post-launch support?",
      a: "Yes! I provide 3 months of free support for all projects, including bug fixes and minor updates. Ongoing maintenance packages are also available."
    },
    {
      q: "How do you handle revisions?",
      a: "I offer unlimited revisions during the development phase and 2 rounds of revisions after the initial delivery to ensure you're completely satisfied."
    },
    {
      q: "What technologies do you specialize in?",
      a: "I specialize in React.js, Next.js, Tailwind CSS, TypeScript, and modern frontend technologies. I also work with Vue.js and Angular when needed."
    },
    {
      q: "Do you work with international clients?",
      a: "Absolutely! I work with clients worldwide and have experience collaborating across different time zones. Communication is key to successful projects."
    }
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${colors.fromLight} via-white ${colors.toLight} transition-all duration-1000 relative overflow-hidden`}>
      
      <div className={`absolute inset-0 bg-gradient-to-br ${colors.bgGradient} transition-all duration-1000`}></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-black/5 via-transparent to-black/5"></div>
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl opacity-40 animate-pulse" style={{ background: `radial-gradient(circle, ${colors.primary}, ${colors.secondary})` }}></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl opacity-40 animate-pulse delay-1000" style={{ background: `radial-gradient(circle, ${colors.secondary}, ${colors.primary})` }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-30 animate-pulse" style={{ background: `radial-gradient(circle, ${colors.primary}, transparent)` }}></div>
      </div>
      
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="h-full w-full" style={{
          backgroundImage: `repeating-linear-gradient(45deg, ${colors.primary} 0px, ${colors.primary} 2px, transparent 2px, transparent 8px)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      
      <div className="absolute inset-0">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              backgroundColor: i % 3 === 0 ? colors.primary : (i % 3 === 1 ? colors.secondary : colors.dark),
              width: `${Math.random() * 5 + 1}px`,
              height: `${Math.random() * 5 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 6}s`,
              opacity: 0.2 + Math.random() * 0.3
            }}
          ></div>
        ))}
      </div>

      {/* Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fadeInUp" onClick={() => setShowImageModal(false)}>
          <div className="relative max-w-md mx-4 bg-white rounded-3xl shadow-2xl overflow-hidden animate-scaleUp" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setShowImageModal(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 shadow-lg"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="relative">
              <div className="w-96 h-96 overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100">
                <img 
                  src={profileImage}
                  alt="Muhammad Arslan"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/40 via-transparent to-transparent"></div>
            </div>
            <div className="p-6 text-center bg-white">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Muhammad Arslan
              </h3>
              <p className="text-gray-500 mt-1">Frontend Developer</p>
              <div className="mt-4 flex justify-center gap-2">
                <span className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-xs">React.js</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-xs">Next.js</span>
                <span className="px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-xs">Tailwind CSS</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 relative z-10">
        
        {/* Hero Section */}
        <div 
          className="relative mb-20 text-center"
          onMouseMove={handleMouseMove}
          style={{
            transform: `perspective(1000px) rotateX(${mousePosition.y * 0.1}deg) rotateY(${mousePosition.x * 0.1}deg)`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          <div className={`absolute -inset-20 bg-gradient-to-r ${colors.accent} rounded-full blur-3xl animate-pulse opacity-20`}></div>
          
          <div className="relative">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fadeInUp">
              <span className="text-gray-800">Let's Work</span>
              <br />
              <span className={`bg-gradient-to-r ${colors.from} ${colors.to} bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]`}>
                Together
              </span>
            </h1>
            
            <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed animate-fadeInUp">
              Have a project in mind? I'd love to hear about it. Let's create something amazing together.
              Fill out the form below and I'll get back to you within 24 hours.
            </p>
          </div>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-20">
          {contactMethods.map((method, idx) => (
            <a
              key={idx}
              href={method.action}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fadeInUp overflow-hidden"
              style={{ animationDelay: `${0.1 + idx * 0.1}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${method.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <div className={`w-14 h-14 mx-auto bg-gradient-to-r ${method.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={method.icon} />
                </svg>
              </div>
              
              <h3 className="text-lg font-bold mb-1 group-hover:text-blue-600 transition-colors duration-300">
                {method.title}
              </h3>
              
              <p className="text-gray-500 text-sm group-hover:text-gray-700 transition-colors duration-300">
                {method.info}
              </p>
            </a>
          ))}
        </div>

        {/* Contact Form and Info Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          
          {/* Contact Form */}
          <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 md:p-8 hover:shadow-2xl transition-all duration-500">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  Send a Message
                </h2>
                <p className="text-gray-500">
                  Fill out the form and I'll respond within 24 hours
                </p>
              </div>

              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl animate-fadeInUp">
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-green-800">Message Sent Successfully!</p>
                      <p className="text-sm text-green-600">Thank you for reaching out. I'll get back to you soon.</p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className={`relative transition-all duration-300 ${focusedField === 'name' ? 'transform scale-[1.02]' : ''}`}>
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                      placeholder="Muhammad Arslan"
                    />
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className={`relative transition-all duration-300 ${focusedField === 'email' ? 'transform scale-[1.02]' : ''}`}>
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                      placeholder="arslansaqi956@gmail.com"
                    />
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Service Interested In
                  </label>
                  <div className={`relative transition-all duration-300 ${focusedField === 'service' ? 'transform scale-[1.02]' : ''}`}>
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('service')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full pl-10 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 appearance-none"
                    >
                      {serviceOptions.map((option, idx) => (
                        <option key={idx} value={option === "Select a service" ? "" : option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Budget Range
                  </label>
                  <div className={`relative transition-all duration-300 ${focusedField === 'budget' ? 'transform scale-[1.02]' : ''}`}>
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('budget')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full pl-10 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 appearance-none"
                    >
                      {budgetOptions.map((option, idx) => (
                        <option key={idx} value={option === "Select budget range" ? "" : option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <div className={`relative transition-all duration-300 ${focusedField === 'subject' ? 'transform scale-[1.02]' : ''}`}>
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('subject')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                      placeholder="Project Discussion"
                    />
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <div className={`relative transition-all duration-300 ${focusedField === 'message' ? 'transform scale-[1.02]' : ''}`}>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      required
                      rows="5"
                      className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 resize-none"
                      placeholder="Tell me about your project..."
                    ></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full relative overflow-hidden px-8 py-4 bg-gradient-to-r ${colors.from} ${colors.to} rounded-xl text-white font-semibold transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed`}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </span>
                  <div className={`absolute inset-0 bg-gradient-to-r ${colors.to} ${colors.from} transform translate-x-full group-hover:translate-x-0 transition-transform duration-300`}></div>
                </button>
              </form>

              <div className="mt-6 p-4 bg-blue-50/50 rounded-xl">
                <p className="text-xs text-gray-500 text-center">
                  <span className="font-semibold text-blue-600">Note:</span> I typically respond within 24 hours. 
                  For urgent inquiries, please call or WhatsApp me directly.
                </p>
              </div>
            </div>
          </div>

          {/* Info & FAQ Section */}
          <div className="space-y-8 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 md:p-8 hover:shadow-2xl transition-all duration-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Availability</h3>
                  <p className="text-gray-500">Currently accepting new projects</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Monday - Friday</span>
                  <span className="font-semibold text-gray-900">9:00 AM - 6:00 PM (PKT)</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Response Time</span>
                  <span className="font-semibold text-green-600">Within 24 hours</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Project Capacity</span>
                  <span className="font-semibold text-blue-600">2-3 projects/month</span>
                </div>
              </div>
            </div>

            {/* WhatsApp Quick Response Card */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl p-6 md:p-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Chat on WhatsApp</h3>
                <p className="text-gray-600 mb-4">
                  Get quick replies on WhatsApp. Click the button below to start chatting!
                </p>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  Start WhatsApp Chat
                </a>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h3>
              </div>
              
              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <details key={idx} className="group">
                    <summary className="flex justify-between items-center cursor-pointer list-none p-3 rounded-lg hover:bg-gray-50 transition-colors duration-300">
                      <span className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                        {faq.q}
                      </span>
                      <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <p className="text-gray-500 text-sm leading-relaxed p-3 pt-0">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            {/* Social Links - Direct Homepages (No Login Required) */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">Connect With Me</h3>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => handleSocialClick(socialLinks.facebook)}
                  className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:scale-110 hover:bg-blue-700 transition-all duration-300 cursor-pointer"
                  aria-label="Visit Facebook Homepage"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879v-6.99h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.99C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </button>
              </div>
              <p className="text-xs text-gray-400 text-center mt-4">
                Click any icon to visit the platform's homepage
              </p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 text-center">Based in Pakistan</h3>
              <p className="text-gray-500 text-center mt-1">Available for remote work worldwide</p>
            </div>
            <div className="h-64 bg-gradient-to-br from-blue-100 to-cyan-100 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-16 h-16 text-blue-400 mx-auto mb-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/>
                  </svg>
                  <p className="text-gray-600">Okara, Pakistan (GMT+5)</p>
                  <p className="text-sm text-gray-400 mt-1">Available for remote collaboration worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
          <div className={`bg-gradient-to-r ${colors.from} ${colors.to} rounded-3xl p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105`}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
              Let's discuss your ideas and turn them into reality. Get a free quote today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:arslansaqi956@gmail.com"
                className="inline-block px-8 py-3 bg-white text-blue-600 rounded-full font-semibold hover:shadow-2xl hover:scale-110 hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-600 hover:text-white transition-all duration-300"
              >
                Email Me Directly
              </a>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-green-600 text-white rounded-full font-semibold hover:shadow-2xl hover:scale-110 hover:bg-green-700 transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  WhatsApp Me
                </span>
              </a>
            </div>
          </div>
        </div>
        
      </div>

      <style jsx global>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-15px) translateX(10px); }
          50% { transform: translateY(-25px) translateX(-5px); }
          75% { transform: translateY(-10px) translateX(15px); }
        }
        
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; opacity: 0; }
        .animate-scaleUp { animation: scaleUp 0.3s ease-out forwards; }
        .animate-float { animation: float 5s ease-in-out infinite; }
        .animate-gradient { background-size: 200% auto; animation: gradient 3s linear infinite; }
        .delay-1000 { animation-delay: 1s; }
        .delay-100 { animation-delay: 0.1s; }
        
        details summary::-webkit-details-marker { display: none; }
        
        html { scroll-behavior: smooth; }
        
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: linear-gradient(to bottom, #e0f2fe, #bfdbfe); border-radius: 5px; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #2563eb, #06b6d4); border-radius: 5px; }
        ::-webkit-scrollbar-thumb:hover { background: linear-gradient(to bottom, #1d4ed8, #0891b2); }
      `}</style>
    </div>
  );
};

export default Contact;