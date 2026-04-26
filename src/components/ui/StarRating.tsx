import { StarIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarOutlineIcon } from '@heroicons/react/24/outline';

interface StarRatingProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
}

export default function StarRating({ rating, size = 'sm' }: StarRatingProps) {
  const sizeClass = size === 'sm' ? 'h-4 w-4' : size === 'md' ? 'h-5 w-5' : 'h-6 w-6';

  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star}>
          {star <= rating ? (
            <StarIcon className={`${sizeClass} text-yellow-400`} />
          ) : star - rating < 1 ? (
            <div className="relative">
              <StarOutlineIcon className={`${sizeClass} text-yellow-400`} />
              <div 
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${(rating % 1) * 100}%` }}
              >
                <StarIcon className={`${sizeClass} text-yellow-400`} />
              </div>
            </div>
          ) : (
            <StarOutlineIcon className={`${sizeClass} text-yellow-400`} />
          )}
        </span>
      ))}
    </div>
  );
}