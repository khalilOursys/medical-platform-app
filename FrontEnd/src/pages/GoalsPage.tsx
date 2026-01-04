import { useState } from "react";
import { GoalHeader } from "@/components/goals/GoalHeader";
import { GoalSetupForm } from "@/components/goals/GoalSetupForm";
import { ActiveGoals } from "@/components/goals/ActiveGoals";
import { CompletedGoals } from "@/components/goals/CompletedGoals";

export interface Goal {
    id: string;
    type: "courses" | "cme" | "hours" | "topic" | "discussions" | "content";
    title: string;
    description: string;
    target: number;
    current: number;
    deadline: string;
    topic?: string;
    tags: string[];
    milestones: {
        id: string;
        title: string;
        description: string;
        completed: boolean;
        tags: string[];
        aiRecommended?: boolean;
        progress?: number;
    }[];
    completed: boolean;
    completedDate?: string;
}

interface GoalFormData {
    type: "courses" | "cme" | "hours" | "topic" | "discussions" | "content";
    title: string;
    description: string;
    target: number;
    deadline: string;
    topic?: string;
}

const GoalsPage = () => {
    const [showSetupForm, setShowSetupForm] = useState(false);
    const [goals, setGoals] = useState<Goal[]>([
        {
            id: "1",
            type: "courses",
            title: "Complete 5 Cardiology Courses",
            description: "Focus on advanced cardiac procedures and diagnostics",
            target: 5,
            current: 2,
            deadline: "2024-12-31",
            tags: ["Cardiology", "Advanced", "Clinical"],
            milestones: [
                {
                    id: "1-1",
                    title: "Complete Basic Cardiac Anatomy",
                    description: "Understand heart structure and function",
                    completed: true,
                    tags: ["Anatomy", "Cardiology", "Basics"],
                    aiRecommended: true,
                    progress: 100,
                },
                {
                    id: "1-2",
                    title: "Master ECG Interpretation",
                    description: "Learn to read and interpret electrocardiograms",
                    completed: true,
                    tags: ["ECG", "Diagnostics", "Cardiology"],
                    aiRecommended: true,
                    progress: 100,
                },
                {
                    id: "1-3",
                    title: "Study Cardiac Catheterization",
                    description: "Advanced interventional cardiology procedures",
                    completed: false,
                    tags: ["Interventional", "Procedures", "Advanced"],
                    aiRecommended: true,
                    progress: 30,
                },
            ],
            completed: false,
        },
        {
            id: "2",
            type: "cme",
            title: "Earn 25 CME Credits",
            description: "Complete continuing medical education requirements",
            target: 25,
            current: 15,
            deadline: "2024-11-30",
            tags: ["CME", "Continuing Education", "Professional Development"],
            milestones: [
                {
                    id: "2-1",
                    title: "Complete Emergency Medicine CME",
                    description: "Earn 10 credits in emergency medicine",
                    completed: true,
                    tags: ["Emergency Medicine", "CME", "Trauma"],
                    aiRecommended: true,
                    progress: 100,
                },
                {
                    id: "2-2",
                    title: "Attend Medical Ethics Seminar",
                    description: "Earn 5 credits in medical ethics",
                    completed: true,
                    tags: ["Ethics", "Professional", "Seminar"],
                    aiRecommended: true,
                    progress: 100,
                },
                {
                    id: "2-3",
                    title: "Complete Pediatrics Update Course",
                    description: "Earn 10 credits in pediatric medicine",
                    completed: false,
                    tags: ["Pediatrics", "Updates", "Children"],
                    aiRecommended: true,
                    progress: 60,
                },
            ],
            completed: false,
        },
    ]);

    const [completedGoals] = useState<Goal[]>([
        {
            id: "3",
            type: "hours",
            title: "Study 20 Hours Per Week",
            description: "Maintain consistent learning schedule",
            target: 20,
            current: 20,
            deadline: "2024-06-30",
            tags: ["Time Management", "Consistency", "Study Habits"],
            milestones: [],
            completed: true,
            completedDate: "2024-06-30",
        },
    ]);

    const handleAddGoal = (goalData: GoalFormData) => {
        // Generate AI-powered milestones based on goal type and topic
        const generateMilestones = (
            type: string,
            target: number,
            topic?: string
        ) => {
            const baseMilestones = [];

            if (type === "courses") {
                const courseTopics = topic
                    ? [topic]
                    : ["Fundamentals", "Intermediate", "Advanced"];
                for (let i = 0; i < Math.min(target, 3); i++) {
                    baseMilestones.push({
                        id: `${Date.now()}-${i}`,
                        title: `Complete ${courseTopics[i] || "Course"} Level ${i + 1}`,
                        description: `Master ${courseTopics[i] || "essential"
                            } concepts and skills`,
                        completed: false,
                        tags: [courseTopics[i] || "General", "Learning", "Progress"],
                        aiRecommended: true,
                        progress: 0,
                    });
                }
            } else if (type === "cme") {
                const cmeAreas = [
                    "Clinical Skills",
                    "Professional Development",
                    "Specialty Focus",
                ];
                for (let i = 0; i < Math.min(3, Math.ceil(target / 10)); i++) {
                    baseMilestones.push({
                        id: `${Date.now()}-${i}`,
                        title: `Earn ${Math.ceil(target / 3)} Credits in ${cmeAreas[i]}`,
                        description: `Focus on ${cmeAreas[i].toLowerCase()} development`,
                        completed: false,
                        tags: ["CME", cmeAreas[i], "Credits"],
                        aiRecommended: true,
                        progress: 0,
                    });
                }
            } else if (type === "topic") {
                const topicMilestones = ["Basics", "Application", "Mastery"];
                topicMilestones.forEach((level, i) => {
                    baseMilestones.push({
                        id: `${Date.now()}-${i}`,
                        title: `${level} in ${topic || "Selected Topic"}`,
                        description: `Achieve ${level.toLowerCase()} level understanding`,
                        completed: false,
                        tags: [topic || "Topic", level, "Knowledge"],
                        aiRecommended: true,
                        progress: 0,
                    });
                });
            }

            return baseMilestones;
        };

        const newGoal: Goal = {
            id: Date.now().toString(),
            ...goalData,
            current: 0,
            tags: goalData.topic ? [goalData.topic, goalData.type] : [goalData.type],
            milestones: generateMilestones(
                goalData.type,
                goalData.target,
                goalData.topic
            ),
            completed: false,
        };

        setGoals((prev) => [...prev, newGoal]);
        setShowSetupForm(false);
    };

    const handleEditGoal = (goalId: string) => {
        console.log("Edit goal:", goalId);
    };

    const handleCompleteGoal = (goalId: string) => {
        console.log("Complete goal:", goalId);
    };

    const handleDeleteGoal = (goalId: string) => {
        setGoals((prev) => prev.filter((goal) => goal.id !== goalId));
    };

    return (
        <main className="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors">
            <div className="w-full">
                <div className="add-goal-wrapper">
                    <GoalHeader
                        onAddGoal={() => setShowSetupForm(true)}
                        totalActiveGoals={goals.length}
                        totalCompletedGoals={completedGoals.length}
                    />
                </div>

                {showSetupForm && (
                    <div className="mb-8">
                        <GoalSetupForm
                            onSubmit={handleAddGoal}
                            onCancel={() => setShowSetupForm(false)}
                        />
                    </div>
                )}

                <div className="space-y-8">
                    <ActiveGoals
                        goals={goals}
                        onEdit={handleEditGoal}
                        onComplete={handleCompleteGoal}
                        onDelete={handleDeleteGoal}
                    />
                    <CompletedGoals goals={completedGoals} />
                </div>
            </div>
        </main>
    );
};

export default GoalsPage;
