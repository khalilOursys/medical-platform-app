
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Calendar, Edit, Trash2, CheckCircle, Target, Sparkles } from 'lucide-react';
import { Goal } from '@/pages/GoalsPage';

export interface ActiveGoalsProps {
  goals: Goal[];
  onEdit: (goalId: string) => void;
  onComplete: (goalId: string) => void;
  onDelete: (goalId: string) => void;
}

export function ActiveGoals({ goals, onEdit, onComplete, onDelete }: ActiveGoalsProps) {
  if (goals.length === 0) {
    return (
      <div className="text-center py-12">
        <Target className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
          No Active Goals Yet
        </h3>
        <p className="text-gray-500 dark:text-gray-500">
          Set your first learning goal to start tracking your progress!
        </p>
      </div>
    );
  }

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const getDeadlineStatus = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const timeDiff = deadlineDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    
    if (daysDiff < 0) return { status: 'overdue', text: 'Overdue', color: 'text-red-600' };
    if (daysDiff <= 7) return { status: 'urgent', text: `${daysDiff} days left`, color: 'text-orange-600' };
    if (daysDiff <= 30) return { status: 'upcoming', text: `${daysDiff} days left`, color: 'text-yellow-600' };
    return { status: 'normal', text: `${daysDiff} days left`, color: 'text-green-600' };
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">
        Active Goals ({goals.length})
      </h2>
      
      <div className="grid gap-6">
        {goals.map((goal) => {
          const progressPercentage = getProgressPercentage(goal.current, goal.target);
          const deadlineInfo = getDeadlineStatus(goal.deadline);
          
          return (
            <Card key={goal.id} className="transition-all hover:shadow-lg">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2 flex items-center gap-2">
                      {goal.title}
                      <Badge variant="outline" className="text-xs">
                        {goal.type.toUpperCase()}
                      </Badge>
                    </CardTitle>
                    <p className="text-gray-600 dark:text-gray-400 mb-3">
                      {goal.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span className={deadlineInfo.color}>
                          {deadlineInfo.text}
                        </span>
                      </div>
                      <div>
                        Progress: {goal.current}/{goal.target}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(goal.id)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onComplete(goal.id)}
                    >
                      <CheckCircle className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDelete(goal.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Overall Progress
                    </span>
                    <span className="text-sm font-bold text-gray-800 dark:text-gray-200">
                      {Math.round(progressPercentage)}%
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>
                
                {goal.tags.length > 0 && (
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {goal.tags.map((tag, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                {goal.milestones.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-blue-500" />
                      AI-Recommended Milestones
                    </h4>
                    
                    <div className="space-y-3">
                      {goal.milestones.map((milestone) => (
                        <div
                          key={milestone.id}
                          className={`p-3 rounded-lg border ${
                            milestone.completed
                              ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                              : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h5 className={`font-medium ${
                                  milestone.completed
                                    ? 'text-green-800 dark:text-green-200 line-through'
                                    : 'text-gray-800 dark:text-gray-200'
                                }`}>
                                  {milestone.title}
                                </h5>
                                {milestone.aiRecommended && (
                                  <Badge variant="outline" className="text-xs bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                                    AI
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                {milestone.description}
                              </p>
                              
                              {milestone.progress !== undefined && !milestone.completed && (
                                <div className="mb-2">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs text-gray-500">Progress</span>
                                    <span className="text-xs font-medium">{milestone.progress}%</span>
                                  </div>
                                  <Progress value={milestone.progress} className="h-1" />
                                </div>
                              )}
                              
                              <div className="flex flex-wrap gap-1">
                                {milestone.tags.map((tag, tagIndex) => (
                                  <Badge
                                    key={tagIndex}
                                    variant="outline"
                                    className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                                  >
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            
                            {milestone.completed && (
                              <CheckCircle className="w-5 h-5 text-green-600 ml-2 flex-shrink-0" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
