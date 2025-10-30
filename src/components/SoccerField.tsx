'use client';

import { ReactNode, forwardRef } from 'react';

interface SoccerFieldProps {
  children: ReactNode;
  className?: string;
}

const SoccerField = forwardRef<HTMLDivElement, SoccerFieldProps>(({ children, className = '' }, ref) => {
  return (
    <div className={`relative w-full max-w-4xl mx-auto ${className}`}>
      <div
        ref={ref}
        className="relative bg-field-green border-4 border-white rounded-lg shadow-lg"
        style={{
          width: '800px',
          height: '520px',
          backgroundImage: `
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      >
        {/* Center circle */}
        <div 
          className="absolute border-2 border-white rounded-full"
          style={{
            width: '120px',
            height: '120px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)'
          }}
        />
        
        {/* Center line */}
        <div 
          className="absolute bg-white"
          style={{
            width: '2px',
            height: '100%',
            left: '50%',
            transform: 'translateX(-50%)'
          }}
        />
        
        {/* Left penalty area */}
        <div 
          className="absolute border-2 border-white"
          style={{
            width: '132px',
            height: '264px',
            left: '0',
            top: '50%',
            transform: 'translateY(-50%)'
          }}
        />
        
        {/* Left goal area */}
        <div 
          className="absolute border-2 border-white"
          style={{
            width: '44px',
            height: '132px',
            left: '0',
            top: '50%',
            transform: 'translateY(-50%)'
          }}
        />
        
        {/* Right penalty area */}
        <div 
          className="absolute border-2 border-white"
          style={{
            width: '132px',
            height: '264px',
            right: '0',
            top: '50%',
            transform: 'translateY(-50%)'
          }}
        />
        
        {/* Right goal area */}
        <div 
          className="absolute border-2 border-white"
          style={{
            width: '44px',
            height: '132px',
            right: '0',
            top: '50%',
            transform: 'translateY(-50%)'
          }}
        />
        
        {/* Goals */}
        <div 
          className="absolute bg-gray-300 border-2 border-white"
          style={{
            width: '8px',
            height: '80px',
            left: '-8px',
            top: '50%',
            transform: 'translateY(-50%)'
          }}
        />
        
        <div 
          className="absolute bg-gray-300 border-2 border-white"
          style={{
            width: '8px',
            height: '80px',
            right: '-8px',
            top: '50%',
            transform: 'translateY(-50%)'
          }}
        />
        
        {children}
      </div>
    </div>
  );
});

SoccerField.displayName = 'SoccerField';

export default SoccerField;