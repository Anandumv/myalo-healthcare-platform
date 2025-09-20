{/* Animated Background Elements */}
         <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-secondary-500/10 to-primary-500/10 rounded-full blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-br from-secondary-400/10 to-primary-400/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <div className="lg:w-1/2 mb-12 lg:mb-0 text-center lg:text-left">
              <div className="mb-6 inline-flex items-center px-4 py-2 bg-gradient-to-r from-secondary-500/10 to-primary-500/10 backdrop-blur-sm border border-secondary-200/50 rounded-full text-secondary-700 font-semibold text-sm sm:text-base">
                <Sparkles className="mr-2" size={16} />
                AI-Powered Behavioral Health
              </div>
              {/* Trust Indicators */}
              <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-neutral-600">
                <div className="flex items-center">
                  <Shield className="mr-2 text-secondary-500" size={16} />
                  <span>PHIPA Compliant</span>
                </div>
                {/* Floating Elements */}
                <div className="absolute -top-10 -left-10 w-20 h-20 bg-gradient-to-br from-secondary-400 to-primary-400 rounded-2xl opacity-20 animate-float"></div>
                <div className="absolute -bottom-10 -right-10 w-16 h-16 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full opacity-30 animate-float animation-delay-2000"></div>
                
                <div className="relative overflow-hidden rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700 group">
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-500/20 via-transparent to-primary-500/20"></div>
                  <img 
                    src="https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg" 
                  />
                </div>
            </div>
            <div className="hidden md:block absolute left-1/2 h-full w-px bg-gradient-to-b from-primary-500 to-secondary-500 transform -translate-x-1/2 opacity-30"></div>
            <div className="hidden md:block absolute left-1/2 h-full w-px bg-gradient-to-b from-secondary-500 to-primary-500 transform -translate-x-1/2 opacity-30"></div>
            
            <div className="relative z-10">
                  <div className="bg-white p-8 sm:p-10 relative rounded-2xl shadow-lg border border-gray-100">
                    <div className="absolute top-0 right-0 bg-gradient-to-br from-secondary-500 to-primary-500 text-white font-bold rounded-bl-2xl rounded-tr-2xl py-3 px-6 text-sm sm:text-base shadow-lg">
                      Our Vision
                    </div>
                      ].map((item, index) => (
                        <div key={index} className="flex items-start group">
                          <div className="bg-gradient-to-br from-secondary-500 to-primary-500 rounded-full p-1 mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                            <CheckCircle2 className="text-white" size={16} />
                          </div>
                        </div>
                      ))
            <Card 
              icon={<Sparkles size={32} />}
              title="Modern & Efficient"
              description="We integrate state-of-the-art AI with seasoned clinical expertise to deliver behavioral health solutions that match your fast-paced lifestyle."
              variant="default"
            />
            
            <Card 
              icon={<Users size={32} />}
              title="Trusted Specialists"
              description="Our network of experienced behavioral health professionals is dedicated to providing compassionate care and effective treatment, ensuring you're never alone."
              variant="default"
            />
            
            <Card 
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    { icon: Clock, text: "24-hour access", color: "text-secondary-600" },
                    { icon: Brain, text: "AI-powered", color: "text-primary-600" },
                    { icon: Stethoscope, text: "Expert clinicians", color: "text-secondary-600" },
                    { icon: HeartPulse, text: "Personalized care", color: "text-primary-600" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center group">
                      <div className="bg-gradient-to-br from-secondary-100 to-primary-100 p-3 rounded-full mr-4 flex-shrink-0 group-hover:from-secondary-200 group-hover:to-primary-200 transition-colors duration-300">
                        <item.icon className={item.color} size={20} />
                      </div>
                    </div>
                  ))}
                </div>
              <div className="hidden lg:block relative bg-white">
                <div className="h-full flex items-center justify-center p-8">
                  <div className="w-48 h-48 rounded-full flex items-center justify-center bg-gradient-to-br from-secondary-100 to-primary-100 animate-float shadow-lg">
                    <Zap size={80} className="text-secondary-600" />
                  </div>
                </div>
                  <div className="mr-4 relative">
                    <img 
                      src={imageSrc} 
                      alt={author} 
                      className="w-14 h-14 rounded-full object-cover ring-4 ring-secondary-100 group-hover:ring-secondary-200 transition-all duration-300"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-secondary-500/20 to-primary-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-neutral-800 group-hover:text-secondary-600 transition-colors duration-300">
                    {author}
                  </h4>
              <div className="card-modern p-6 sm:p-8 mb-8 glow-hover">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-secondary-500 to-primary-500 p-4 rounded-2xl mr-4 flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
              </div>
              
              <div className="bg-gradient-to-br from-secondary-500 to-primary-500 p-px rounded-2xl">
                <div className="bg-white p-6 sm:p-8 rounded-2xl">
                  <h3 className="text-lg sm:text-xl font-bold mb-4 gradient-text">Myalo Behavioural Health</h3>
                    <input 
                      className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent text-sm sm:text-base transition-all duration-300" 
                      id="first-name" 
                      type="text" 
                    />
                    <input 
                      className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent text-sm sm:text-base transition-all duration-300" 
                      id="last-name" 
                      type="text" 
                    />
                  <input 
                    className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent text-sm sm:text-base transition-all duration-300" 
                    id="email" 
                    type="email" 
                  />
                  <input 
                    className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent text-sm sm:text-base transition-all duration-300" 
                    id="phone" 
                    type="tel" 
                  />
                 <textarea 
                    className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent text-sm sm:text-base transition-all duration-300 resize-none" 
                    id="message" 
                    rows={4} 
                  />
                    <input 
                      id="consent" 
                      type="checkbox" 
                      className="w-4 h-4 text-secondary-600 border-neutral-300 rounded focus:ring-secondary-500" 
                    />
                  </div>