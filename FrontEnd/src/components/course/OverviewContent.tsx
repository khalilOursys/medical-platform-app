
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Award, Star } from 'lucide-react';

interface OverviewContentProps {
  description: string;
  whatYoullLearn: string[];
  xpPoints: number;
  certificateAvailable: boolean;
}

export function OverviewContent({
  description,
  whatYoullLearn,
  xpPoints,
  certificateAvailable
}: OverviewContentProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>About This Course</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {description}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What You'll Learn</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {whatYoullLearn.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 dark:text-gray-300">{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Star className="w-8 h-8 text-blue-500" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  XP Points
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Earn {xpPoints} XP upon completion
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {certificateAvailable && (
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-blue-500" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Certificate
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Get certified upon completion
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
