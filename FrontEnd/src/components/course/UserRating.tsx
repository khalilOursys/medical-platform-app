
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StarRating } from '@/components/ui/star-rating';

interface UserRatingProps {
  onRatingSubmit?: (rating: number) => void;
}

export function UserRating({ onRatingSubmit }: UserRatingProps) {
  const [userRating, setUserRating] = useState(0);
  const [hasRated, setHasRated] = useState(false);

  const handleRatingChange = (rating: number) => {
    setUserRating(rating);
  };

  const handleSubmitRating = () => {
    if (userRating > 0) {
      setHasRated(true);
      onRatingSubmit?.(userRating);
      console.log('User rated:', userRating, 'stars');
    }
  };

  if (hasRated) {
    return (
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Thank you for rating this course!
            </span>
            <StarRating initialRating={userRating} readonly size="sm" />
            <span className="text-sm font-medium">{userRating}/5</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mb-6">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-4">
          Rate this course
          <StarRating 
            initialRating={userRating} 
            onRatingChange={handleRatingChange}
            size="lg"
          />
          {userRating > 0 && (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">{userRating}/5</span>
              <Button size="sm" onClick={handleSubmitRating}>
                Submit Rating
              </Button>
            </div>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {userRating === 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Click on the stars to rate this course
          </p>
        )}
      </CardContent>
    </Card>
  );
}
