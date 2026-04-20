// Projects.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  // Color scheme (matching with home page)
  const colors = {
    from: 'from-blue-600',
    to: 'to-cyan-600',
    primary: '#2563eb',
    secondary: '#06b6d4'
  };

  // Frontend Projects Data with REAL images
  const projects = [
    {
      id: 1,
      title: "Modern E-Commerce UI",
      category: "react",
      categoryName: "React.js",
      description: "Complete e-commerce frontend with shopping cart, product filtering, and responsive design",
      fullDescription: "A modern e-commerce frontend application built with React.js and Redux. Features include product listing, filtering by category and price, shopping cart functionality, wishlist, user authentication, and checkout process. The UI is fully responsive and optimized for performance.",
      icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6M17 13l1.5 6M9 21h6M12 18v3",
      tags: ["React", "Redux", "Tailwind CSS", "Axios"],
      color: "from-blue-500 to-cyan-500",
      image: "e commerce.avif",
      demoLink: "#",
      codeLink: "#",
      features: [
        "Product Listing with Filters",
        "Shopping Cart Management",
        "Wishlist Functionality",
        "User Authentication",
        "Checkout Process",
        "Order Summary",
        "Responsive Design"
      ],
      techStack: ["React.js", "Redux Toolkit", "Tailwind CSS", "Axios", "React Router"]
    },
    {
      id: 2,
      title: "AI Dashboard UI",
      category: "nextjs",
      categoryName: "Next.js",
      description: "Modern dashboard with charts, analytics, dark mode, and real-time data visualization",
      fullDescription: "A sophisticated dashboard application built with Next.js featuring real-time analytics, interactive charts, dark mode support, and data visualization. Includes user management, analytics dashboard, settings panel, and responsive layout.",
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
      tags: ["Next.js", "Chart.js", "Tailwind", "Recharts"],
      color: "from-purple-500 to-pink-500",
      image: "dashboard.webp",
      demoLink: "#",
      codeLink: "#",
      features: [
        "Real-time Analytics Dashboard",
        "Interactive Charts & Graphs",
        "Dark/Light Mode Toggle",
        "User Management System",
        "Data Export",
        "Responsive Design"
      ],
      techStack: ["Next.js", "TypeScript", "Chart.js", "Recharts", "Tailwind CSS"]
    },
    {
      id: 3,
      title: "Social Media App UI",
      category: "react",
      categoryName: "React.js",
      description: "Cross-platform social media UI with feeds, stories, messaging, and real-time updates",
      fullDescription: "A complete social media frontend application with features like news feed, stories, direct messaging, notifications, user profiles, and real-time updates. Built with React and Socket.io for real-time communication.",
      icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
      tags: ["React", "Socket.io", "Redux", "Tailwind"],
      color: "from-green-500 to-teal-500",
      image: "media app.avif",
      demoLink: "#",
      codeLink: "#",
      features: [
        "News Feed with Infinite Scroll",
        "Stories Feature",
        "Real-time Messaging",
        "Push Notifications",
        "User Profiles",
        "Like, Comment, Share"
      ],
      techStack: ["React.js", "Redux Toolkit", "Socket.io-client", "Tailwind CSS"]
    },
    {
      id: 4,
      title: "3D Portfolio Website",
      category: "threejs",
      categoryName: "Three.js",
      description: "Stunning 3D portfolio with Three.js animations, GSAP scroll effects, and interactive elements",
      fullDescription: "An immersive 3D portfolio website featuring Three.js animations, GSAP scroll-triggered effects, particle systems, and interactive 3D models. Includes smooth transitions, parallax effects, and responsive design.",
      icon: "M4 16l4-4-4-4M20 8l-4 4 4 4",
      tags: ["Three.js", "GSAP", "React", "Tailwind"],
      color: "from-orange-500 to-red-500",
      image: "portfolio.jpg",
      demoLink: "#",
      codeLink: "#",
      features: [
        "3D Animations with Three.js",
        "GSAP Scroll Animations",
        "Parallax Effects",
        "Interactive 3D Models",
        "Particle System",
        "Smooth Page Transitions"
      ],
      techStack: ["React.js", "Three.js", "GSAP", "Tailwind CSS"]
    },
    {
      id: 5,
      title: "Admin Dashboard",
      category: "tailwind",
      categoryName: "Tailwind CSS",
      description: "Complete admin panel with tables, forms, charts, and data visualization components",
      fullDescription: "A comprehensive admin dashboard with user management, analytics, settings panel, data tables, forms with validation, and various chart types. Built with modular components and fully responsive.",
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      tags: ["React", "Tailwind", "Recharts", "React Table"],
      color: "from-indigo-500 to-purple-500",
      image: "admin dashboard.webp",
      demoLink: "#",
      codeLink: "#",
      features: [
        "User Management CRUD",
        "Analytics Dashboard",
        "Settings Panel",
        "Data Tables with Sorting",
        "Form Validation",
        "Charts & Graphs"
      ],
      techStack: ["React.js", "Tailwind CSS", "Recharts", "React Table"]
    },
    {
      id: 6,
      title: "Real-time Chat App",
      category: "react",
      categoryName: "React.js",
      description: "Modern chat application with real-time messaging, typing indicators, and online status",
      fullDescription: "A feature-rich chat application with real-time messaging capabilities. Includes one-on-one and group chats, typing indicators, read receipts, online/offline status, file sharing, and message reactions.",
      icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
      tags: ["React", "Socket.io", "Node.js", "MongoDB"],
      color: "from-pink-500 to-rose-500",
      image: "chat app.jpg",
      demoLink: "#",
      codeLink: "#",
      features: [
        "Real-time Messaging",
        "Typing Indicators",
        "Read Receipts",
        "Online/Offline Status",
        "File Sharing",
        "Group Chats"
      ],
      techStack: ["React.js", "Socket.io-client", "Node.js", "Express", "MongoDB"]
    },
    {
      id: 7,
      title: "Task Management App",
      category: "react",
      categoryName: "React.js",
      description: "Productivity app with drag-and-drop, task boards, deadlines, and team collaboration",
      fullDescription: "A Trello-like task management application with drag-and-drop functionality, multiple boards, task assignments, due dates, labels, checklists, and team collaboration features.",
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      tags: ["React", "DnD Kit", "Redux", "Tailwind"],
      color: "from-emerald-500 to-green-500",
      image: "magament.jpg",
      demoLink: "#",
      codeLink: "#",
      features: [
        "Drag & Drop Tasks",
        "Multiple Boards",
        "Task Assignment",
        "Due Dates & Reminders",
        "Labels & Priorities",
        "Team Collaboration"
      ],
      techStack: ["React.js", "Redux Toolkit", "DnD Kit", "Tailwind CSS"]
    },
    {
      id: 8,
      title: "Weather App",
      category: "api",
      categoryName: "API Integration",
      description: "Weather application with 7-day forecast, interactive maps, and location search",
      fullDescription: "A beautiful weather application that provides current weather conditions, 7-day forecast, hourly forecast, interactive radar maps, and location-based search. Uses OpenWeatherMap API.",
      icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.5 5.5 0 10-10.78 2.043A4 4 0 003 15z",
      tags: ["React", "API", "Chart.js", "Geolocation"],
      color: "from-sky-500 to-blue-500",
      image: "weather (1).jpg",
      demoLink: "#",
      codeLink: "#",
      features: [
        "Current Weather Conditions",
        "7-day Forecast",
        "Hourly Forecast",
        "Location Search",
        "Geolocation Support",
        "Weather Alerts"
      ],
      techStack: ["React.js", "OpenWeatherMap API", "Chart.js", "Axios", "Tailwind CSS"]
    }
  ];

  // Filter categories
  const categories = [
    { id: 'all', name: 'All Projects', icon: 'M4 6h16M4 12h16M4 18h16', count: projects.length },
    { id: 'react', name: 'React.js', icon: 'M12 2L2 7l10 5 10-5-10-5z', count: projects.filter(p => p.category === 'react').length },
    { id: 'nextjs', name: 'Next.js', icon: 'M9 12l2 2 4-4', count: projects.filter(p => p.category === 'nextjs').length },
    { id: 'threejs', name: 'Three.js', icon: 'M4 16l4-4-4-4M20 8l-4 4 4 4', count: projects.filter(p => p.category === 'threejs').length },
    { id: 'tailwind', name: 'Tailwind CSS', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', count: projects.filter(p => p.category === 'tailwind').length },
    { id: 'api', name: 'API Integration', icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.66 0 3-4 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4-3-9s1.34-9 3-9', count: projects.filter(p => p.category === 'api').length }
  ];

  // Filter projects
  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' || project.category === filter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  // Open modal
  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  // Close on escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      
      {/* Hero Section */}
      <div className={`relative bg-gradient-to-r ${colors.from} ${colors.to} text-white py-20 overflow-hidden`}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fadeInUp">
            My Frontend Projects
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto animate-fadeInUp">
            Explore my portfolio of modern web applications and frontend innovations
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Search and Filter Section */}
        <div className="mb-12">
          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search projects by title, tech, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-5 py-3 pl-12 bg-white/80 backdrop-blur-sm border border-blue-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
              />
              <svg className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Category Filters - Scrollable on mobile */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`group px-4 md:px-5 py-2 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 text-sm md:text-base ${
                  filter === cat.id
                    ? `bg-gradient-to-r ${colors.from} ${colors.to} text-white shadow-lg scale-105`
                    : 'bg-white/80 backdrop-blur-sm text-gray-600 hover:bg-blue-100'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={cat.icon} />
                </svg>
                {cat.name}
                <span className={`text-xs ml-1 ${filter === cat.id ? 'text-white/80' : 'text-gray-400'}`}>
                  ({cat.count})
                </span>
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex justify-end mt-6 gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all duration-300 ${
                viewMode === 'grid' ? `bg-gradient-to-r ${colors.from} ${colors.to} text-white` : 'bg-white/80 text-gray-600'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all duration-300 ${
                viewMode === 'list' ? `bg-gradient-to-r ${colors.from} ${colors.to} text-white` : 'bg-white/80 text-gray-600'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Projects Count */}
        <div className="text-center mb-8">
          <p className="text-gray-500">
            Showing <span className="font-bold text-blue-600">{filteredProjects.length}</span> of {projects.length} projects
          </p>
        </div>

        {/* Projects Grid/List View */}
        {filteredProjects.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 cursor-pointer"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                  onClick={() => openModal(project)}
                >
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => {
                        e.target.src = `https://images.pexels.com/photos/4397843/pexels-photo-4397843.jpeg?w=600&h=400&fit=crop`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-4 right-4">
                      <div className={`px-3 py-1 bg-gradient-to-r ${project.color} rounded-full text-white text-xs font-semibold`}>
                        {project.categoryName}
                      </div>
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-6">
                    <div className={`w-12 h-12 bg-gradient-to-r ${project.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500`}>
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={project.icon} />
                      </svg>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>
                    
                    {/* View Details Button */}
                    <button className={`w-full px-4 py-2 bg-gradient-to-r ${colors.from} ${colors.to} text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all duration-300`}>
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // List View
            <div className="space-y-4">
              {filteredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-x-2 cursor-pointer"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                  onClick={() => openModal(project)}
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/4 h-48 md:h-auto overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                          e.target.src = `https://images.pexels.com/photos/4397843/pexels-photo-4397843.jpeg?w=600&h=400&fit=crop`;
                        }}
                      />
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className={`inline-block px-3 py-1 bg-gradient-to-r ${project.color} rounded-full text-white text-xs font-semibold mb-2`}>
                            {project.categoryName}
                          </div>
                          <h3 className="text-xl font-bold group-hover:text-blue-600 transition-colors duration-300">
                            {project.title}
                          </h3>
                        </div>
                        <div className={`w-10 h-10 bg-gradient-to-r ${project.color} rounded-xl flex items-center justify-center`}>
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={project.icon} />
                          </svg>
                        </div>
                      </div>
                      <p className="text-gray-500 text-sm leading-relaxed mb-3 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.tags.slice(0, 4).map((tag, i) => (
                          <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button className={`px-4 py-2 bg-gradient-to-r ${colors.from} ${colors.to} text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all duration-300`}>
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="text-center py-20">
            <div className={`w-24 h-24 bg-gradient-to-r ${colors.from} ${colors.to} rounded-full flex items-center justify-center mx-auto mb-6`}>
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Projects Found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Project Modal */}
        {isModalOpen && selectedProject && (
          <div className="fixed inset-0 z-50 overflow-y-auto" onClick={closeModal}>
            <div className="min-h-screen px-4 flex items-center justify-center py-20">
              <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={closeModal}></div>
              
              <div className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto z-10" onClick={(e) => e.stopPropagation()}>
                {/* Modal Header Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = `https://images.pexels.com/photos/4397843/pexels-photo-4397843.jpeg?w=600&h=400&fit=crop`;
                    }}
                  />
                  <button
                    onClick={closeModal}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 z-10"
                  >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <div className={`inline-block px-3 py-1 bg-gradient-to-r ${selectedProject.color} rounded-full text-white text-xs font-semibold mb-2`}>
                      {selectedProject.categoryName}
                    </div>
                    <h2 className="text-3xl font-bold text-white">{selectedProject.title}</h2>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-6 md:p-8">
                  {/* Description */}
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Project Overview</h3>
                    <p className="text-gray-600 leading-relaxed">{selectedProject.fullDescription}</p>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Key Features</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {selectedProject.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-600 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-4">
                    <a 
                      href={selectedProject.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex-1 px-6 py-3 bg-gradient-to-r ${colors.from} ${colors.to} text-white rounded-xl font-semibold text-center hover:shadow-2xl hover:scale-105 transition-all duration-300`}
                    >
                      Live Demo
                    </a>
                    <a 
                      href={selectedProject.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-xl font-semibold text-center hover:bg-blue-50 transition-all duration-300"
                    >
                      View Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className={`bg-gradient-to-r ${colors.from} ${colors.to} rounded-3xl p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105`}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Have a Project in Mind?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
              Let's collaborate and bring your frontend ideas to life with cutting-edge solutions
            </p>
            <Link 
              to="/contact" 
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-full font-semibold hover:shadow-2xl hover:scale-110 transition-all duration-300"
            >
              Start a Project
            </Link>
          </div>
        </div>
        
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-pulse {
          animation: pulse 3s ease-in-out infinite;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Projects;