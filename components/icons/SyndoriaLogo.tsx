import React from 'react';

const SyndiwiseLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className={className} 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor"
    strokeWidth="1.2"
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="
        M6,19.5 
        v-8 
        a2.5,2.5 0 0 1 2.5,-2.5 
        h2.5 
        l3,-3.5 
        l3,3.5 
        h2.5 
        a2.5,2.5 0 0 1 2.5,2.5 
        v8 
        a2.5,2.5 0 0 1 -2.5,2.5 
        h-12 
        a2.5,2.5 0 0 1 -2.5,-2.5 
        z
      " 
    />
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="
        M10,9 
        h4
      " 
    />
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="
        M11.7,7.5 
        l0.3,-0.3 
        l0.3,0.3 
        l-0.3,0.3 
        z
      " 
    />
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="
        M12,19.5 
        c-1.5,-3 -2.5,-5 -2.5,-7.5 
        a1.5,1.5 0 0 1 1.5,-1.5 
        h2 
        a1.5,1.5 0 0 1 1.5,1.5 
        c0,2.5 -1,4.5 -2.5,7.5
      "
    />
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="
        M12,19.5 
        v-7
      "
    />
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="
        M8.5,19.5 
        c0,-4 1.5,-7 1.5,-7
      "
    />
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="
        M15.5,19.5 
        c0,-4 -1.5,-7 -1.5,-7
      "
    />
  </svg>
);

export default SyndiwiseLogo;