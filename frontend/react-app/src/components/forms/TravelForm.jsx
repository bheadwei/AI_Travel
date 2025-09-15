import React from 'react';
import { useForm } from 'react-hook-form';
import Button from '../common/Button';
import ErrorMessage from '../common/ErrorMessage';
import { VALIDATION_RULES } from '../../utils/constants';

const TravelForm = ({ onSubmit, loading = false, error = '', onErrorClear }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const handleFormSubmit = (data) => {
    // 清除錯誤
    if (onErrorClear) onErrorClear();
    
    // 驗證表單
    if (!data.destination || !data.days || !data.interests) {
      if (onErrorClear) onErrorClear('請填寫所有必填欄位');
      return;
    }

    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* 目的地 */}
        <div className="flex flex-col items-start">
          <label className="mb-2 text-sm font-medium text-gray-400" htmlFor="destination">
            想去的地方
          </label>
          <div className="relative w-full">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
              location_on
            </span>
            <input
              {...register('destination', VALIDATION_RULES.destination)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400"
              id="destination"
              placeholder="例如：東京"
              type="text"
              disabled={loading}
            />
          </div>
          {errors.destination && (
            <p className="text-red-400 text-sm mt-1">{errors.destination.message}</p>
          )}
        </div>

        {/* 旅遊天數 */}
        <div className="flex flex-col items-start">
          <label className="mb-2 text-sm font-medium text-gray-400" htmlFor="days">
            旅遊天數
          </label>
          <div className="relative w-full">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
              calendar_today
            </span>
            <input
              {...register('days', VALIDATION_RULES.days)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400"
              id="days"
              placeholder="例如：5"
              type="number"
              min="1"
              max="30"
              disabled={loading}
            />
          </div>
          {errors.days && (
            <p className="text-red-400 text-sm mt-1">{errors.days.message}</p>
          )}
        </div>

        {/* 興趣 */}
        <div className="flex flex-col items-start col-span-1 md:col-span-2">
          <label className="mb-2 text-sm font-medium text-gray-400" htmlFor="interests">
            興趣 (以逗號分隔)
          </label>
          <div className="relative w-full">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
              interests
            </span>
            <input
              {...register('interests', VALIDATION_RULES.interests)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400"
              id="interests"
              placeholder="例如：美食, 購物, 歷史古蹟"
              type="text"
              disabled={loading}
            />
          </div>
          {errors.interests && (
            <p className="text-red-400 text-sm mt-1">{errors.interests.message}</p>
          )}
        </div>
      </div>

      {error && (
        <div className="mb-4">
          <ErrorMessage message={error} onClose={() => onErrorClear && onErrorClear()} />
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        loading={loading}
        disabled={loading}
        className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg transition-colors text-lg shadow-lg shadow-cyan-500/30"
      >
        <span className="material-symbols-outlined align-middle mr-2 text-xl">
          send
        </span>
        自動生成行程
      </Button>
    </form>
  );
};

export default TravelForm;
