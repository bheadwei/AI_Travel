import React from 'react';

const Timeline = ({ activities = [], className = '' }) => {
  const getActivityImage = (index) => {
    const images = [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD5MZopaB5YPQF7BEfaBgiZrTHBv53ZZ_278qCU91ZAcE30YtMsV2_z0QcvOMFwIfztZEf54yCWMgQMCQ6-PMLbGnGRt6rHG_DPRCePazsPpuhvDasSs7GPAzK6Ho6v2909ngm1JFTSMnHrKncS2v1UPBQdxzrBeBo5RW3wbLH3NyALf6Yr2CrflgzykSLc8Jt8eohqatdS2Ti7VqPGNELlRg4CYgWGNWENrCyWiGfzktLVwrBX717MUxAfpUSvVBX8EYghQQ2tIRY',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA1uivHUjNtP6EbjbIse2LVMnwnR3aEPSRiAYGEYDFNzWiwyRJfZ9K9j1ctEgJCuvAOAJ1Z9swrUIs9ZwqkOFBbwPc7XtXTiXNUhRWVt-DsGAYZ9CNtcqZ1H_jRyeaMuxrpKgoimvnwUORhj-8IMs7aAxK1o1qoaPcZc7gsOhoWcypBSjhQVoC7yvgxjHqOFywG6c6pAbeYvZo2YqV3xlXMISmv-SMxgql8m8idFWmBP4idt7TdLG2Jf7c-E5hDA4reKwvhX7QOvBM',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAEXLXUW9y4eyMwPLlAAQjP6BvjP3mzEVsBmbryw0t0LiGQAE1OMNlkaap0kuOCjmoFiBDRgJOl7BbBt-YgkrM_Q3uZViZfkxakgf1kE_A0Ulo5s2V9G0dczj0y8cxW8S01BPbzoheDuvwNBkkZmgWMZCc9pqGZYhUhcLQmeqvtpQY4YIwvPujDnqxzdR9KHSdLgdT1fgAJdrHOga39H0TWM52dKlgmTDfBYi3tCJLQokAF2gIH8WelqR2dmh8W-LRtlsc0JX6ubiY',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC1qJ-TuWHbDCwe_9kisFx2RWhH3W8luQmd3y3OXGF8gkUcEsD5Xua2jBIkkhjv81hQU1rXGxSJiuHakBSase46hi3LAE-aLShA8dPIDGukf7v4cpCPOEFZgT1IG80KAQBczy1W_JdQ1bJF9PHxrJv0NyN9JGr0BMC_cgOwIumkZD5kQdlnn14nmQPqBvHO15vQiT2vJW6yHWVpv6qOoA7DzH1DNl9huC-DzzhCqyyhn4AFrRtHYESsigXtjdE0RexjgzZn6Nq74hM'
    ];
    return images[index % images.length];
  };

  return (
    <div className={`grid grid-cols-[40px_1fr] gap-x-2 px-4 ${className}`}>
      {activities.map((activity, index) => (
        <React.Fragment key={index}>
          {/* 時間點圓圈 */}
          <div className="flex flex-col items-center gap-1 pt-3">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-6"
              style={{
                backgroundImage: `url("${getActivityImage(index)}")`
              }}
            />
            {index < activities.length - 1 && (
              <div className="w-[1.5px] bg-[#324467] h-2 grow" />
            )}
          </div>

          {/* 活動內容 */}
          <div className="flex flex-1 flex-col py-3">
            <p className="text-white text-base font-medium leading-normal">
              {activity.name}
            </p>
            <p className="text-[#92a4c9] text-base font-normal leading-normal">
              {activity.time}
            </p>
            {activity.description && (
              <p className="text-[#92a4c9] text-sm font-normal leading-normal mt-1">
                {activity.description}
              </p>
            )}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

export default Timeline;
