import { Button } from "@/components/ui/button";
import { Plus, Target, Trophy } from "lucide-react";

interface GoalHeaderProps {
  onAddGoal: () => void;
  totalActiveGoals: number;
  totalCompletedGoals: number;
}

export function GoalHeader({
  onAddGoal,
  totalActiveGoals,
  totalCompletedGoals,
}: GoalHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            My Learning Goals 🎯
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Set personalized learning objectives and track your professional
            development journey
          </p>
        </div>
        <Button onClick={onAddGoal} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add New Goal
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                {totalActiveGoals}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Active Goals
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <Trophy className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                {totalCompletedGoals}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Completed Goals
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
