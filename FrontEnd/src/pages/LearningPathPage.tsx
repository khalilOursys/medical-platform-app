import { useState, useCallback, useMemo } from 'react';
import {
    BookOpen,
    CheckCircle,
    Clock,
    Award,
    Target,
    TrendingUp,
    Play,
    Star,
    Calendar,
    Users,
    Plus,
    Edit2,
    Trash2,
    MoreVertical,
    ChevronDown,
    ChevronRight,
    Sparkles,
    Loader2,
    X,
} from 'lucide-react';

// --- MOCK DATA STRUCTURE (Initial State for Local App) ---
const initialLearningChapters = [
    {
        id: '1',
        goalId: '1',
        title: 'Month 1: Advancing in Clinical Pharmacology',
        description: 'Master drug interactions, dosing protocols, and patient safety in clinical settings',
        deadline: '2024-08-31',
        overallProgress: 65,
        completed: false,
        hasNewContent: true,
        newContentCount: 3,
        milestones: [
            {
                id: '1-1',
                title: 'Understand Oncological Drug Interactions',
                description: 'Master the complex interactions between cancer medications and other drugs',
                tags: ['Oncology', 'Drug Interactions', 'Patient Safety'],
                progress: 80,
                completed: false,
                aiRecommended: true,
                hasNewCourses: true,
                newCoursesCount: 2,
                courses: [
                    {
                        id: 'c1-1',
                        title: 'Advanced Oncology Pharmacology',
                        description: 'Comprehensive guide to cancer drug mechanisms and interactions',
                        duration: '4 hours',
                        cmePoints: 4,
                        difficulty: 'Advanced',
                        rating: 4.8,
                        enrollments: 1250,
                        tags: ['Oncology', 'Pharmacology', 'Drug Interactions'],
                        completed: true,
                        isNew: false
                    },
                    {
                        id: 'c1-2',
                        title: 'Drug Interaction Management',
                        description: 'Practical approaches to identifying and managing drug interactions',
                        duration: '2.5 hours',
                        cmePoints: 2,
                        difficulty: 'Intermediate',
                        rating: 4.6,
                        enrollments: 890,
                        tags: ['Drug Interactions', 'Patient Safety', 'Clinical Practice'],
                        completed: false,
                        isNew: true, // Local state we manage
                        addedDate: '2024-01-20'
                    },
                    {
                        id: 'c1-3',
                        title: 'Chemotherapy Drug Safety Protocols',
                        description: 'Essential safety guidelines for handling and administering chemotherapy',
                        duration: '3 hours',
                        cmePoints: 3,
                        difficulty: 'Advanced',
                        rating: 4.9,
                        enrollments: 756,
                        tags: ['Oncology', 'Safety', 'Protocols'],
                        completed: false,
                        isNew: true, // Local state we manage
                        addedDate: '2024-01-22'
                    }
                ]
            },
            {
                id: '1-2',
                title: 'Master Clinical Dosing Protocols',
                description: 'Learn evidence-based dosing strategies for various patient populations',
                tags: ['Dosing', 'Clinical Guidelines', 'Patient Care'],
                progress: 45,
                completed: false,
                aiRecommended: true,
                hasNewCourses: true,
                newCoursesCount: 1,
                courses: [
                    {
                        id: 'c2-1',
                        title: 'Pediatric Dosing Fundamentals',
                        description: 'Safe and effective medication dosing for children',
                        duration: '3 hours',
                        cmePoints: 3,
                        difficulty: 'Intermediate',
                        rating: 4.7,
                        enrollments: 670,
                        tags: ['Pediatrics', 'Dosing', 'Safety'],
                        completed: false,
                        isNew: false
                    },
                    {
                        id: 'c2-2',
                        title: 'Renal Dosing Adjustments',
                        description: 'Critical dosing modifications for patients with kidney disease',
                        duration: '2 hours',
                        cmePoints: 2,
                        difficulty: 'Advanced',
                        rating: 4.8,
                        enrollments: 543,
                        tags: ['Nephrology', 'Dosing', 'Safety'],
                        completed: false,
                        isNew: true, // Local state we manage
                        addedDate: '2024-01-21'
                    }
                ]
            }
        ]
    }
];

