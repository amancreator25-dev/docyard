import React from 'react';
import LogoImg from '../assets/logO.png' // adjust path as needed

export default function Logo() {
  return (
    <div className="flex items-center space-x-2">
  <img 
    src={LogoImg} 
    alt="Logo" 
    className="h-10 w-10 object-scale-down rounded-full object-cover" 
  />
  <span className="text-xl font-bold text-gray-800">DocYard</span>
</div>
  );
}