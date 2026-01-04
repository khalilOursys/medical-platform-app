import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Star,
    Award,
    Clock,
    BookOpen,
    PlayCircle,
    ChevronDown,
    ChevronUp,
    CheckCircle2
} from 'lucide-react';
import { Course } from '@/types/course';
import { useState } from 'react';

interface CourseContentProps {
    course: Course;
}

export function CourseContent({ course }: CourseContentProps) {
    const [expandedModules, setExpandedModules] = useState<string[]>([]);

    const toggleModule = (moduleId: string) => {
        setExpandedModules(prev =>
            prev.includes(moduleId)
                ? prev.filter(id => id !== moduleId)
                : [...prev, moduleId]
        );
    };

    return (
        <div className="space-y-6">
            {/* Course Header */}
            <Card>
                <CardContent className="p-6">
                    <div className="space-y-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                {course.title}
                            </h1>
                            <p className="text-gray-600 dark:text-gray-300 text-lg">
                                {course.description}
                            </p>
                        </div>

                        {/* Stats Row */}
                        <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                            <div className="flex items-center gap-2">
                                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                                <span className="font-semibold text-gray-900 dark:text-white">
                                    {course.overallRating}
                                </span>
                                <span className="text-gray-600 dark:text-gray-400">
                                    ({course.totalReviews.toLocaleString()} reviews)
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                <span className="text-gray-900 dark:text-white">
                                    {course.totalLessons} lessons
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <Clock className="w-5 h-5 text-green-600 dark:text-green-400" />
                                <span className="text-gray-900 dark:text-white">
                                    {course.totalDuration}
                                </span>
                            </div>

                            {course.certificateAvailable && (
                                <div className="flex items-center gap-2">
                                    <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                                    <span className="text-gray-900 dark:text-white">
                                        Certificate
                                    </span>
                                </div>
                            )}

                            <Badge variant="secondary" className="text-sm">
                                {course.xpPoints} XP
                            </Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* What You'll Learn */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-xl">What You'll Learn</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-2 gap-3">
                        {course.whatYoullLearn.map((item, index) => (
                            <div key={index} className="flex gap-3">
                                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700 dark:text-gray-300">{item}</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Course Modules */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-xl">Course Content</CardTitle>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        {course.modules.length} modules • {course.totalLessons} lessons • {course.totalDuration} total length
                    </p>
                </CardHeader>
                <CardContent className="space-y-2">
                    {course.modules.map((module, index) => (
                        <div
                            key={module.id}
                            className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
                        >
                            {/* Module Header */}
                            <button
                                onClick={() => toggleModule(module.id)}
                                className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                        {index + 1}
                                    </div>
                                    <div className="text-left">
                                        <h3 className="font-semibold text-gray-900 dark:text-white">
                                            {module.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {module.lessons.length} lessons • {module.duration}
                                        </p>
                                    </div>
                                </div>
                                {expandedModules.includes(module.id) ? (
                                    <ChevronUp className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                )}
                            </button>

                            {/* Module Lessons */}
                            {expandedModules.includes(module.id) && (
                                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {module.lessons.map((lesson) => (
                                        <div
                                            key={lesson.id}
                                            className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <PlayCircle className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                                                <span className="text-gray-700 dark:text-gray-300">
                                                    {lesson.title}
                                                </span>
                                            </div>
                                            <span className="text-sm text-gray-600 dark:text-gray-400">
                                                {lesson.duration}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* CTA Button */}
            <div className="flex justify-center">
                <Button size="lg" className="w-full md:w-auto">
                    Enroll Now
                </Button>
            </div>
        </div>
    );
}