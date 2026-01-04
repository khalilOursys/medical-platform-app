
import { Star, Clock, BookOpen, Share, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface CourseHeaderProps {
  title: string;
  totalDuration: string;
  totalLessons: number;
  overallRating: number;
  totalReviews: number;
  onEnrollClick: () => void;
  onShareClick: () => void;
  onDownloadClick: () => void;
}

export function CourseHeader({
  title,
  totalDuration,
  totalLessons,
  overallRating,
  totalReviews,
  onEnrollClick,
  onShareClick,
  onDownloadClick
}: CourseHeaderProps) {
  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="font-medium">{overallRating}</span>
                <span>({totalReviews.toLocaleString()} reviews)</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{totalDuration}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                <span>{totalLessons} lessons</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={onShareClick}
              className="flex items-center gap-2"
            >
              <Share className="w-4 h-4" />
              Share
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={onDownloadClick}
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download
            </Button>
            
            <Button
              onClick={onEnrollClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8"
            >
              Enroll Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