// Simple UUID generator (for non-critical IDs)
const uuid = () => Math.random().toString(36).substring(2, 9);

// Helper Components
const Card = ({ children, className = "" }) => (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow ${className}`}>
        {children}
    </div>
);

const Badge = ({ children, className = "", variant = "default" }) => {
    const variantClasses = {
        default: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
        outline: "border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300",
        secondary: "bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
    };

    return (
        <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${variantClasses[variant]} ${className}`}>
            {children}
        </span>
    );
};

const Button = ({ children, onClick, variant = "default", size = "default", className = "", disabled = false, type = "button" }) => {
    const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variantClasses = {
        default: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed",
        outline: "border border-gray-300 dark:border-gray-600 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed",
        ghost: "bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed",
        destructive: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
    };

    const sizeClasses = {
        sm: "px-3 py-1.5 text-sm",
        default: "px-4 py-2 text-sm",
        lg: "px-6 py-3 text-base"
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        >
            {children}
        </button>
    );
};

const Input = ({ label, id, type = 'text', value, onChange, placeholder = "", className = "", min = "" }) => (
    <div className="space-y-1">
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
        </label>
        <input
            id={id}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            min={min}
            className={`w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 ${className}`}
        />
    </div>
);


const Progress = ({ value, className = "" }) => (
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${value}%` }}
        />
    </div>
);

const DropdownMenu = ({ onEdit, onDelete }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <button
                onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
            >
                <MoreVertical className="w-4 h-4" />
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 z-20">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onEdit();
                                setIsOpen(false);
                            }}
                            className="w-full flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                            <Edit2 className="w-4 h-4 mr-2" />
                            Edit Goal
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onDelete();
                                setIsOpen(false);
                            }}
                            className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Goal
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

// --- Goal Creation Modal Component ---
const GoalCreationModal = ({ isModalOpen, setIsModalOpen, handleAIGenerateGoal }) => {
    const [title, setTitle] = useState('');
    const [deadline, setDeadline] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    if (!isModalOpen) return null;

    const today = new Date().toISOString().split('T')[0];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !deadline) {
            // Note: Per instructions, we avoid using alert(), but for input validation in this simple demo, 
            // we'll log an error and prevent submission.
            console.error('Goal title and deadline are required.');
            return;
        }

        setIsGenerating(true);
        // This simulates the AI request process
        handleAIGenerateGoal(title, deadline)
            .finally(() => {
                setIsGenerating(false);
                setIsModalOpen(false);
                setTitle('');
                setDeadline('');
            });
    };

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-70 dark:bg-opacity-80 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-lg p-6 relative">
                <button
                    onClick={() => setIsModalOpen(false)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    disabled={isGenerating}
                >
                    <X className="w-6 h-6" />
                </button>

                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center gap-2">
                    <Target className="w-6 h-6 text-blue-600" />
                    Define New Learning Goal
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        id="goal-title"
                        label="Your Goal"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Master advanced cardiac imaging techniques"
                        disabled={isGenerating}
                    />
                    <Input
                        id="goal-deadline"
                        label="Target Completion Date"
                        type="date"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        min={today}
                        disabled={isGenerating}
                    />

                    <div className="pt-4 space-y-3">
                        <Button
                            type="submit"
                            className="w-full h-12 flex items-center justify-center gap-2"
                            disabled={isGenerating || !title || !deadline}
                        >
                            {isGenerating ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Generating Path...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-5 h-5" />
                                    Generate Path with AI
                                </>
                            )}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            className="w-full"
                            onClick={() => {
                                // Add logic for manual goal creation here if needed
                                console.log('Manual Goal Creation selected.');
                                setIsModalOpen(false);
                            }}
                            disabled={isGenerating}
                        >
                            Create Manually (No AI)
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};


// --- Main Component ---
export default function LearningPathPage() {
    // Initialize state directly from mock data. Removed userId, db, auth, loading, error.
    const [chapters, setChapters] = useState(initialLearningChapters);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    // Expansion states
    const [expandedChapters, setExpandedChapters] = useState({});
    const [expandedMilestones, setExpandedMilestones] = useState({});
    const [expandedCourses, setExpandedCourses] = useState({});

    // Simple function to update the local state
    const updateChaptersState = useCallback((newChapters) => {
        setChapters(newChapters);
        console.log("Local state updated successfully.");
    }, []);

    // --- Interaction Handlers (Now Local State) ---

    const toggleChapter = (chapterId) => {
        setExpandedChapters(prev => ({ ...prev, [chapterId]: !prev[chapterId] }));
    };

    const toggleMilestone = (milestoneId) => {
        setExpandedMilestones(prev => ({ ...prev, [milestoneId]: !prev[milestoneId] }));
    };

    const toggleCourses = (milestoneId) => {
        setExpandedCourses(prev => ({ ...prev, [milestoneId]: !prev[milestoneId] }));
    };

    const handleCreateGoal = () => {
        setIsModalOpen(true);
    };

    const handleEditGoal = (chapterId) => {
        console.log(`Edit Goal for chapter ${chapterId}`);
    };

    const handleDeleteGoal = (chapterId) => {
        // Since we cannot use confirm(), we'll log the action and proceed
        console.log(`Deleting goal for chapter ${chapterId}`);
        const newChapters = chapters.filter(c => c.id !== chapterId);
        updateChaptersState(newChapters);
    };

    const handleStartCourse = (courseId) => {
        console.log(`Starting course: ${courseId}`);
    };

    const handleDismissNewBadge = (chapterId, milestoneId, courseId) => {
        if (!chapters) return;

        const newChapters = chapters.map(chapter => {
            if (chapter.id === chapterId) {
                const updatedMilestones = chapter.milestones.map(milestone => {
                    if (milestone.id === milestoneId) {
                        const updatedCourses = milestone.courses.map(course => {
                            if (course.id === courseId) {
                                return { ...course, isNew: false };
                            }
                            return course;
                        });

                        // Recalculate newCoursesCount for the milestone
                        const newCoursesCount = updatedCourses.filter(c => c.isNew).length;

                        return {
                            ...milestone,
                            courses: updatedCourses,
                            newCoursesCount: newCoursesCount,
                            hasNewCourses: newCoursesCount > 0
                        };
                    }
                    return milestone;
                });

                // Recalculate newContentCount for the chapter
                const newContentCount = updatedMilestones.reduce((sum, m) => sum + m.newCoursesCount, 0);

                return {
                    ...chapter,
                    milestones: updatedMilestones,
                    newContentCount: newContentCount,
                    hasNewContent: newContentCount > 0
                };
            }
            return chapter;
        });

        // Save the updated structure back to local state
        updateChaptersState(newChapters);
    };


    // --- AI GENERATION LOGIC (Future Ready - MOCKED) ---
    const handleAIGenerateGoal = async (title, deadline) => {
        setIsGenerating(true);
        console.log(`Preparing AI request for goal: ${title} with deadline ${deadline}`);

        // --- 1. DEFINE THE AI API PAYLOAD STRUCTURE (Placeholder) ---
        // This schema is here as documentation for the future API call
        const systemPrompt = `You are an expert curriculum designer. Given a high-level learning goal, your task is to break it down into a single chapter with 3 to 5 measurable milestones. For each milestone, suggest 2 to 3 relevant, highly-rated courses/resources. Output MUST be a single JSON object matching the provided schema. The goal is: "${title}"`;

        const userQuery = `Generate a comprehensive learning path, including milestones and suggested courses, for the goal: ${title}.`;

        const generationSchema = {
            type: "OBJECT",
            // ... (Full schema definition omitted for brevity, but it would go here)
        };


        // --- 2. MOCK THE API CALL ---
        // Replace this entire block with the actual 'fetch' call to the Gemini API when ready.
        await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate network delay

        // MOCK GENERATED DATA: This structure simulates the output of the Gemini API call
        const totalCourses = Math.floor(Math.random() * 5) + 5; // 5-9 courses
        const mockNewChapter = {
            id: uuid(),
            goalId: uuid(),
            title: title,
            description: `AI-generated path to achieve mastery in: ${title}.`,
            deadline: deadline,
            overallProgress: 0,
            completed: false,
            hasNewContent: true,
            newContentCount: totalCourses,
            milestones: [
                {
                    id: uuid(),
                    title: `Phase 1: Foundations of ${title.split(' ')[0]}`,
                    description: 'Covering fundamental concepts and basic techniques.',
                    tags: ['Fundamentals', 'Phase 1'],
                    progress: 0, completed: false, aiRecommended: true, hasNewCourses: true, newCoursesCount: Math.floor(totalCourses / 2),
                    courses: [
                        { id: uuid(), title: 'Intro Course', description: 'Basic concepts.', duration: '2 hours', cmePoints: 2, difficulty: 'Beginner', rating: 4.5, enrollments: 1500, tags: ['Intro'], completed: false, isNew: true, addedDate: new Date().toISOString().split('T')[0] },
                        { id: uuid(), title: 'Core Principles', description: 'Essential mechanics.', duration: '3 hours', cmePoints: 3, difficulty: 'Intermediate', rating: 4.7, enrollments: 1200, tags: ['Core'], completed: false, isNew: true, addedDate: new Date().toISOString().split('T')[0] },
                    ]
                },
                {
                    id: uuid(),
                    title: 'Phase 2: Advanced Techniques',
                    description: 'Applying knowledge to complex scenarios and advanced tools.',
                    tags: ['Advanced', 'Application'],
                    progress: 0, completed: false, aiRecommended: true, hasNewCourses: true, newCoursesCount: totalCourses - Math.floor(totalCourses / 2),
                    courses: [
                        { id: uuid(), title: 'Deep Dive Workshop', description: 'Advanced techniques practice.', duration: '5 hours', cmePoints: 5, difficulty: 'Advanced', rating: 4.9, enrollments: 800, tags: ['Workshop'], completed: false, isNew: true, addedDate: new Date().toISOString().split('T')[0] },
                        { id: uuid(), title: 'Case Studies', description: 'Real-world problem solving.', duration: '4 hours', cmePoints: 4, difficulty: 'Advanced', rating: 4.6, enrollments: 950, tags: ['Cases'], completed: false, isNew: true, addedDate: new Date().toISOString().split('T')[0] },
                    ]
                }
            ]
        };

        // --- 3. PERSIST THE NEW GOAL TO LOCAL STATE ---
        const newChaptersList = [mockNewChapter, ...chapters];
        updateChaptersState(newChaptersList);
        console.log("New AI-generated chapter successfully saved to local state.");
        setIsGenerating(false);
    };

    // --- Helper Functions (Unchanged) ---
    const formatNewDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Added today';
        if (diffDays === 1) return 'Added yesterday';
        if (diffDays < 7) return `Added ${diffDays} days ago`;
        return `Added on ${date.toLocaleDateString()}`;
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
            case 'Intermediate': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
            case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
        }
    };

    const getTimeRemaining = (deadline) => {
        const deadlineDate = new Date(deadline);
        const today = new Date();
        const timeDiff = deadlineDate.getTime() - today.getTime();
        const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

        if (daysDiff < 0) return { text: 'Overdue', color: 'text-red-600' };
        if (daysDiff <= 7) return { text: `${daysDiff} days left`, color: 'text-orange-600' };
        if (daysDiff <= 30) return { text: `${daysDiff} days left`, color: 'text-yellow-600' };
        return { text: `${daysDiff} days left`, color: 'text-green-600' };
    };


    return (
        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900">
            <div className="w-full px-6 py-6">
                <div className="max-w-6xl mx-auto">
                    {/* Header with Create Button */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2 flex items-center gap-2">
                                Your Learning Path 🗺️
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400">
                                AI-guided journey to mastery through your monthly goals and personalized milestones
                            </p>
                        </div>
                        <Button onClick={handleCreateGoal} className="flex items-center gap-2" disabled={isGenerating}>
                            <Plus className="w-4 h-4" />
                            Create New Goal
                        </Button>
                    </div>

                    {/* Learning Chapters */}
                    <div className="space-y-8">
                        {chapters.map((chapter) => {
                            const timeInfo = getTimeRemaining(chapter.deadline);
                            const isChapterExpanded = expandedChapters[chapter.id] !== false; // Default expanded

                            return (
                                <Card key={chapter.id} className="overflow-hidden relative">
                                    {/* NEW CONTENT NOTIFICATION BADGE - Top Right Corner */}
                                    {chapter.hasNewContent && (
                                        <div className="absolute top-4 right-4 z-10">
                                            <div className="relative">
                                                <div className="flex items-center gap-2 bg-red-500 text-white px-3 py-1.5 rounded-full shadow-lg animate-pulse">
                                                    <Sparkles className="w-4 h-4" />
                                                    <span className="text-xs font-bold">{chapter.newContentCount} NEW</span>
                                                </div>
                                                <div className="absolute inset-0 bg-red-400 rounded-full animate-ping opacity-75"></div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Chapter Header - Collapsible */}
                                    <div
                                        className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 cursor-pointer hover:from-blue-100 hover:to-indigo-100 dark:hover:from-blue-900/30 dark:hover:to-indigo-900/30 transition-all"
                                        onClick={() => toggleChapter(chapter.id)}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-3 flex-1">
                                                {/* Expand/Collapse Icon */}
                                                <button
                                                    className="mt-1 p-1 hover:bg-blue-200 dark:hover:bg-blue-800 rounded transition-colors"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        toggleChapter(chapter.id);
                                                    }}
                                                >
                                                    {isChapterExpanded ? (
                                                        <ChevronDown className="w-5 h-5 text-blue-600" />
                                                    ) : (
                                                        <ChevronRight className="w-5 h-5 text-blue-600" />
                                                    )}
                                                </button>

                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <Target className="w-6 h-6 text-blue-600" />
                                                        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                                            {chapter.title}
                                                        </h2>
                                                    </div>
                                                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                                                        {chapter.description}
                                                    </p>

                                                    <div className="flex items-center gap-6 text-sm">
                                                        <div className="flex items-center gap-2">
                                                            <Calendar className="w-4 h-4" />
                                                            <span className={timeInfo.color}>
                                                                {timeInfo.text}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <TrendingUp className="w-4 h-4 text-green-600" />
                                                            <span>{chapter.milestones.length} milestones</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-start gap-4">
                                                <div className="text-right">
                                                    <div className="text-3xl font-bold text-blue-600 mb-1">
                                                        {chapter.overallProgress}%
                                                    </div>
                                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                                        Overall Progress
                                                    </div>
                                                </div>

                                                <div onClick={(e) => e.stopPropagation()}>
                                                    <DropdownMenu
                                                        onEdit={() => handleEditGoal(chapter.id)}
                                                        onDelete={() => handleDeleteGoal(chapter.id)}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-4">
                                            <Progress value={chapter.overallProgress} className="h-3" />
                                        </div>
                                    </div>

                                    {/* Chapter Content - Collapsible */}
                                    {isChapterExpanded && (
                                        <div className="p-6">
                                            {/* Milestones */}
                                            <div className="space-y-6">
                                                {chapter.milestones.map((milestone, milestoneIndex) => {
                                                    const isMilestoneExpanded = expandedMilestones[milestone.id] !== false; // Default expanded
                                                    const areCoursesExpanded = expandedCourses[milestone.id] !== false; // Default expanded

                                                    return (
                                                        <div key={milestone.id} className="relative">
                                                            {/* Milestone Header - Collapsible */}
                                                            <div
                                                                className="flex items-center gap-3 mb-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors relative"
                                                                onClick={() => toggleMilestone(milestone.id)}
                                                            >
                                                                {/* NEW COURSES BADGE - On milestone */}
                                                                {milestone.hasNewCourses && (
                                                                    <div className="absolute -top-2 -right-2 z-10">
                                                                        <div className="relative">
                                                                            <div className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shadow-lg">
                                                                                {milestone.newCoursesCount}
                                                                            </div>
                                                                            <div className="absolute inset-0 bg-red-400 rounded-full animate-ping"></div>
                                                                        </div>
                                                                    </div>
                                                                )}

                                                                {/* Expand/Collapse Icon */}
                                                                <button
                                                                    className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        toggleMilestone(milestone.id);
                                                                    }}
                                                                >
                                                                    {isMilestoneExpanded ? (
                                                                        <ChevronDown className="w-4 h-4 text-gray-600" />
                                                                    ) : (
                                                                        <ChevronRight className="w-4 h-4 text-gray-600" />
                                                                    )}
                                                                </button>

                                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${milestone.completed
                                                                    ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400'
                                                                    : 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400'
                                                                    }`}>
                                                                    {milestone.completed ? (
                                                                        <CheckCircle className="w-5 h-5" />
                                                                    ) : (
                                                                        <span className="font-bold">{milestoneIndex + 1}</span>
                                                                    )}
                                                                </div>

                                                                <div className="flex-1">
                                                                    <div className="flex items-center gap-2 mb-1">
                                                                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                                                                            {milestone.title}
                                                                        </h3>
                                                                        {milestone.aiRecommended && (
                                                                            <Badge variant="outline" className="text-xs bg-purple-50 text-purple-600 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400">
                                                                                AI Recommended
                                                                            </Badge>
                                                                        )}
                                                                    </div>

                                                                    {isMilestoneExpanded && (
                                                                        <>
                                                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                                                                {milestone.description}
                                                                            </p>

                                                                            <div className="flex items-center gap-4">
                                                                                <div className="flex items-center gap-2">
                                                                                    <Progress value={milestone.progress} className="w-32 h-2" />
                                                                                    <span className="text-sm font-medium">{milestone.progress}%</span>
                                                                                </div>

                                                                                <div className="flex flex-wrap gap-1">
                                                                                    {milestone.tags.map((tag, tagIndex) => (
                                                                                        <Badge key={tagIndex} variant="secondary" className="text-xs">
                                                                                            {tag}
                                                                                        </Badge>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Courses Section - Collapsible */}
                                                            {isMilestoneExpanded && (
                                                                <div className="ml-11">
                                                                    {/* Courses Toggle Button */}
                                                                    <button
                                                                        onClick={() => toggleCourses(milestone.id)}
                                                                        className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 mb-3 px-3 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors relative"
                                                                    >
                                                                        {areCoursesExpanded ? (
                                                                            <ChevronDown className="w-4 h-4" />
                                                                        ) : (
                                                                            <ChevronRight className="w-4 h-4" />
                                                                        )}
                                                                        <BookOpen className="w-4 h-4" />
                                                                        <span>{milestone.courses.length} Recommended Course{milestone.courses.length !== 1 ? 's' : ''}</span>

                                                                        {/* NEW indicator on courses button */}
                                                                        {milestone.courses.some(c => c.isNew) && (
                                                                            <Badge className="bg-red-500 text-white ml-2 px-2 py-0.5">
                                                                                <Sparkles className="w-3 h-3 mr-1" />
                                                                                {milestone.courses.filter(c => c.isNew).length} New
                                                                            </Badge>
                                                                        )}
                                                                    </button>

                                                                    {/* Course Cards */}
                                                                    {areCoursesExpanded && (
                                                                        <div className="space-y-3">
                                                                            {milestone.courses.map((course) => (
                                                                                <Card key={course.id} className={`p-4 transition-all hover:shadow-md relative ${course.completed ? 'bg-green-50 border-green-200 dark:bg-green-900/10 dark:border-green-800' : ''
                                                                                    } ${course.isNew ? 'border-2 border-red-300 dark:border-red-700 bg-red-50/30 dark:bg-red-900/10' : ''}`}>

                                                                                    {/* NEW COURSE BADGE - Positioned top-right */}
                                                                                    {course.isNew && (
                                                                                        <div className="absolute top-0 right-0 m-3 z-10">
                                                                                            <div className="flex items-center gap-2">
                                                                                                <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white animate-pulse shadow-lg">
                                                                                                    <Sparkles className="w-3 h-3 mr-1" />
                                                                                                    NEW
                                                                                                </Badge>
                                                                                                <button
                                                                                                    onClick={(e) => {
                                                                                                        e.stopPropagation();
                                                                                                        handleDismissNewBadge(chapter.id, milestone.id, course.id);
                                                                                                    }}
                                                                                                    className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-full bg-white dark:bg-gray-800 shadow"
                                                                                                    title="Mark as seen"
                                                                                                >
                                                                                                    <X className="w-3 h-3" />
                                                                                                </button>
                                                                                            </div>
                                                                                            {course.addedDate && (
                                                                                                <div className="text-xs text-red-600 dark:text-red-400 mt-1 text-right font-medium">
                                                                                                    {formatNewDate(course.addedDate)}
                                                                                                </div>
                                                                                            )}
                                                                                        </div>
                                                                                    )}

                                                                                    {/* Course Content */}
                                                                                    <div className="relative">
                                                                                        <div className="pr-32">
                                                                                            <div className="flex items-center gap-2 mb-2">
                                                                                                <h4 className={`font-medium ${course.completed
                                                                                                    ? 'text-green-800 dark:text-green-200 line-through'
                                                                                                    : 'text-gray-800 dark:text-gray-200'
                                                                                                    }`}>
                                                                                                    {course.title}
                                                                                                </h4>
                                                                                                {course.completed && (
                                                                                                    <CheckCircle className="w-4 h-4 text-green-600" />
                                                                                                )}
                                                                                            </div>

                                                                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                                                                                {course.description}
                                                                                            </p>

                                                                                            <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
                                                                                                <div className="flex items-center gap-1">
                                                                                                    <Clock className="w-3 h-3" />
                                                                                                    {course.duration}
                                                                                                </div>
                                                                                                <div className="flex items-center gap-1">
                                                                                                    <Award className="w-3 h-3" />
                                                                                                    {course.cmePoints} CME
                                                                                                </div>
                                                                                                <div className="flex items-center gap-1">
                                                                                                    <Star className="w-3 h-3" />
                                                                                                    {course.rating}
                                                                                                </div>
                                                                                                <div className="flex items-center gap-1">
                                                                                                    <Users className="w-3 h-3" />
                                                                                                    {course.enrollments.toLocaleString()}
                                                                                                </div>
                                                                                            </div>

                                                                                            <div className="flex items-center gap-2">
                                                                                                <Badge className={getDifficultyColor(course.difficulty)}>
                                                                                                    {course.difficulty}
                                                                                                </Badge>

                                                                                                <div className="flex flex-wrap gap-1">
                                                                                                    {course.tags.slice(0, 3).map((tag, tagIndex) => (
                                                                                                        <Badge key={tagIndex} variant="outline" className="text-xs">
                                                                                                            {tag}
                                                                                                        </Badge>
                                                                                                    ))}
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>

                                                                                        {/* Button placement adjusted for better layout */}
                                                                                        {!course.completed && (
                                                                                            <div className="flex justify-end mt-4">
                                                                                                <Button
                                                                                                    onClick={(e) => {
                                                                                                        e.stopPropagation();
                                                                                                        handleStartCourse(course.id);
                                                                                                    }}
                                                                                                    className="flex items-center gap-2"
                                                                                                >
                                                                                                    <Play className="w-4 h-4" />
                                                                                                    Start Course
                                                                                                </Button>
                                                                                            </div>
                                                                                        )}
                                                                                    </div>
                                                                                </Card>
                                                                            ))}
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            )}

                                                            {/* Connector line to next milestone */}
                                                            {milestoneIndex < chapter.milestones.length - 1 && (
                                                                <div className="absolute left-4 top-16 w-px h-6 bg-gray-200 dark:bg-gray-700"></div>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}
                                </Card>
                            );
                        })}
                    </div>

                    {/* Empty State */}
                    {chapters.length === 0 && (
                        <div className="text-center py-12">
                            <BookOpen className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                                No Learning Path Yet
                            </h3>
                            <p className="text-gray-500 dark:text-gray-500 mb-4">
                                Set your monthly goals to generate your personalized learning path!
                            </p>
                            <Button onClick={handleCreateGoal}>
                                <Target className="w-4 h-4 mr-2" />
                                Set Your Goals
                            </Button>
                        </div>
                    )}
                </div>
            </div>

            {/* Goal Creation Modal */}
            <GoalCreationModal
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
                handleAIGenerateGoal={handleAIGenerateGoal}
            />
        </div>
    );
}
