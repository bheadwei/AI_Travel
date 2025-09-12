import React from 'react';

const ProgressBar = ({ 
  progress = 0, 
  className = '',
  showPercentage = false,
  animated = true 
}) => {
  return (
    <div className={`w-full ${className}`}>
      <div className="rounded bg-[#324467] overflow-hidden">
        <div 
          className={`h-2 rounded bg-[#0d40a5] transition-all duration-500 ease-out ${
            animated ? 'animate-pulse' : ''
          }`}
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
      {showPercentage && (
        <div className="text-right text-sm text-[#92a4c9] mt-1">
          {Math.round(progress)}%
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
