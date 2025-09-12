import React from 'react';

const ItineraryCard = ({ 
  day, 
  theme, 
  activities = [], 
  viewMode = 'thumbnail',
  className = '' 
}) => {
  const getDayImage = (dayNumber) => {
    const images = [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBqs3nlwgHExkDi2A5CCDiMGlMGR0Rd_KkG7K-ujwnlDD_LZ0I59BVEHa-oM1poWCrBTnEhHJ9tZZM_XGL66JU93R5fQH77ws_-a621YLp4-wvlOQGl-UPaNCpiggvbF7c4NtWGSm7CKDPO9BznCYRQUJP_4SQG0PFQuy3yZ-n5mq_lRdm1qvT9ZxmWm0xKMoEUU4BukRmPHWec1DGOjfAltEJrqq9wKkp7FHIZzlzm85U2iVuu-2jA49rKueP0z8CqZmhjp1lHXGE',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAWCTbPfzrz4YCFZvLIo19LdLBcPRtFqNOEuR0nzfyvvz_A-zAbylbCAhj3DZJSDu13UUTalprwAPTvis7w1QxDMV59FRMcbyLclaiKCMHXwkgeQQfV8Ws1xLYVXsvjuDEIf7XO8rWXCPVE6-4AcydQ1SvYLSFz9cnqUcm7og-23dzWK8veKDZRFkgyF0KkMa55xDmBaEOuj44e8R7pwJlSWXZa4aiXFWY4eFKu_trSMTqnqx1Hf3-IwFR2Su7Ts-smj2EKnONm-Vc',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCXiq-gDWlq9EhFJGpMQ4MQyWzWovCLlNmg1vQlXkGiXEUe4AU7-AvkvJs5sJj2u82v9SyJes1NdI6QNxWqC6XamYkpSqc_fbBV-DaL-hdt0iAYmF4YiQCAiRxl5sGepUv37omGb9cqjMxAVJvwMQBAtxaHqoNSsrp6ivZ2Dwu4aG-44wZBU8B8Cp3kYdPqIYO_zhkVoeE3LhvvHmhEO-6BhvnP0tBdoEGxLzF5eh9puqqzlehuEGI0p4K1XvkifUx8a5qIwZ7jv94',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBFB7BCecUje43MC30Q6tR5W1k57Uo493DLmfR07-L2svN_AXa-BeiPHdhfN7KCCX0PkoEsNTstl_6ynwICwWiey_Xsz2SDgxDI8s4gIfZfryanW6L6f5i5pHV_d2y1cu8gV8Zb2F-CiEcR_5dN2lAgf3d1vogtnTC9vLpYIyZhkn6sdEqDIfFsG9hvXCx7oO2lJ-yW1BbCkUSZdfu3GtvdX-QEi-hEETLMppLsdpyJfHNOC8BRUbwojQF7BINUoCUxRzdi2rxOHXs'
    ];
    return images[(dayNumber - 1) % images.length];
  };

  if (viewMode === 'thumbnail') {
    return (
      <div className={`flex flex-col gap-3 pb-3 ${className}`}>
        <div
          className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg"
          style={{
            backgroundImage: `url("${getDayImage(day)}")`
          }}
        />
        <p className="text-white text-base font-medium leading-normal">
          Day {day}: {theme}
        </p>
      </div>
    );
  }

  if (viewMode === 'card') {
    return (
      <div className={`p-4 ${className}`}>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3">
          Day {day}: {theme}
        </h2>
        {activities.map((activity, index) => (
          <div key={index} className="flex items-stretch justify-between gap-4 rounded-lg mb-4">
            <div className="flex flex-col gap-1 flex-[2_2_0px]">
              <p className="text-white text-base font-bold leading-tight">
                {activity.name}
              </p>
              <p className="text-[#92a4c9] text-sm font-normal leading-normal">
                {activity.time}
              </p>
              {activity.description && (
                <p className="text-[#92a4c9] text-sm font-normal leading-normal mt-2">
                  {activity.description}
                </p>
              )}
            </div>
            <div
              className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg flex-1"
              style={{
                backgroundImage: `url("${getDayImage(day)}")`
              }}
            />
          </div>
        ))}
      </div>
    );
  }

  return null;
};

export default ItineraryCard;
