import React from 'react';
import { useNavigation } from '../../contexts/NavigationContext';
import Button from './Button';

const BackButton = ({ className = '', variant = 'ghost', size = 'md' }) => {
  const { goBack, canGoBack } = useNavigation();

  if (!canGoBack) {
    return null;
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={goBack}
      className={`flex items-center gap-2 ${className}`}
    >
      <span className="material-symbols-outlined text-lg">
        arrow_back
      </span>
      返回
    </Button>
  );
};

export default BackButton;
