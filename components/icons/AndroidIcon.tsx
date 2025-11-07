import React from 'react';

const AndroidIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.2,5.2a1,1,0,0,0-1.5-.6L14,5.4V3.8a1,1,0,0,0-1-1H11a1,1,0,0,0-1,1v1.6L8.3,4.6a1,1,0,0,0-1.5.6L4.4,10.7a1,1,0,0,0,1,1.3H18.6a1,1,0,0,0,1-1.3ZM9.5,9.2A1.2,1.2,0,1,1,10.7,8,1.2,1.2,0,0,1,9.5,9.2Zm5,0A1.2,1.2,0,1,1,15.7,8,1.2,1.2,0,0,1,14.5,9.2Z M18,17.4a1,1,0,0,1-1,1H7a1,1,0,0,1-1-1V13.8H18Z"/>
    </svg>
);
export default AndroidIcon;