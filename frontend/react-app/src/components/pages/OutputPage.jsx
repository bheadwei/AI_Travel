import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Button from '../common/Button';
import ItineraryCard from '../common/ItineraryCard';
import ViewToggle from '../common/ViewToggle';
import Breadcrumb from '../common/Breadcrumb';
import { useNavigation } from '../../contexts/NavigationContext';
import { VIEW_MODES } from '../../utils/constants';

const OutputPage = () => {
  const { goHome, goToTimeline, goToCardView } = useNavigation();
  const location = useLocation();
  const [viewMode, setViewMode] = useState(VIEW_MODES.THUMBNAIL);
  
  const itinerary = location.state?.itinerary;
  const formData = location.state?.formData;

  if (!itinerary) {
    goHome();
    return null;
  }

  const handleViewItinerary = () => {
    if (viewMode === VIEW_MODES.THUMBNAIL) {
      goToTimeline(itinerary, formData);
    } else {
      goToCardView(itinerary, formData);
    }
  };

  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        {/* 標題 */}
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <p className="text-white tracking-light text-[32px] font-bold leading-tight min-w-72">
            Plan your trip
          </p>
        </div>

        {/* 表單重新輸入區域 */}
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Destination</p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#232f48] focus:border-none h-14 placeholder:text-[#92a4c9] p-4 text-base font-normal leading-normal"
              placeholder="Where to?"
              value={formData?.destination || ''}
              readOnly
            />
          </label>
        </div>

        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Days</p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#232f48] focus:border-none h-14 placeholder:text-[#92a4c9] p-4 text-base font-normal leading-normal"
              placeholder="How many days?"
              value={formData?.days || ''}
              readOnly
            />
          </label>
        </div>

        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Interests</p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#232f48] focus:border-none h-14 placeholder:text-[#92a4c9] p-4 text-base font-normal leading-normal"
              placeholder="What are your interests?"
              value={formData?.interests || ''}
              readOnly
            />
          </label>
        </div>

        <div className="flex px-4 py-3 justify-end">
          <Button
            variant="primary"
            onClick={goHome}
          >
            <span className="truncate">Generate New Itinerary</span>
          </Button>
        </div>

        {/* 視圖切換 */}
        <ViewToggle
          currentView={viewMode}
          onViewChange={setViewMode}
        />

        {/* 行程縮圖網格 */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
          {itinerary.days.map((day) => (
            <ItineraryCard
              key={day.day}
              day={day.day}
              theme={day.theme}
              activities={day.activities}
              viewMode="thumbnail"
            />
          ))}
        </div>

        <div className="flex px-4 py-3 justify-end">
          <Button
            variant="primary"
            onClick={handleViewItinerary}
          >
            <span className="truncate">View Itinerary</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OutputPage;
