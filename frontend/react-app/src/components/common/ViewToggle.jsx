import React from 'react';
import { VIEW_MODES } from '../../utils/constants';

const ViewToggle = ({ 
  currentView, 
  onViewChange, 
  className = '' 
}) => {
  const views = [
    { value: VIEW_MODES.THUMBNAIL, label: 'Thumbnail' },
    { value: VIEW_MODES.CARD, label: 'Card' }
  ];

  return (
    <div className={`flex px-4 py-3 ${className}`}>
      <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-[#232f48] p-1">
        {views.map((view) => (
          <label
            key={view.value}
            className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 transition-all duration-200 ${
              currentView === view.value
                ? 'bg-[#111722] shadow-[0_0_4px_rgba(0,0,0,0.1)] text-white'
                : 'text-[#92a4c9] hover:text-white'
            }`}
          >
            <span className="truncate text-sm font-medium leading-normal">
              {view.label}
            </span>
            <input
              type="radio"
              name="view-mode"
              className="invisible w-0"
              value={view.value}
              checked={currentView === view.value}
              onChange={(e) => onViewChange(e.target.value)}
            />
          </label>
        ))}
      </div>
    </div>
  );
};

export default ViewToggle;
