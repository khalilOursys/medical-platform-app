
import { BarChart3, Trophy, Target, Calendar, Clock, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export function ActivityStatsSection() {
  const stats = {
    coursesCompleted: 12,
    totalCourses: 15,
    certificatesEarned: 5,
    learningStreak: 28,
    monthlyGoal: 75, // percentage
    totalLearningHours: 142,
    discussionsParticipated: 23,
    leaderboardPosition: 15
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          My Learning Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Learning Progress */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Course Progress</span>
            <span className="text-sm text-gray-600">
              {stats.coursesCompleted}/{stats.totalCourses}
            </span>
          </div>
          <Progress value={(stats.coursesCompleted / stats.totalCourses) * 100} className="h-2" />
        </div>

        {/* Monthly Goal */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Monthly Goal</span>
            <span className="text-sm text-gray-600">{stats.monthlyGoal}%</span>
          </div>
          <Progress value={stats.monthlyGoal} className="h-2" />
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <Trophy className="w-6 h-6 text-blue-600 mx-auto mb-1" />
            <div className="text-2xl font-bold text-blue-600">{stats.certificatesEarned}</div>
            <div className="text-xs text-gray-600">Certificates</div>
          </div>
          
          <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <Target className="w-6 h-6 text-green-600 mx-auto mb-1" />
            <div className="text-2xl font-bold text-green-600">{stats.learningStreak}</div>
            <div className="text-xs text-gray-600">Day Streak</div>
          </div>
          
          <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <Clock className="w-6 h-6 text-purple-600 mx-auto mb-1" />
            <div className="text-2xl font-bold text-purple-600">{stats.totalLearningHours}</div>
            <div className="text-xs text-gray-600">Learning Hours</div>
          </div>
          
          <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <BookOpen className="w-6 h-6 text-orange-600 mx-auto mb-1" />
            <div className="text-2xl font-bold text-orange-600">{stats.discussionsParticipated}</div>
            <div className="text-xs text-gray-600">Discussions</div>
          </div>
        </div>

        {/* Leaderboard Position */}
        <div className="text-center p-4 border rounded-lg">
          <div className="text-sm text-gray-600 mb-1">Leaderboard Position</div>
          <div className="text-3xl font-bold text-blue-600">#{stats.leaderboardPosition}</div>
          <div className="text-xs text-gray-500">Among all learners</div>
        </div>
      </CardContent>
    </Card>
  );
}
