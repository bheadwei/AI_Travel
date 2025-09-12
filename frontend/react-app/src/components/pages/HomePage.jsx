import React from 'react';
import TravelForm from '../forms/TravelForm';
import { useNavigation } from '../../contexts/NavigationContext';

const HomePage = () => {
  const { goToLoading } = useNavigation();
  const [error, setError] = React.useState('');

  const handleFormSubmit = (data) => {
    // 導航到載入頁面
    goToLoading(data);
  };

  const handleErrorClear = (newError = '') => {
    setError(newError);
  };

  return (
    <main className="flex-grow flex items-center justify-center bg-image" 
          style={{
            backgroundImage: 'url("https://storage.googleapis.com/pai-images/e7e930f764a74288b8f2195f269a91d2.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}>
      <div className="text-center bg-gray-900 bg-opacity-70 p-12 rounded-lg backdrop-blur-sm">
        <h1 className="text-5xl font-bold mb-4">探索未知，定義你的旅程</h1>
        <p className="text-xl mb-8 text-gray-300">輸入目的地、天數與興趣，讓我們為您打造專屬行程</p>
        
        <TravelForm
          onSubmit={handleFormSubmit}
          error={error}
          onErrorClear={handleErrorClear}
        />
      </div>
    </main>
  );
};

export default HomePage;
