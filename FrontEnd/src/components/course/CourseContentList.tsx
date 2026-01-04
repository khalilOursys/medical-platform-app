import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
    ChevronDown,
    ChevronRight,
    PlayCircle,
    CheckCircle2,
    Circle,
    Play
} from 'lucide-react';
import { Module, Lesson } from '@/types/course';

interface CourseContentListProps {
    modules: Module[];
    courseId: string;
    onLessonClick?: (lessonId: string, moduleId: string) => void;
}

interface LessonProgress {
    [lessonId: string]: {
        completed: boolean;
        lastAccessed?: Date;
    };
}

export function CourseContentList({ modules, courseId, onLessonClick }: CourseContentListProps) {
    const [openModules, setOpenModules] = useState<string[]>([]);
    const [lessonProgress, setLessonProgress] = useState<LessonProgress>({});
    const [currentLesson, setCurrentLesson] = useState<string | null>(null);

    // Load progress from localStorage on mount
    useEffect(() => {
        const savedProgress = localStorage.getItem(`course-progress-${courseId}`);
        const savedCurrentLesson = localStorage.getItem(`course-current-${courseId}`);

        if (savedProgress) {
            setLessonProgress(JSON.parse(savedProgress));
        }
        if (savedCurrentLesson) {
            setCurrentLesson(savedCurrentLesson);
            // Auto-expand the module containing the current lesson
            const moduleId = findModuleByLesson(savedCurrentLesson);
            if (moduleId && !openModules.includes(moduleId)) {
                setOpenModules(prev => [...prev, moduleId]);
            }
        }
    }, [courseId]);

    // Save progress to localStorage whenever it changes
    useEffect(() => {
        if (Object.keys(lessonProgress).length > 0) {
            localStorage.setItem(`course-progress-${courseId}`, JSON.stringify(lessonProgress));
        }
    }, [lessonProgress, courseId]);

    const findModuleByLesson = (lessonId: string): string | null => {
        for (const module of modules) {
            if (module.lessons.some(lesson => lesson.id === lessonId)) {
                return module.id;
            }
        }
        return null;
    };

    const toggleModule = (moduleId: string) => {
        setOpenModules(prev =>
            prev.includes(moduleId)
                ? prev.filter(id => id !== moduleId)
                : [...prev, moduleId]
        );
    };

    const handleLessonClick = (lesson: Lesson, moduleId: string) => {
        setCurrentLesson(lesson.id);
        localStorage.setItem(`course-current-${courseId}`, lesson.id);

        // Update last accessed time
        setLessonProgress(prev => ({
            ...prev,
            [lesson.id]: {
                ...prev[lesson.id],
                lastAccessed: new Date()
            }
        }));

        // Call parent callback if provided
        if (onLessonClick) {
            onLessonClick(lesson.id, moduleId);
        }
    };

    const markLessonComplete = (lessonId: string) => {
        setLessonProgress(prev => ({
            ...prev,
            [lessonId]: {
                ...prev[lessonId],
                completed: true
            }
        }));
    };

    const getNextLesson = (): { lesson: Lesson; moduleId: string } | null => {
        for (const module of modules) {
            for (const lesson of module.lessons) {
                if (!lessonProgress[lesson.id]?.completed) {
                    return { lesson, moduleId: module.id };
                }
            }
        }
        return null;
    };

    const handleContinueCourse = () => {
        const nextLesson = getNextLesson();
        if (nextLesson) {
            handleLessonClick(nextLesson.lesson, nextLesson.moduleId);
            // Auto-expand the module
            if (!openModules.includes(nextLesson.moduleId)) {
                setOpenModules(prev => [...prev, nextLesson.moduleId]);
            }
        }
    };

    const calculateProgress = (): number => {
        const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
        const completedLessons = Object.values(lessonProgress).filter(p => p.completed).length;
        return totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
    };

    const progress = calculateProgress();
    const nextLesson = getNextLesson();

    return (
        <div className="space-y-4">
            {/* Progress Bar */}
            {progress > 0 && (
                <Card>
                    <CardContent className="p-4">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Course Progress
                                </span>
                                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                                    {progress}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div
                                    className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Continue Learning Button */}
            {nextLesson && (
                <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-800">
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Continue Learning
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {nextLesson.lesson.title}
                                </p>
                            </div>
                            <Button onClick={handleContinueCourse} size="sm" className="gap-2">
                                <Play className="w-4 h-4" />
                                Continue
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Course Modules */}
            {modules.map((module, index) => {
                const isOpen = openModules.includes(module.id);
                const moduleProgress = module.lessons.filter(
                    lesson => lessonProgress[lesson.id]?.completed
                ).length;
                const moduleTotal = module.lessons.length;

                return (
                    <Card key={module.id}>
                        <Collapsible open={isOpen} onOpenChange={() => toggleModule(module.id)}>
                            <CollapsibleTrigger asChild>
                                <div className="p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            {isOpen ? (
                                                <ChevronDown className="w-5 h-5 text-gray-500" />
                                            ) : (
                                                <ChevronRight className="w-5 h-5 text-gray-500" />
                                            )}
                                            <div className="w-8 h-8 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                                                {index + 1}
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                                    {module.title}
                                                </h3>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    {module.lessons.length} lessons • {module.duration}
                                                    {moduleProgress > 0 && (
                                                        <span className="ml-2 text-green-600 dark:text-green-400 font-medium">
                                                            • {moduleProgress}/{moduleTotal} completed
                                                        </span>
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CollapsibleTrigger>

                            <CollapsibleContent>
                                <CardContent className="pt-0 pb-4">
                                    <div className="space-y-1 ml-8">
                                        {module.lessons.map((lesson) => {
                                            const isCompleted = lessonProgress[lesson.id]?.completed;
                                            const isCurrent = currentLesson === lesson.id;

                                            return (
                                                <div
                                                    key={lesson.id}
                                                    onClick={() => handleLessonClick(lesson, module.id)}
                                                    className={`flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer ${isCurrent ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-600 pl-2' : ''
                                                        }`}
                                                >
                                                    {isCompleted ? (
                                                        <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                                                    ) : isCurrent ? (
                                                        <PlayCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 fill-blue-600 dark:fill-blue-400 flex-shrink-0" />
                                                    ) : (
                                                        <Circle className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                                                    )}
                                                    <div className="flex-1 min-w-0">
                                                        <p className={`text-sm font-medium truncate ${isCurrent ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'
                                                            }`}>
                                                            {lesson.title}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center gap-2 flex-shrink-0">
                                                        <span className="text-xs text-gray-500 dark:text-gray-400">
                                                            {lesson.duration}
                                                        </span>
                                                        {!isCompleted && isCurrent && (
                                                            <Button
                                                                size="sm"
                                                                variant="ghost"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    markLessonComplete(lesson.id);
                                                                }}
                                                                className="text-xs h-7 px-2"
                                                            >
                                                                Complete
                                                            </Button>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </CardContent>
                            </CollapsibleContent>
                        </Collapsible>
                    </Card>
                );
            })}
        </div>
    );
}