import React from 'react';

const Logo = ({ scrolled, footer = false }) => {
  const textColor = footer 
    ? "text-white" 
    : scrolled 
      ? "text-primary-600" 
      : "text-white";
      
  return (
    <div className="flex items-center">
      <div className="w-10 h-10 rounded-full bg-secondary-300 flex items-center justify-center mr-2">
        <span className="text-primary-600 font-bold text-xl">E</span>
      </div>
      <span className={`font-bold text-xl ${textColor}`}>
        EduCert
      </span>
    </div>
  );
};

export default Logo;