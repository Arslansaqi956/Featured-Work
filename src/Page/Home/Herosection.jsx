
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
  


