import React from 'react';
import { useNavigation } from '../../contexts/NavigationContext';
import { ROUTES } from '../../utils/constants';

const Breadcrumb = ({ className = '' }) => {
  const { currentPath, currentState } = useNavigation();

  // 根據當前路徑生成麵包屑
  const getBreadcrumbItems = () => {
    const items = [];

    // 首頁
    if (currentPath === ROUTES.HOME) {
      return items;
    }

    // 載入頁面
    if (currentPath === ROUTES.LOADING) {
      items.push({ label: '首頁', path: ROUTES.HOME });
      items.push({ label: '生成中...', path: null });
      return items;
    }

    // 輸出頁面
    if (currentPath === ROUTES.OUTPUT) {
      items.push({ label: '首頁', path: ROUTES.HOME });
      items.push({ label: '行程結果', path: null });
      return items;
    }

    // 行程詳情頁面
    if (currentPath === ROUTES.ITINERARY_TIMELINE || currentPath === ROUTES.ITINERARY_CARD) {
      items.push({ label: '首頁', path: ROUTES.HOME });
      items.push({ label: '行程結果', path: ROUTES.OUTPUT });
      
      const itinerary = currentState?.itinerary;
      const formData = currentState?.formData;
      if (itinerary && formData) {
        const viewType = currentPath === ROUTES.ITINERARY_TIMELINE ? '時間軸' : '卡片';
        items.push({ 
          label: `${itinerary.days.length}天${formData.destination}行程 - ${viewType}`, 
          path: null 
        });
      }
      return items;
    }

    return items;
  };

  const breadcrumbItems = getBreadcrumbItems();

  if (breadcrumbItems.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-2 p-4 ${className}`}>
      {breadcrumbItems.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <span className="text-[#92a4c9] text-base font-medium leading-normal">/</span>
          )}
          {item.path ? (
            <button 
              className="text-[#92a4c9] text-base font-medium leading-normal hover:text-white transition-colors"
              onClick={() => window.history.back()}
            >
              {item.label}
            </button>
          ) : (
            <span className="text-white text-base font-medium leading-normal">
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Breadcrumb;
