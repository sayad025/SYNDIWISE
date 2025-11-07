import React from 'react';
import StarIcon from './icons/StarIcon';

interface StarRatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  size?: 'sm' | 'md' | 'lg';
}

const StarRating: React.FC<StarRatingProps> = ({ rating, onRatingChange, size = 'md' }) => {
  const stars = [1, 2, 3, 4, 5];
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <div className="flex items-center space-x-1 rtl:space-x-reverse">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          onClick={onRatingChange ? () => onRatingChange(star) : undefined}
          className={`text-yellow-400 transition-transform duration-150 ${onRatingChange ? 'cursor-pointer hover:scale-125' : 'cursor-default'}`}
          disabled={!onRatingChange}
          aria-label={`Rate ${star} out of 5 stars`}
        >
          <StarIcon
            className={sizeClasses[size]}
            filled={star <= rating}
          />
        </button>
      ))}
    </div>
  );
};

export default StarRating;
