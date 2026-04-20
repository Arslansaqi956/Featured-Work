import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
const profileImage = "Arslan.png";

const Home = () => {
  const [gradientPosition, setGradientPosition] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [statsVisible, setStatsVisible] = useState(false);
  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    experience: 0,
    components: 0
  });

  // Frontend Developer Roles
  const roles = [
    "Frontend Developer",
    "React Specialist",
    "UI/UX Expert",
    "Next.js Developer"
  ];

  // Stats to animate
  const statsTargets = {
    projects: 150,
    clients: 80,
    experience: 3,
    components: 100
  };

  // Team Members Data - Frontend Related Only
  const teamMembers = [
    {
      id: 1,
      name: "Muhammad Arslan",
      role: "Lead Frontend Developer",
      experience: "",
      projects: "",
      image: "Arslan.png",
      bio: "Expert in React, Next.js, and modern frontend technologies",
      skills: ["React", "Next.js", "JavaScript"]
    },
    {
      id: 2,
      name: "Sajid Farooq",
      role: "UI/UX Designer",
      experience: "",
      projects: "",
      image: "Sajid.jpeg",
      bio: "Creating beautiful and intuitive user interfaces",
      skills: ["Figma", "Adobe XD", "Tailwind"]
    },
    {
      id: 3,
      name: "Muhammad Basit",
      role: "Social Media App UI",
      experience: "",
      projects: "",
      image: "Basit.jpeg",
      bio: "Cross-platform mobile app UI with smooth animations and gestures.",
      skills: ["React Native", "Redux", "Firebase"]
    },
    {
      id: 4,
      name: "Mirza Ahmad",
      role: "Frontend Performance Expert",
      experience: "",
      projects: "",
      image: "mirza.jpeg",
      bio: "Specialized in performance optimization and Core Web Vitals",
      skills: ["Web Vitals", "Lighthouse", "Code Splitting"]
    }
  ];

  // Typing Animation
  useEffect(() => {
    const currentWord = roles[wordIndex];
    let timeout;

    if (isDeleting) {
      timeout = setTimeout(() => {
        setTypedText(prev => prev.slice(0, -1));
        if (typedText === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % roles.length);
        }
      }, 80);
    } else {
      timeout = setTimeout(() => {
        setTypedText(prev => currentWord.slice(0, prev.length + 1));
        if (typedText === currentWord) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }, 120);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, wordIndex]);

  // Gradient animation
  useEffect(() => {
    const interval = setInterval(() => {
      setGradientPosition((prev) => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Stats counter animation on scroll
  useEffect(() => {
    const handleScroll = () => {
      const statsSection = document.getElementById('stats-section');
      if (statsSection) {
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && !statsVisible) {
          setStatsVisible(true);
          const duration = 2000;
          const step = 30;
          const increments = {
            projects: statsTargets.projects / (duration / step),
            clients: statsTargets.clients / (duration / step),
            experience: statsTargets.experience / (duration / step),
            components: statsTargets.components / (duration / step)
          };
          
          let current = { projects: 0, clients: 0, experience: 0, components: 0 };
          const timer = setInterval(() => {
            let allCompleted = true;
            Object.keys(current).forEach(key => {
              if (current[key] < statsTargets[key]) {
                current[key] = Math.min(current[key] + increments[key], statsTargets[key]);
                allCompleted = false;
              }
            });
            setCounters({ ...current });
            if (allCompleted) clearInterval(timer);
          }, step);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [statsVisible]);

  // Mouse move for 3D effect
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setMousePosition({ x, y });
  };

  const colors = {
    from: 'from-indigo-600',
    to: 'to-purple-600',
    fromAlt: 'from-rose-600',
    toAlt: 'to-orange-500',
    fromAccent: 'from-emerald-600',
    toAccent: 'to-teal-500',
    bgPrimary: 'from-slate-900 via-purple-900 to-slate-900',
    bgLight: 'from-indigo-50 via-white to-purple-50',
    bgDark: 'from-gray-900 via-purple-900 to-indigo-900',
    bgPremium: 'from-[#0f0c29] via-[#302b63] to-[#24243e]',
    bgModern: 'from-[#20002c] via-[#cbb4d4] to-[#20002c]',
    bgGlass: 'from-white/40 via-purple-50/30 to-white/40',
    primary: '#6366f1',
    secondary: '#a855f7',
    accent: '#ec4899',
    success: '#10b981',
    warning: '#f59e0b',
    dark: '#1e1b4b',
    light: '#f5f3ff',
    heroGradient: 'from-indigo-600 via-purple-600 to-pink-600',
    cardGradient: 'from-indigo-500 to-purple-500',
    buttonGradient: 'from-indigo-600 to-purple-600',
    footerGradient: 'from-indigo-900 to-purple-900'
  };

  // Frontend Projects Data with Images
  const projects = [
    {
      id: 1,
      title: "Modern E-Commerce UI",
      category: "React.js",
      description: "Complete e-commerce frontend with shopping cart, product filtering, and responsive design",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=500&h=300&fit=crop",
      icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6M17 13l1.5 6M9 21h6M12 18v3",
      tags: ["React", "Redux", "Tailwind"],
      color: "from-indigo-500 to-purple-500",
      features: ["Product Filtering", "Shopping Cart", "Wishlist", "User Authentication"]
    },
    {
      id: 2,
      title: "AI Dashboard UI",
      category: "Next.js",
      description: "Modern dashboard with charts, analytics, and dark mode support",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
      tags: ["Next.js", "Chart.js", "Tailwind"],
      color: "from-rose-500 to-orange-500",
      features: ["Real-time Charts", "Dark Mode", "Responsive", "API Integration"]
    },
    {
      id: 3,
      title: "Social Media App UI",
      category: "React Native",
      description: "Cross-platform mobile app UI with smooth animations and gestures",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=500&h=300&fit=crop",
      icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
      tags: ["React Native", "Redux", "Firebase"],
      color: "from-emerald-500 to-teal-500",
      features: ["Feed Screen", "Profile Page", "Messaging UI", "Story Feature"]
    },
    {
      id: 4,
      title: "3D Portfolio Website",
      category: "Three.js",
      description: "Stunning 3D portfolio with Three.js animations and GSAP scroll effects",
      image: "https://images.unsplash.com/photo-1558655146-9f40138edf2e?w=500&h=300&fit=crop",
      icon: "M4 16l4-4-4-4M20 8l-4 4 4 4",
      tags: ["Three.js", "GSAP", "React"],
      color: "from-cyan-500 to-blue-500",
      features: ["3D Animations", "Scroll Effects", "Particle System", "Interactive Elements"]
    },
    {
      id: 5,
      title: "Admin Dashboard",
      category: "Tailwind CSS",
      description: "Complete admin panel with tables, forms, and data visualization",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      tags: ["React", "Tailwind", "Recharts"],
      color: "from-violet-500 to-purple-500",
      features: ["User Management", "Analytics", "Settings Panel", "Data Tables"]
    },
    {
      id: 6,
      title: "Real-time Chat App",
      category: "Socket.io",
      description: "Modern chat application with real-time messaging and typing indicators",
      image: "https://images.unsplash.com/photo-1611746873062-607f9a5dc7c4?w=500&h=300&fit=crop",
      icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
      tags: ["React", "Socket.io", "Tailwind"],
      color: "from-pink-500 to-rose-500",
      features: ["Real-time Chat", "Typing Indicators", "Online Status", "File Sharing"]
    }
  ];

  // Frontend Services Data
  const services = [
    { 
      title: 'React Development', 
      icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5', 
      desc: 'Modern React applications with hooks, context API, and Redux for state management',
      popular: true
    },
    { 
      title: 'UI/UX Design', 
      icon: 'M4 16l4-4-4-4M20 8l-4 4 4 4', 
      desc: 'Beautiful, responsive, and user-friendly interfaces with Figma and Tailwind CSS',
      popular: false
    },
    { 
      title: 'Next.js Development', 
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', 
      desc: 'SEO-friendly SSR and SSG applications with Next.js for optimal performance',
      popular: true
    },
    { 
      title: 'Mobile App UI', 
      icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z', 
      desc: 'Cross-platform mobile interfaces with React Native and Flutter',
      popular: false
    },
    { 
      title: 'Performance Optimization', 
      icon: 'M5 12h14M12 5l7 7-7 7', 
      desc: 'Speed optimization, lazy loading, and Core Web Vitals improvement',
      popular: false
    },
    { 
      title: 'Frontend Consulting', 
      icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z', 
      desc: 'Expert advice on frontend architecture, best practices, and code reviews',
      popular: false
    }
  ];

  // Frontend Skills Data
  const frontendSkills = {
    frameworks: [
      { name: 'React.js', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'Vue.js', level: 85 },
      { name: 'Angular', level: 80 }
    ],
    styling: [
      { name: 'Tailwind CSS', level: 98 },
      { name: 'CSS3/SCSS', level: 92 },
      { name: 'Material-UI', level: 88 },
      { name: 'Chakra UI', level: 85 }
    ],
    tools: [
      { name: 'Git/GitHub', level: 92 },
      { name: 'Webpack/Vite', level: 88 },
      { name: 'Figma', level: 90 },
      { name: 'VS Code', level: 95 }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 transition-all duration-1000 relative overflow-hidden">
      
      {/* Premium Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100"></div>
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-30 animate-pulse" style={{ background: 'radial-gradient(circle, #6366f1, #a855f7)' }}></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full blur-3xl opacity-30 animate-pulse delay-1000" style={{ background: 'radial-gradient(circle, #ec4899, #f59e0b)' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-20 animate-pulse delay-2000" style={{ background: 'radial-gradient(circle, #06b6d4, #3b82f6)' }}></div>
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full blur-3xl opacity-20 animate-pulse delay-3000" style={{ background: 'radial-gradient(circle, #10b981, #14b8a6)' }}></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full blur-3xl opacity-25 animate-pulse delay-1500" style={{ background: 'radial-gradient(circle, #8b5cf6, #d946ef)' }}></div>
      </div>
      
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(at 40% 20%, rgba(99,102,241,0.3) 0px, transparent 50%),
                           radial-gradient(at 80% 50%, rgba(168,85,247,0.3) 0px, transparent 50%),
                           radial-gradient(at 0% 80%, rgba(236,72,153,0.2) 0px, transparent 50%),
                           radial-gradient(at 100% 100%, rgba(16,185,129,0.2) 0px, transparent 50%)`
        }}></div>
      </div>
      
      <div className="absolute inset-0 backdrop-blur-[1px]"></div>
      
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="h-full w-full" style={{
          backgroundImage: `repeating-linear-gradient(45deg, #6366f1 0px, #6366f1 2px, transparent 2px, transparent 10px),
                           repeating-linear-gradient(135deg, #a855f7 0px, #a855f7 2px, transparent 2px, transparent 10px)`,
          backgroundSize: '30px 30px'
        }}></div>
      </div>
      
      <div className="absolute inset-0">
        {[...Array(80)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              backgroundColor: [colors.primary, colors.secondary, colors.accent, colors.success][Math.floor(Math.random() * 4)],
              width: `${Math.random() * 6 + 1}px`,
              height: `${Math.random() * 6 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
              opacity: 0.15 + Math.random() * 0.25
            }}
          ></div>
        ))}
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 relative z-10">
        {/* <Herosection> */}
     <div 
          className="relative mb-40"
          onMouseMove={handleMouseMove}
          style={{
            transform: `perspective(1000px) rotateX(${mousePosition.y * 0.3}deg) rotateY(${mousePosition.x * 0.3}deg)`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          <div className="absolute -inset-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full blur-3xl animate-pulse opacity-20"></div>
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            
            {/* Left Side - Text Content */}
            <div className="flex-1 text-center lg:text-left space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight animate-fadeInUp">
                  <span className="text-gray-800">Hi, I'm frontend web developer</span>
                  <br />
                  <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                    Muhammad Arslan
                  </span>
                </h1>
                
                <div className="h-20">
                  <p className="text-xl sm:text-2xl lg:text-3xl text-gray-600 animate-fadeInUp">
                    <span className="font-semibold">I'm a </span>
                    <span className="font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      {typedText}
                    </span>
                    <span className="inline-block w-0.5 h-7 ml-1 animate-blink" style={{ backgroundColor: colors.primary }}></span>
                  </p>
                </div>
              </div>

              <p className="text-gray-500 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed animate-fadeInUp">
                I craft exceptional frontend experiences with modern technologies like React, Next.js, and Tailwind CSS. 
                Specialized in building responsive, performant, and user-friendly web applications that users love.
              </p>

              <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4 animate-fadeInUp">
                
                <Link 
                  to="/contact" 
                  className="group relative overflow-hidden px-8 py-4 border-2 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                  style={{ borderColor: colors.primary }}
                >
                  <span className="relative z-10 transition-colors duration-300" style={{ color: colors.primary }}>
                    Hire Me
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </Link>
              </div>

              <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-6 animate-fadeInUp">
                {['React.js', 'Next.js', 'Tailwind CSS', 'JavaScript', 'Node.js'].map((tech, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full text-xs font-medium text-gray-600 shadow-sm hover:shadow-md hover:bg-indigo-50 transition-all duration-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Right Side - Profile Image (Animation Removed) */}
            <div className="flex-1 relative animate-fadeInUp">
              <div className="absolute -inset-8 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -inset-4 bg-gradient-to-r from-indigo-600/30 to-pink-600/30 rounded-full blur-2xl animate-pulse delay-1000"></div>
              
              <div className="relative group">
                <div className="relative rounded-full shadow-2xl">
                  <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100">
                    <img 
                      src={profileImage}
                      alt="Muhammad Arslan - Frontend Developer"
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                </div>

                {/* Floating decorative elements - animation removed */}
                <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-3 shadow-xl">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-3 shadow-xl">
                  <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>

                <div className="absolute top-1/2 -right-8 bg-white rounded-2xl p-2 shadow-xl animate-pulse">
                  <svg className="w-5 h-5 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                </div>
              </div>

              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-sm rounded-full px-6 py-2 shadow-lg flex items-center gap-3 animate-fadeInUp">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 border-2 border-white flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    </svg>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-purple-600 border-2 border-white flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M4 16l4-4-4-4M20 8l-4 4 4 4"/>
                    </svg>
                  </div>
                   <div className="w-8 h-8 rounded-full bg-pink-600 border-2 border-white flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4"/>
                    </svg>
                  </div>
                </div>
                 <div className="text-sm">
                  <span className="font-bold text-gray-800">3+ Years</span> 
                  <span className="text-gray-500 ml-1">Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div> 
  
        {/* Skills Section */}
        <div className="mt-20 mb-32">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider bg-indigo-100 px-4 py-2 rounded-full inline-block mb-4">
              My Skills
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frontend <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Expertise</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Technologies and tools I master to build amazing web experiences
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-2 border border-indigo-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                Frameworks & Libraries
              </h3>
              <div className="space-y-4">
                {frontendSkills.frameworks.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-700">{skill.name}</span>
                      <span className="text-indigo-600 text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ 
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, #6366f1, #a855f7)`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-2 border border-purple-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
                Styling & UI
              </h3>
              <div className="space-y-4">
                {frontendSkills.styling.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-700">{skill.name}</span>
                      <span className="text-purple-600 text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ 
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, #a855f7, #ec4899)`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300 hover:-translate-y-2 border border-pink-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Tools & Workflow
              </h3>
              <div className="space-y-4">
                {frontendSkills.tools.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-700">{skill.name}</span>
                      <span className="text-pink-600 text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ 
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, #ec4899, #f59e0b)`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Frontend Services Section */}
        <div className="mt-20 mb-32">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider bg-indigo-100 px-4 py-2 rounded-full inline-block mb-4">
              What I Offer
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frontend <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Professional frontend solutions tailored to your business needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 - React Development */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-indigo-600 transition-colors duration-300">
                React Development
              </h3>
              <p className="text-gray-500 mb-4 leading-relaxed">
                Modern React applications with hooks, context API, and Redux for state management
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full">React.js</span>
                <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full">Redux</span>
                <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full">Next.js</span>
              </div>
            </div>

            {/* Service 2 - UI/UX Design */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-purple-600 transition-colors duration-300">
                UI/UX Design
              </h3>
              <p className="text-gray-500 mb-4 leading-relaxed">
                Beautiful, responsive, and user-friendly interfaces with Figma and Tailwind CSS
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded-full">Figma</span>
                <span className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded-full">Adobe XD</span>
                <span className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded-full">Tailwind</span>
              </div>
            </div>

            {/* Service 3 - Next.js Development */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border-2 border-indigo-500">
              <div className="absolute top-4 right-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                POPULAR
              </div>
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-emerald-600 transition-colors duration-300">
                Next.js Development
              </h3>
              <p className="text-gray-500 mb-4 leading-relaxed">
                SEO-friendly SSR and SSG applications with Next.js for optimal performance
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-xs bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full">Next.js</span>
                <span className="text-xs bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full">SSR/SSG</span>
                <span className="text-xs bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full">API Routes</span>
              </div>
            </div>

            {/* Service 4 - Mobile App UI */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:shadow-rose-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-r from-rose-600 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-rose-600 transition-colors duration-300">
                Mobile App UI
              </h3>
              <p className="text-gray-500 mb-4 leading-relaxed">
                Cross-platform mobile interfaces with React Native and Flutter
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-xs bg-rose-50 text-rose-600 px-2 py-1 rounded-full">React Native</span>
                <span className="text-xs bg-rose-50 text-rose-600 px-2 py-1 rounded-full">Flutter</span>
                <span className="text-xs bg-rose-50 text-rose-600 px-2 py-1 rounded-full">iOS/Android</span>
              </div>
            </div>

            {/* Service 5 - Performance Optimization */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-600 transition-colors duration-300">
                Performance Optimization
              </h3>
              <p className="text-gray-500 mb-4 leading-relaxed">
                Speed optimization, lazy loading, and Core Web Vitals improvement
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-xs bg-cyan-50 text-cyan-600 px-2 py-1 rounded-full">Lighthouse</span>
                <span className="text-xs bg-cyan-50 text-cyan-600 px-2 py-1 rounded-full">Web Vitals</span>
                <span className="text-xs bg-cyan-50 text-cyan-600 px-2 py-1 rounded-full">Code Splitting</span>
              </div>
            </div>

            {/* Service 6 - Frontend Consulting */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:shadow-violet-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-violet-600 transition-colors duration-300">
                Frontend Consulting
              </h3>
              <p className="text-gray-500 mb-4 leading-relaxed">
                Expert advice on frontend architecture, best practices, and code reviews
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-xs bg-violet-50 text-violet-600 px-2 py-1 rounded-full">Code Review</span>
                <span className="text-xs bg-violet-50 text-violet-600 px-2 py-1 rounded-full">Architecture</span>
                <span className="text-xs bg-violet-50 text-violet-600 px-2 py-1 rounded-full">Best Practices</span>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Frontend Projects Section */}
        <div className="mt-32 mb-32">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider bg-indigo-100 px-4 py-2 rounded-full inline-block mb-4">
              Recent Works
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Featured <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Frontend Projects</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Some of my best frontend work that I'm proud to showcase
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 - E-Commerce */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border border-gray-100">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="e commerce.avif"
                  alt="Modern E-Commerce UI"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-semibold text-white bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    React.js
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-600 transition-colors duration-300">
                  Modern E-Commerce UI
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  Complete e-commerce frontend with shopping cart, product filtering, and responsive design.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">React</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Redux</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Tailwind</span>
                </div>
              </div>
            </div>

            {/* Card 2 - AI Dashboard */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:shadow-rose-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border border-gray-100">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="dashboard.webp"
                  alt="AI Dashboard UI"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-semibold text-white bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    Next.js
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-rose-600 transition-colors duration-300">
                  AI Dashboard UI
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  Modern dashboard with charts, analytics, and dark mode support.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Next.js</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Chart.js</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Tailwind</span>
                </div>
              </div>
            </div>

            {/* Card 3 - Social Media App */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border border-gray-100">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="media app.avif"
                  alt="Social Media App UI"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-semibold text-white bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    React Native
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-600 transition-colors duration-300">
                  Social Media App UI
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  Cross-platform mobile app UI with smooth animations and gestures.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">React Native</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Redux</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Firebase</span>
                </div>
              </div>
            </div>

            {/* Card 4 - 3D Portfolio */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border border-gray-100">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="portfolio.jpg"
                  alt="3D Portfolio Website"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-semibold text-white bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    Three.js
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-600 transition-colors duration-300">
                  3D Portfolio Website
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  Stunning 3D portfolio with Three.js animations and GSAP scroll effects.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Three.js</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">GSAP</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">React</span>
                </div>
              </div>
            </div>

            {/* Card 5 - Admin Dashboard */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border border-gray-100">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="admin dashboard.webp"
                  alt="Admin Dashboard"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-semibold text-white bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    Tailwind CSS
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-purple-600 transition-colors duration-300">
                  Admin Dashboard
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  Complete admin panel with tables, forms, and data visualization.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">React</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Tailwind</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Recharts</span>
                </div>
              </div>
            </div>

            {/* Card 6 - Real-time Chat App */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border border-gray-100">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="chat app.jpg"
                  alt="Real-time Chat App"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-semibold text-white bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    Socket.io
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-pink-600 transition-colors duration-300">
                  Real-time Chat App
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  Modern chat application with real-time messaging and typing indicators.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">React</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Socket.io</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Tailwind</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            {/* Link removed as requested */}
          </div>
        </div>

        {/* Team Section - Frontend Related Only */}
        <div className="mt-32 mb-32">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider bg-indigo-100 px-4 py-2 rounded-full inline-block mb-4">
            Our Team
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              The Creative <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Frontend Minds</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Dedicated frontend professionals passionate about creating amazing digital experiences
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={member.id}
                className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fadeInUp border border-gray-100"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Member Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/60 via-purple-600/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                
                {/* Member Info */}
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-indigo-600 font-semibold text-sm mb-3">
                    {member.role}
                  </p>
                   
                  <p className="text-gray-500 text-sm leading-relaxed mb-3">
                    {member.bio}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {member.skills.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Decorative Badge - No links, just visual */}
                <div className="absolute top-4 right-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  {index === 0 ? "Lead" : index === 1 ? "Design" : index === 2 ? "Media App" : "Performance"}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Tech Stack Showcase */}
        <div className="mt-12 animate-fadeInUp">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-gray-900 mb-12 relative inline-block w-full group">
            Technologies I <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Master</span>
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-500"></span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['React.js', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Redux', 'GraphQL', 'Jest', 'Figma', 'Git', 'Vite'].map((skill, index) => (
              <span 
                key={index}
                className="px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full text-gray-700 font-semibold shadow-md hover:shadow-2xl hover:scale-110 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:text-white transition-all duration-300 cursor-pointer animate-fadeInUp"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        
        {/* About Section */}
        <div className="mt-32 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 relative inline-block group">
              About <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Me</span>
              <span className="absolute -bottom-2 left-0 w-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-500"></span>
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-gray-600 text-lg leading-relaxed hover:scale-105 transition-all duration-300 bg-white/30 backdrop-blur-sm rounded-2xl p-6 border border-indigo-100">
                I'm a passionate <span className="font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Frontend Developer</span> with 3+ years of experience creating stunning web applications. 
                I specialize in <span className="font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">React, Next.js, and modern frontend technologies</span>. 
                My goal is to build exceptional user interfaces that are not only beautiful but also performant and accessible. 
                I stay updated with the latest trends and best practices in frontend development to deliver cutting-edge solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div id="stats-section" className="mt-32 animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: Math.floor(counters.experience), label: 'Years Experience', suffix: '+' },
              { number: Math.floor(counters.projects), label: 'Projects Completed', suffix: '+' },
              { number: Math.floor(counters.clients), label: 'Happy Clients', suffix: '+' },
              { number: Math.floor(counters.components), label: 'Components Built', suffix: '+' }
            ].map((stat, index) => (
              <div key={index} className="text-center group bg-white/40 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/60 transition-all duration-300 hover:-translate-y-2 border border-indigo-100">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}{stat.suffix}
                </div>
                <div className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-32 text-center animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 animate-pulse">
              Ready to Build Your Frontend?
            </h2>
            <p className="text-indigo-100 mb-8 max-w-2xl mx-auto text-lg">
              Let's work together to bring your ideas to life with modern frontend technologies.
              Get a free consultation today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="inline-block px-8 py-3 bg-white text-indigo-600 rounded-full font-semibold hover:shadow-2xl hover:scale-110 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:text-white transition-all duration-300"
              >
                Start Your Project
              </Link>
            </div>
          </div>
        </div>
        
      </div>

      <style jsx global>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-15px) translateX(10px); }
          50% { transform: translateY(-25px) translateX(-5px); }
          75% { transform: translateY(-10px) translateX(15px); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; opacity: 0; }
        .animate-float { animation: float 5s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
        .animate-gradient { background-size: 200% auto; animation: gradient 3s linear infinite; }
        .animate-blink { animation: blink 1s step-end infinite; }
        .delay-1000 { animation-delay: 1s; }
        .delay-2000 { animation-delay: 2s; }
        .delay-3000 { animation-delay: 3s; }
        .delay-100 { animation-delay: 0.1s; }
        
        html { scroll-behavior: smooth; }
        
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: linear-gradient(to bottom, #e0e7ff, #f3e8ff); border-radius: 5px; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #6366f1, #a855f7); border-radius: 5px; }
        ::-webkit-scrollbar-thumb:hover { background: linear-gradient(to bottom, #4f46e5, #9333ea); }
      `}</style>
      
    </div>
  );
};

export default Home;