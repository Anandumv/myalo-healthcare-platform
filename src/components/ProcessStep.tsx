import React from 'react';

interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ProcessStep: React.FC<ProcessStepProps> = ({ number, title, description, icon }) => {
  return (
    <div className="flex flex-col items-center text-center group slide-in-up">
      <div className="relative mb-8">
        {/* Main Number Circle */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 glass-effect border-2 border-gray-200 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl font-bold z-10 relative group-hover:scale-110 transition-all duration-500 shadow-xl group-hover:shadow-2xl floating-element">
          <span className="gradient-text font-black">
          {number}
          </span>
          <div className="absolute inset-0 bg-gradient-to-br from-logo-blue/10 to-logo-purple/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
      </div>
      
      <div className="mb-6">
        <div className="w-16 h-16 glass-effect rounded-2xl flex items-center justify-center text-logo-red group-hover:bg-gradient-to-br group-hover:from-logo-blue/10 group-hover:to-logo-purple/10 transition-all duration-500 shadow-lg group-hover:shadow-xl mx-auto group-hover:scale-110 border border-gray-100">
          <div className="transform group-hover:rotate-12 transition-transform duration-300">
            {icon}
          </div>
        </div>
      </div>
      
      <h3 className="text-xl sm:text-2xl font-bold mb-4 text-gray-800 group-hover:gradient-text transition-all duration-300">
        {title}
      </h3>
      
      <p className="text-gray-600 leading-relaxed text-sm sm:text-base max-w-sm group-hover:text-gray-700 transition-colors duration-300">
        {description}
      </p>
      
      {/* Decorative line */}
      <div className="mt-6 h-1 w-0 bg-gradient-to-r from-logo-blue via-logo-purple to-logo-red rounded-full group-hover:w-full transition-all duration-700"></div>
    </div>
  );
};

export default ProcessStep;