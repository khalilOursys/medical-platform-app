import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
    ChevronLeft,
    ChevronRight,
    CheckCircle2,
    BookOpen,
    X,
    Award,
    Circle
} from 'lucide-react';
import { courseService } from '@/services/courseService';
import { Course, Lesson, Module, LessonPage } from '@/types/course';

const LessonPlayerPage = () => {
    const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
    const navigate = useNavigate();
    const [course, setCourse] = useState<Course | null>(null);
    const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
    const [currentModule, setCurrentModule] = useState<Module | null>(null);
    const [lessonPages, setLessonPages] = useState<LessonPage[]>([]);
    const [currentPageIndex, setCurrentPageIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCourseAndLesson();
    }, [courseId, lessonId]);

    useEffect(() => {
        if (currentLesson) {
            const pages = getLessonPages(currentLesson);
            setLessonPages(pages);
            setCurrentPageIndex(0);
        }
    }, [currentLesson]);

    const getLessonPages = (lesson: Lesson): LessonPage[] => {
        // If lesson has pages in the data, use them
        if (lesson.pages && lesson.pages.length > 0) {
            return lesson.pages;
        }

        // Otherwise, generate default pages
        return [
            {
                id: `${lesson.id}-page-1`,
                title: 'Introduction',
                content: `Welcome to "${lesson.title}"! In this section, we will cover the fundamental concepts and lay the groundwork for more advanced topics.`,
            },
            {
                id: `${lesson.id}-page-2`,
                title: 'Key Concepts',
                content: "Now let's dive into the core concepts. Understanding these principles is crucial for mastering this topic. Take your time to absorb this information.",
            },
            {
                id: `${lesson.id}-page-3`,
                title: 'Practical Application',
                content: "Here's how you can apply what you've learned in real-world scenarios. Follow along with the examples and try to implement them yourself.",
            },
            {
                id: `${lesson.id}-page-4`,
                title: 'Summary & Review',
                content: "Let's review what we've covered in this lesson. Make sure you understand all the key points before moving to the next lesson.",
            }
        ];
    };

    const loadCourseAndLesson = async () => {
        if (!courseId || !lessonId) return;

        try {
            setLoading(true);
            const courseData = await courseService.getCourseDetails(courseId);
            setCourse(courseData);

            let foundLesson: Lesson | null = null;
            let foundModule: Module | null = null;

            for (const module of courseData.modules) {
                const lesson = module.lessons.find(l => l.id === lessonId);
                if (lesson) {
                    foundLesson = lesson;
                    foundModule = module;
                    break;
                }
            }

            setCurrentLesson(foundLesson);
            setCurrentModule(foundModule);
        } catch (error) {
            console.error('Error loading lesson:', error);
        } finally {
            setLoading(false);
        }
    };

    const findAdjacentLesson = (direction: 'prev' | 'next'): { lesson: Lesson; module: Module } | null => {
        if (!course || !currentLesson || !currentModule) return null;

        const allLessons: Array<{ lesson: Lesson; module: Module }> = [];

        course.modules.forEach(module => {
            module.lessons.forEach(lesson => {
                allLessons.push({ lesson, module });
            });
        });

        const currentIndex = allLessons.findIndex(item => item.lesson.id === currentLesson.id);

        if (direction === 'prev' && currentIndex > 0) {
            return allLessons[currentIndex - 1];
        } else if (direction === 'next' && currentIndex < allLessons.length - 1) {
            return allLessons[currentIndex + 1];
        }

        return null;
    };

    const findNextModule = (): Module | null => {
        if (!course || !currentModule) return null;

        const currentModuleIndex = course.modules.findIndex(m => m.id === currentModule.id);
        if (currentModuleIndex < course.modules.length - 1) {
            return course.modules[currentModuleIndex + 1];
        }
        return null;
    };

    const handleNextPage = () => {
        if (currentPageIndex < lessonPages.length - 1) {
            setCurrentPageIndex(currentPageIndex + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handlePreviousPage = () => {
        if (currentPageIndex > 0) {
            setCurrentPageIndex(currentPageIndex - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleNextLesson = () => {
        const nextLesson = findAdjacentLesson('next');
        if (nextLesson) {
            navigate(`/courses/${courseId}/lesson/${nextLesson.lesson.id}`);
        }
    };

    const handleNextChapter = () => {
        const nextModule = findNextModule();
        if (nextModule && nextModule.lessons.length > 0) {
            navigate(`/courses/${courseId}/lesson/${nextModule.lessons[0].id}`);
        } else {
            handleCourseComplete();
        }
    };

    const handleMarkLessonComplete = () => {
        if (!courseId || !lessonId) return;

        const savedProgress = localStorage.getItem(`course-progress-${courseId}`);
        const progress = savedProgress ? JSON.parse(savedProgress) : {};

        progress[lessonId] = {
            completed: true,
            lastAccessed: new Date()
        };

        localStorage.setItem(`course-progress-${courseId}`, JSON.stringify(progress));
    };

    const handleCourseComplete = () => {
        alert('🎉 Congratulations! You have completed this course!');
        navigate(`/courses/${courseId}`);
    };

    const handleBackToCourse = () => {
        navigate(`/courses/${courseId}`);
    };

    const isLastPage = currentPageIndex === lessonPages.length - 1;
    const nextLesson = findAdjacentLesson('next');
    const isLastLessonInModule = nextLesson && nextLesson.module.id !== currentModule?.id;
    const isLastLessonInCourse = !nextLesson;
    const pageProgress = lessonPages.length > 0 ? ((currentPageIndex + 1) / lessonPages.length) * 100 : 0;

    // LOADING STATE
    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
                <div className="text-lg text-gray-600 dark:text-gray-400">Loading lesson...</div>
            </div>
        );
    }

    // COURSE/LESSON NOT FOUND STATE
    if (!course || !currentLesson || !currentModule) {
        return (
            <div className="flex-1 flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
                <div className="text-center">
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">Lesson not found</p>
                    <Button onClick={handleBackToCourse}>Back to Course</Button>
                </div>
            </div>
        );
    }

    const currentPage = lessonPages[currentPageIndex];

    // ⚠️ CRITICAL FIX - ADD THIS SAFETY CHECK ⚠️
    // This prevents the error when lessonPages array is empty or currentPage is undefined
    if (!currentPage) {
        return (
            <div className="flex-1 flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
                <div className="text-lg text-gray-600 dark:text-gray-400">Loading page...</div>
            </div>
        );
    }

    return (
        <div className="flex-1 bg-gray-50 dark:bg-gray-900 min-h-screen">
            {/* Header */}
            <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleBackToCourse}
                                className="gap-2 flex-shrink-0"
                            >
                                <X className="w-4 h-4" />
                                <span className="hidden sm:inline">Exit</span>
                            </Button>
                            <div className="border-l border-gray-300 dark:border-gray-600 h-6 hidden sm:block" />
                            <div className="min-w-0 flex-1">
                                <h1 className="text-sm sm:text-lg font-semibold text-gray-900 dark:text-white truncate">
                                    {currentLesson.title}
                                </h1>
                                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">
                                    {currentModule.title} • Page {currentPageIndex + 1} of {lessonPages.length}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                            <div className="hidden md:block w-32 lg:w-40">
                                <Progress value={pageProgress} className="h-2" />
                            </div>
                            <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">
                                {Math.round(pageProgress)}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
                <Card className="mb-6">
                    <CardContent className="p-6 sm:p-8">
                        {/* Page Title */}
                        <div className="flex items-center gap-3 mb-6">
                            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                                {currentPage.title}
                            </h2>
                        </div>

                        {/* Video if available */}
                        {currentPage.videoUrl && (
                            <div className="mb-6 rounded-lg overflow-hidden bg-gray-900">
                                <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
                                    <iframe
                                        className="absolute inset-0 w-full h-full"
                                        src={currentPage.videoUrl}
                                        style={{ border: 0 }}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>
                            </div>
                        )}

                        {/* Image if available */}
                        {currentPage.imageUrl && (
                            <div className="mb-6">
                                <img
                                    src={currentPage.imageUrl}
                                    alt={currentPage.title}
                                    className="w-full rounded-lg"
                                />
                            </div>
                        )}

                        {/* Page Content */}
                        <div className="prose dark:prose-invert max-w-none">
                            <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                                {currentPage.content}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Navigation */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    <Button
                        variant="outline"
                        onClick={handlePreviousPage}
                        disabled={currentPageIndex === 0}
                        className="gap-2 w-full sm:w-auto"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Previous Page
                    </Button>

                    {!isLastPage ? (
                        <Button
                            onClick={handleNextPage}
                            className="gap-2 w-full sm:w-auto"
                        >
                            Next Page
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    ) : (
                        <div className="flex gap-2">
                            {isLastLessonInCourse ? (
                                <Button
                                    onClick={() => {
                                        handleMarkLessonComplete();
                                        handleCourseComplete();
                                    }}
                                    className="gap-2 bg-green-600 hover:bg-green-700 w-full sm:w-auto"
                                >
                                    <Award className="w-4 h-4" />
                                    Complete Course
                                </Button>
                            ) : isLastLessonInModule ? (
                                <Button
                                    onClick={() => {
                                        handleMarkLessonComplete();
                                        handleNextChapter();
                                    }}
                                    className="gap-2 bg-purple-600 hover:bg-purple-700 w-full sm:w-auto"
                                >
                                    <CheckCircle2 className="w-4 h-4" />
                                    Next Chapter
                                </Button>
                            ) : (
                                <Button
                                    onClick={() => {
                                        handleMarkLessonComplete();
                                        handleNextLesson();
                                    }}
                                    className="gap-2 w-full sm:w-auto"
                                >
                                    <CheckCircle2 className="w-4 h-4" />
                                    Next Lesson
                                </Button>
                            )}
                        </div>
                    )}
                </div>

                {/* Page Indicators */}
                <div className="flex justify-center gap-2 mt-8">
                    {lessonPages.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                setCurrentPageIndex(index);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className={`h-2 rounded-full transition-all ${index === currentPageIndex
                                    ? 'bg-blue-600 w-8'
                                    : index < currentPageIndex
                                        ? 'bg-blue-400 w-2'
                                        : 'bg-gray-300 dark:bg-gray-600 w-2'
                                }`}
                            aria-label={`Go to page ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Module Overview - Show all lessons */}
                <Card className="mt-8">
                    <CardContent className="p-6">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <BookOpen className="w-5 h-5" />
                            {currentModule.title}
                        </h3>

                        <div className="space-y-2">
                            {currentModule.lessons.map((lesson) => {
                                const isActive = lesson.id === currentLesson.id;
                                const savedProgress = localStorage.getItem(`course-progress-${courseId}`);
                                const progress = savedProgress ? JSON.parse(savedProgress) : {};
                                const isCompleted = progress[lesson.id]?.completed;

                                return (
                                    <button
                                        key={lesson.id}
                                        onClick={() => navigate(`/courses/${courseId}/lesson/${lesson.id}`)}
                                        className={`w-full flex items-center gap-3 p-3 rounded-lg text-left text-sm transition-colors ${isActive
                                                ? 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-600'
                                                : 'hover:bg-gray-100 dark:hover:bg-gray-700 border-2 border-transparent'
                                            }`}
                                    >
                                        {isCompleted ? (
                                            <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                                        ) : isActive ? (
                                            <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                                                <div className="w-2 h-2 rounded-full bg-white" />
                                            </div>
                                        ) : (
                                            <Circle className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                                        )}
                                        <span className={`flex-1 truncate ${isActive ? 'font-semibold text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'
                                            }`}>
                                            {lesson.title}
                                        </span>
                                        <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">
                                            {lesson.duration}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default LessonPlayerPage;