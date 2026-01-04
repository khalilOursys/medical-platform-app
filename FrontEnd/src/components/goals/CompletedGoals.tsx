
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Trophy, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { Goal } from '@/pages/GoalsPage';

interface CompletedGoalsProps {
  goals: Goal[];
}

export function CompletedGoals({ goals }: CompletedGoalsProps) {
  const getGoalTypeLabel = (type: Goal['type']) => {
    const labels = {
      courses: 'Courses',
      cme: 'CME Credits',
      hours: 'Hours/Week',
      topic: 'Topic Mastery',
      discussions: 'Discussions',
      content: 'Content Pieces'
    };
    return labels[type];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Trophy className="w-6 h-6 text-yellow-500" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Completed Goals ({goals.length})
        </h2>
      </div>

      <div className="grid gap-4">
        {goals.map((goal) => (
          <Card key={goal.id} className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 border-green-200 dark:border-green-800">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg flex items-center gap-2 text-green-800 dark:text-green-100">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    {goal.title}
                  </CardTitle>
                  <div className="flex items-center gap-4 text-sm text-green-700 dark:text-green-300 mt-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">
                      {getGoalTypeLabel(goal.type)}
                    </Badge>
                    {goal.completedDate && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Completed {format(goal.completedDate, 'MMM d, yyyy')}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    100%
                  </div>
                  <div className="text-sm text-green-600 dark:text-green-400">
                    {goal.target} / {goal.target}
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              {goal.description && (
                <p className="text-green-700 dark:text-green-300 text-sm mb-3">
                  {goal.description}
                </p>
              )}
              
              <div className="flex flex-wrap gap-2">
                {goal.tags.map((tag) => (
                  <Badge 
                    key={tag} 
                    variant="outline" 
                    className="border-green-300 text-green-700 dark:border-green-700 dark:text-green-300"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
