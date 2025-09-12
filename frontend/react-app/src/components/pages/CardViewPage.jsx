import React from 'react';
import { useLocation } from 'react-router-dom';
import Button from '../common/Button';
import ItineraryCard from '../common/ItineraryCard';
import Breadcrumb from '../common/Breadcrumb';
import { useNavigation } from '../../contexts/NavigationContext';

const CardViewPage = () => {
  const { goHome } = useNavigation();
  const location = useLocation();
  
  const itinerary = location.state?.itinerary;
  const formData = location.state?.formData;

  if (!itinerary) {
    goHome();
    return null;
  }

  const handleSaveItinerary = () => {
    // TODO: 實作儲存行程功能
    console.log('Saving itinerary:', itinerary);
    alert('行程已儲存！');
  };

  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        {/* 麵包屑導航 */}
        <Breadcrumb />

        {/* 行程標題和描述 */}
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <div className="flex min-w-72 flex-col gap-3">
            <p className="text-white tracking-light text-[32px] font-bold leading-tight">
              {itinerary.title}
            </p>
            <p className="text-[#92a4c9] text-sm font-normal leading-normal">
              A curated itinerary for your {itinerary.days.length}-day adventure in {formData?.destination}, blending cultural landmarks with modern city experiences.
            </p>
          </div>
        </div>

        {/* 每日行程卡片 */}
        {itinerary.days.map((day) => (
          <ItineraryCard
            key={day.day}
            day={day.day}
            theme={day.theme}
            activities={day.activities}
            viewMode="card"
          />
        ))}

        {/* 儲存按鈕 */}
        <div className="flex px-4 py-3 justify-end">
          <Button
            variant="primary"
            onClick={handleSaveItinerary}
          >
            <span className="truncate">Save Itinerary</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CardViewPage;
