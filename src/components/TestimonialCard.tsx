import React from 'react';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  content: string;
  author: string;
  position?: string;
  imageSrc?: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ 
  content, 
  author, 
  position, 
  imageSrc 
}) => {
  return (
    <div className="corporate-card p-6 sm:p-8 flex flex-col h-full group">
      {/* Quote Icon */}
      <div className="mb-6 text-logo-red group-hover:gradient-text transition-all duration-300 floating-element">
        <svg width="40" height="40" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10.667 13.333H5.33366C5.33366 8 10.667 8 10.667 8C10.667 5.333 8.00033 2.667 5.33366 5.333C2.66699 8 2.66699 13.333 2.66699 13.333V22.667C2.66699 24 4.00033 25.333 5.33366 25.333H10.667C12.0003 25.333 13.3337 24 13.3337 22.667V16C13.3337 14.667 12.0003 13.333 10.667 13.333Z" fill="currentColor"/>
          <path d="M26.667 13.333H21.3337C21.3337 8 26.667 8 26.667 8C26.667 5.333 24.0003 2.667 21.3337 5.333C18.667 8 18.667 13.333 18.667 13.333V22.667C18.667 24 20.0003 25.333 21.3337 25.333H26.667C28.0003 25.333 29.3337 24 29.3337 22.667V16C29.3337 14.667 28.0003 13.333 26.667 13.333Z" fill="currentColor"/>
        </svg>
      </div>
      
      {/* Stars */}
      <div className="flex mb-4 group-hover:scale-105 transition-transform duration-300">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current group-hover:text-yellow-500 transition-colors duration-300" />
        ))}
      </div>
      
      {/* Content */}
      <p className="text-gray-600 italic mb-8 flex-grow leading-relaxed mobile-text group-hover:text-gray-700 transition-colors duration-300">
        "{content}"
      </p>
      
      {/* Author */}
      <div className="flex items-center">
        {imageSrc && (
          <div className="mr-4 relative">
            <img 
              src={imageSrc} 
              alt={author} 
              className="w-14 h-14 rounded-full object-cover ring-4 ring-gray-100 group-hover:ring-logo-blue/30 transition-all duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-logo-blue/20 to-logo-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        )}
        <div>
          <h4 className="font-bold text-gray-800 group-hover:gradient-text transition-all duration-300">
            {author}
          </h4>
          {position && (
            <p className="text-sm text-gray-500 group-hover:text-gray-600 transition-colors duration-300">
              {position}
            </p>
          )}
        </div>
      </div>
      
      {/* Decorative line */}
      <div className="mt-6 h-1 w-0 bg-gradient-to-r from-logo-blue via-logo-purple to-logo-red rounded-full group-hover:w-full transition-all duration-700"></div>
    </div>
  );
};

export default TestimonialCard;