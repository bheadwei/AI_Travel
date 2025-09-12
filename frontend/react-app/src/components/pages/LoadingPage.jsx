import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Button from '../common/Button';
import ProgressBar from '../common/ProgressBar';
import { useNavigation } from '../../contexts/NavigationContext';
import { LOADING_MESSAGES } from '../../utils/constants';
import { useItinerary } from '../../hooks/useItinerary';

const LoadingPage = () => {
  const { goHome, goToOutput } = useNavigation();
  const location = useLocation();
  const { generateItinerary, loading, error, cancelGeneration } = useItinerary();
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const formData = location.state?.formData;

  useEffect(() => {
    if (!formData) {
      goHome();
      return;
    }

    // 開始生成行程
    const generateItineraryData = async () => {
      const prompt = `目的地：${formData.destination}，天數：${formData.days}天，興趣：${formData.interests}`;
      const result = await generateItinerary(prompt);
      
      if (result) {
        // 生成成功，導航到輸出頁面
        goToOutput(result, formData);
      }
    };

    generateItineraryData();
  }, [formData, generateItinerary, goHome, goToOutput]);

  // 載入訊息輪播
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // 進度條動畫
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev; // 保持在90%，直到完成
        return prev + Math.random() * 15;
      });
    }, 800);

    return () => clearInterval(progressInterval);
  }, []);

  // 當生成完成時，進度條跳到100%
  useEffect(() => {
    if (!loading && progress < 100) {
      setProgress(100);
    }
  }, [loading, progress]);

  const handleCancel = () => {
    cancelGeneration();
    goHome();
  };

  if (error) {
    return (
      <div className="px-40 flex flex-1 justify-center py-5">
        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
          <div className="flex flex-col gap-3 p-4">
            <div className="text-center">
              <h2 className="text-white text-2xl font-bold mb-4">生成行程時發生錯誤</h2>
              <p className="text-red-400 mb-6">{error}</p>
              <Button onClick={goHome}>
                返回首頁
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex flex-col gap-3 p-4">
          <div className="flex gap-6 justify-between">
            <p className="text-white text-base font-medium leading-normal">
              {LOADING_MESSAGES[currentMessageIndex]}
            </p>
          </div>
          
          {/* 進度條 */}
          <ProgressBar 
            progress={progress} 
            animated={true}
            showPercentage={false}
          />
          
          <p className="text-[#92a4c9] text-sm font-normal leading-normal">
            This may take a few moments
          </p>
        </div>
        
        <p className="text-white text-base font-normal leading-normal pb-3 pt-1 px-4 text-center">
          Our AI is crafting a personalized itinerary based on your preferences. Get ready for an unforgettable journey!
        </p>
        
        <div className="flex px-4 py-3 justify-center">
          <Button
            variant="secondary"
            onClick={handleCancel}
            disabled={loading}
          >
            <span className="truncate">Cancel</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoadingPage;
