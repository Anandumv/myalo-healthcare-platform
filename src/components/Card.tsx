import React from 'react';

interface CardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

const Card: React.FC<CardProps> = ({ 
  icon, 
  title, 
  description, 
  className = ''
}) => {
  return (
    <div className={`corporate-card p-6 sm:p-8 group ${className}`}>
      <div className="relative mb-6">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-logo-blue to-logo-purple rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 shadow-lg floating-element">
          <div className="text-white transform group-hover:rotate-12 transition-transform duration-300">
            {icon}
          </div>
        </div>
      </div>
      
      <h3 className="text-xl sm:text-2xl font-bold mb-4 text-gray-800 group-hover:gradient-text transition-all duration-300">
        {title}
      </h3>
      
      <p className="text-gray-600 leading-relaxed text-sm sm:text-base group-hover:text-gray-700 transition-colors duration-300">
        {description}
      </p>
      
      {/* Decorative line */}
      <div className="mt-6 h-1 w-0 bg-gradient-to-r from-logo-blue via-logo-purple to-logo-red rounded-full group-hover:w-full transition-all duration-700"></div>
    </div>
  );
};

export default Card;