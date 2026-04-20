import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  const [activeTab, setActiveTab] = useState('skills');
  const [counters, setCounters] = useState({
    experience: 0,
    projects: 0,
    clients: 0,
    commits: 0
  });

  // Target values for counters
  const targets = {
    experience: 3,
    projects: 150,
    clients: 30,
    commits: 100
  };

  // Counter animation
  useEffect(() => {
    const duration = 2000;
    const step = 30;
    const increments = {
      experience: targets.experience / (duration / step),
      projects: targets.projects / (duration / step),
      clients: targets.clients / (duration / step),
      commits: targets.commits / (duration / step)
    };
    
    let current = { experience: 0, projects: 0, clients: 0, commits: 0 };
    const timer = setInterval(() => {
      let allCompleted = true;
      Object.keys(current).forEach(key => {
        if (current[key] < targets[key]) {
          current[key] = Math.min(current[key] + increments[key], targets[key]);
          allCompleted = false;
        }
      });
      setCounters({ ...current });
      if (allCompleted) clearInterval(timer);
    }, step);
  }, []);

  // Color scheme (matching with home page)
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

  // Skills Data
  const skills = {
    frontend: [
      { name: 'React.js', level: 95, icon: 'M12 2L2 7l10 5 10-5-10-5z', color: '#61DAFB' },
      { name: 'Next.js', level: 90, icon: 'M9 12l2 2 4-4', color: '#000000' },
      { name: 'TypeScript', level: 88, icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', color: '#3178C6' },
      { name: 'JavaScript', level: 92, icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4', color: '#F7DF1E' },
      { name: 'Redux', level: 89, icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z', color: '#764ABC' },
      { name: 'GraphQL', level: 85, icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5z', color: '#E10098' }
    ],
    styling: [
      { name: 'Tailwind CSS', level: 98, icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', color: '#38B2AC' },
      { name: 'CSS3/SCSS', level: 92, icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01', color: '#2965F1' },
      { name: 'Material-UI', level: 88, icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5z', color: '#0081CB' },
      { name: 'Framer Motion', level: 86, icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z', color: '#FF0055' }
    ],
    tools: [
      { name: 'Git/GitHub', level: 92, icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22', color: '#F05032' },
      { name: 'Webpack/Vite', level: 88, icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', color: '#8DD6F9' },
      { name: 'Figma', level: 90, icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z', color: '#F24E1E' },
      { name: 'VS Code', level: 95, icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5z', color: '#007ACC' }
    ]
  };

  // Experience Timeline
  const experiences = [
    {
      year: '2023 - Present',
      title: 'Senior Frontend Developer',
      company: 'Tech Innovations Inc.',
      description: 'Leading frontend development team, architecting scalable React applications, implementing modern UI/UX practices, and mentoring junior developers. Improved application performance by 40% through code optimization.',
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit'],
      icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
    },
    {
      year: '2022-2025',
      title: 'Frontend Developer',
      company: 'Digital Solutions Ltd.',
      description: 'Developed responsive web applications using React and Next.js. Collaborated with designers to implement pixel-perfect UIs. Integrated REST APIs and GraphQL endpoints. Reduced bundle size by 30% using code splitting.',
      technologies: ['React', 'Next.js', 'GraphQL', 'Material-UI', 'Jest'],
      icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z'
    },
    {
      year: '2022 - 2025',
      title: ' Frontend Developer',
      company: 'Creative Agency',
      description: 'Built and maintained client websites using HTML, CSS, JavaScript, and React. Implemented responsive designs and cross-browser compatibility. Participated in code reviews and team meetings.',
      technologies: ['JavaScript', 'React', 'Sass', 'Bootstrap', 'jQuery'],
      icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01'
    }
  ];

  // Education Data
  const education = [
    {
      degree: 'MS in Computer Science',
      institution: 'Okara University',
      year: '2017 - 2019',
      description: 'Specialized in Web Technologies and Human-Computer Interaction. Thesis on "Performance Optimization in Modern Web Applications". GPA: 3.9/4.0',
      icon: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z'
    },
    {
      degree: 'BS in Software Engineering',
      institution: 'Okara University',
      year: '2013 - 2017',
      description: 'Graduated with Honors. Coursework: Web Development, Data Structures, Algorithms, Database Systems. CGPA: 3.8/4.0',
      icon: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z'
    }
  ];

  // Professional Certifications with Professional Images
  const certifications = [
    { 
      name: 'Meta Frontend Developer', 
      issuer: 'Meta (Facebook)', 
      year: '2024', 
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?w=150&h=150&fit=crop',
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' 
    },
    { 
      name: 'React.js Mastery', 
      issuer: 'Vercel', 
      year: '2024', 
      image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?w=150&h=150&fit=crop',
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' 
    },
    { 
      name: 'TypeScript Professional', 
      issuer: 'Microsoft', 
      year: '2025', 
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?w=150&h=150&fit=crop',
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' 
    },
    { 
      name: 'Tailwind CSS Expert', 
      issuer: 'Tailwind Labs', 
      year: '2023-2024', 
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?w=150&h=150&fit=crop',
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' 
    }
  ];

  // Achievements
  const achievements = [
    { title: 'GitHub Stars', value: '500+', icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' },
    { title: 'NPM Downloads', value: '10K+', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
    { title: 'Code Reviews', value: '200+', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' },
    { title: 'Open Source', value: '15+', icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      
      {/* Hero Section */}
      <div className={`relative bg-gradient-to-r ${colors.from} ${colors.to} text-white py-20 overflow-hidden`}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fadeInUp">
            About Me
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto animate-fadeInUp">
            Get to know me better - my journey, skills, and passion for creating amazing frontend experiences
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Bio Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6 animate-fadeInLeft">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Who Am I?
            </h2>
            <div className={`w-20 h-1 bg-gradient-to-r ${colors.from} ${colors.to} rounded-full`}></div>
            <p className="text-gray-600 text-lg leading-relaxed">
              I'm Muhammad Arslan, a passionate <span className="font-semibold text-blue-600">Frontend Developer</span> with over 3 years of experience 
              in creating stunning web applications. My journey in tech started when I built my first website 
              at age 16, and since then, I've been on a mission to create meaningful and impactful digital experiences.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              I specialize in <span className="font-semibold text-blue-600">React, Next.js, and modern web technologies</span>. I believe in writing clean, 
              maintainable code and creating intuitive user interfaces that users love. When I'm not coding, 
              you can find me contributing to open-source projects, writing tech blogs, or mentoring aspiring developers.
            </p>
            <div className="flex gap-4 pt-4">
              <Link to="/contact" className={`px-6 py-3 bg-gradient-to-r ${colors.from} ${colors.to} text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300`}>
                Hire Me
              </Link>
            </div>
          </div>
          
          <div className="relative animate-fadeInRight">
            <div className={`absolute -inset-4 bg-gradient-to-r ${colors.primary}/20 ${colors.secondary}/20 rounded-2xl blur-xl`}></div>
            <div className={`relative bg-gradient-to-br ${colors.from} ${colors.to} rounded-2xl p-1`}>
              <div className="bg-white rounded-2xl p-6">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Quick Facts</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Location', value: 'Okara, Pakistan', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z' },
                    { label: 'Email', value: 'arslansaqi956@gmail.com', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
                    { label: 'Availability', value: 'Full-time / Freelance', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
                    { label: 'Languages', value: 'English, Urdu', icon: 'M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129' }
                  ].map((fact, idx) => (
                    <div key={idx} className="flex items-start gap-3 group hover:translate-x-2 transition-transform duration-300">
                      <div className={`w-10 h-10 bg-gradient-to-r ${colors.from} ${colors.to} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={fact.icon} />
                        </svg>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">{fact.label}</div>
                        <div className="font-semibold text-gray-900">{fact.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Counter Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {[
            { label: 'Years Experience', value: Math.floor(counters.experience), suffix: '+' },
            { label: 'Projects Completed', value: Math.floor(counters.projects), suffix: '+' },
            { label: 'Happy Clients', value: Math.floor(counters.clients), suffix: '+' },
            { label: 'GitHub Commits', value: Math.floor(counters.commits), suffix: '+' }
          ].map((stat, idx) => (
            <div key={idx} className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fadeInUp" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${colors.from} ${colors.to} bg-clip-text text-transparent`}>
                {stat.value}{stat.suffix}
              </div>
              <div className="text-gray-600 mt-2 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Skills Tabs Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              My Skills & Expertise
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Here are some of my technical skills and areas of expertise as a frontend developer
            </p>
          </div>

          {/* Tab Buttons */}
          <div className="flex justify-center gap-4 mb-8 flex-wrap">
            {['frontend', 'styling', 'tools', 'experience', 'education'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 capitalize ${
                  activeTab === tab
                    ? `bg-gradient-to-r ${colors.from} ${colors.to} text-white shadow-lg`
                    : 'bg-white text-gray-600 hover:bg-blue-50'
                }`}
              >
                {tab === 'frontend' ? 'Frontend' : 
                 tab === 'styling' ? 'Styling & UI' :
                 tab === 'tools' ? 'Tools & Workflow' :
                 tab === 'experience' ? 'Experience' : 'Education'}
              </button>
            ))}
          </div>

          {/* Frontend Skills Content */}
          {activeTab === 'frontend' && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  Frontend Frameworks
                </h3>
                {skills.frontend.slice(0, 3).map((skill, idx) => (
                  <div key={idx} className="animate-fadeInRight" style={{ animationDelay: `${idx * 0.1}s` }}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-700">{skill.name}</span>
                      <span className="text-blue-600">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ 
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, ${skill.color}, ${colors.secondary})`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  State Management & APIs
                </h3>
                {skills.frontend.slice(3, 6).map((skill, idx) => (
                  <div key={idx} className="animate-fadeInLeft" style={{ animationDelay: `${idx * 0.1}s` }}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-700">{skill.name}</span>
                      <span className="text-cyan-600">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ 
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, ${skill.color}, ${colors.secondary})`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Styling Skills Content */}
          {activeTab === 'styling' && (
            <div className="grid md:grid-cols-2 gap-8">
              {skills.styling.map((skill, idx) => (
                <div key={idx} className="animate-fadeInUp" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-gray-700">{skill.name}</span>
                    <span className="text-cyan-600">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ 
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, ${skill.color}, ${colors.secondary})`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tools Skills Content */}
          {activeTab === 'tools' && (
            <div className="grid md:grid-cols-2 gap-8">
              {skills.tools.map((skill, idx) => (
                <div key={idx} className="animate-fadeInUp" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-gray-700">{skill.name}</span>
                    <span className="text-purple-600">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ 
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, ${skill.color}, ${colors.secondary})`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Experience Timeline */}
          {activeTab === 'experience' && (
            <div className="space-y-8">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 animate-fadeInUp" style={{ animationDelay: `${idx * 0.2}s` }}>
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="md:w-1/4">
                      <div className={`inline-block px-4 py-2 bg-gradient-to-r ${colors.from} ${colors.to} text-white rounded-full text-sm font-semibold`}>
                        {exp.year}
                      </div>
                    </div>
                    <div className="md:w-3/4">
                      <div className="flex items-start gap-3">
                        <div className={`w-12 h-12 bg-gradient-to-r ${colors.from} ${colors.to} rounded-xl flex items-center justify-center flex-shrink-0`}>
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={exp.icon} />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900">{exp.title}</h3>
                          <p className="text-blue-600 font-semibold mb-2">{exp.company}</p>
                          <p className="text-gray-600 leading-relaxed mb-3">{exp.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech, i) => (
                              <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-medium">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {activeTab === 'education' && (
            <div className="space-y-8">
              {education.map((edu, idx) => (
                <div key={idx} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 animate-fadeInUp" style={{ animationDelay: `${idx * 0.2}s` }}>
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="md:w-1/4">
                      <div className={`inline-block px-4 py-2 bg-gradient-to-r ${colors.from} ${colors.to} text-white rounded-full text-sm font-semibold`}>
                        {edu.year}
                      </div>
                    </div>
                    <div className="md:w-3/4">
                      <div className="flex items-start gap-3">
                        <div className={`w-12 h-12 bg-gradient-to-r ${colors.from} ${colors.to} rounded-xl flex items-center justify-center flex-shrink-0`}>
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={edu.icon} />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{edu.degree}</h3>
                          <p className="text-blue-600 font-semibold mb-2">{edu.institution}</p>
                          <p className="text-gray-600 leading-relaxed">{edu.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Certifications Section with Professional Images */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Professional Certifications
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Industry-recognized certifications that validate my frontend expertise
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <div key={idx} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fadeInUp overflow-hidden group" style={{ animationDelay: `${idx * 0.1}s` }}>
                {/* Professional Certificate Image */}
                <div className="relative w-28 h-28 mx-auto mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>
                  <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <img 
                      src={cert.image}
                      alt={cert.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(cert.name.split(' ')[0])}&background=2563eb&color=fff&size=112&rounded=true`;
                      }}
                    />
                    {/* Certificate Badge Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute bottom-1 right-1 bg-green-500 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-base">{cert.name}</h3>
                <p className="text-blue-600 text-sm font-semibold">{cert.issuer}</p>
                <p className="text-gray-500 text-xs mt-1">{cert.year}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Achievements
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Some highlights from my frontend development journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, idx) => (
              <div key={idx} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fadeInUp" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className={`w-16 h-16 bg-gradient-to-r ${colors.from} ${colors.to} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={achievement.icon} />
                  </svg>
                </div>
                <div className={`text-3xl font-bold bg-gradient-to-r ${colors.from} ${colors.to} bg-clip-text text-transparent mb-2`}>
                  {achievement.value}
                </div>
                <div className="text-gray-600">{achievement.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              My Core Values
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Principles that guide my frontend development work
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Clean Code', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', desc: 'I write maintainable, readable, and scalable code following best practices and design patterns.' },
              { title: 'Performance First', icon: 'M13 10V3L4 14h7v7l9-11h-7z', desc: 'I optimize every component for speed, ensuring fast load times and smooth interactions.' },
              { title: 'User-Centric', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', desc: 'I build interfaces that are intuitive, accessible, and delightful for all users.' }
            ].map((value, idx) => (
              <div key={idx} className="text-center group bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fadeInUp" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className={`w-20 h-20 bg-gradient-to-r ${colors.from} ${colors.to} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={value.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center animate-fadeInUp">
          <div className={`bg-gradient-to-r ${colors.from} ${colors.to} rounded-3xl p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105`}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Want to Work Together?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
              Let's discuss your frontend project and create something amazing together
            </p>
            <Link 
              to="/contact" 
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-full font-semibold hover:shadow-2xl hover:scale-110 transition-all duration-300"
            >
              Get In Touch
            </Link>
          </div>
        </div>
        
      </div>

      <style jsx global>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; opacity: 0; }
        .animate-fadeInLeft { animation: fadeInLeft 0.8s ease-out forwards; opacity: 0; }
        .animate-fadeInRight { animation: fadeInRight 0.8s ease-out forwards; opacity: 0; }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        
        .delay-1000 { animation-delay: 1s; }
      `}</style>
    </div>
  );
};

export default About;