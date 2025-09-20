import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  onClick,
  className = '',
  disabled = false,
  type = 'button'
}) => {
  const baseClasses = "relative rounded-full font-semibold transition-all duration-300 inline-flex items-center justify-center touch-manipulation disabled:opacity-50 disabled:cursor-not-allowed button-modern interactive-hover";
  
  const variantClasses = {
    primary: "bg-logo-blue text-white shadow-lg hover:shadow-2xl hover:bg-blue-600 active:scale-95 pulse-glow",
    secondary: "bg-logo-red text-white shadow-lg hover:shadow-2xl hover:bg-red-600 active:scale-95",
    outline: "bg-transparent border-2 border-logo-blue text-logo-blue hover:bg-blue-50 hover:border-blue-600 active:scale-95"
  };
  
  const sizeClasses = {
    sm: "py-2 px-4 text-sm min-h-[40px]",
    md: "py-3 px-6 text-sm sm:text-base min-h-[48px]",
    lg: "py-4 px-8 text-base sm:text-lg min-h-[56px]",
    xl: "py-5 px-10 text-lg sm:text-xl min-h-[64px]"
  };
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;