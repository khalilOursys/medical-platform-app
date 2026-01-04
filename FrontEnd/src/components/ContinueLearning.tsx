import { Play, Clock, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";

const continueCourses = [
    {
        id: "advanced-cardiology",
        title: "Advanced Cardiology: Heart Disease Management",
        instructor: "Dr. Sarah Johnson",
        progress: 18,
        total: 40,
        timeLeft: "2 hours left",
        thumbnail:
            "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop",
        color: "from-blue-500 to-blue-600",
    },
    {
        id: "emergency-medicine",
        title: "Emergency Medicine: Critical Care Protocols",
        instructor: "Dr. Michael Chen",
        progress: 12,
        total: 25,
        timeLeft: "1.5 hours left",
        thumbnail:
            "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=300&h=200&fit=crop",
        color: "from-blue-600 to-blue-700",
    },
    {
        id: "pediatric-medicine",
        title: "Pediatric Medicine: Child Healthcare Essentials",
        instructor: "Dr. Emma Davis",
        progress: 8,
        total: 35,
        timeLeft: "4 hours left",
        thumbnail:
            "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=200&fit=crop",
        color: "from-blue-500 to-cyan-500",
    },
    {
        id: "neurosurgery-basics",
        title: "Neurosurgery: Fundamentals and Techniques",
        instructor: "Dr. Robert Martinez",
        progress: 22,
        total: 45,
        timeLeft: "3 hours left",
        thumbnail:
            "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=300&h=200&fit=crop",
        color: "from-purple-500 to-purple-600",
    },
    {
        id: "orthopedic-surgery",
        title: "Orthopedic Surgery: Joint Replacement",
        instructor: "Dr. Lisa Anderson",
        progress: 15,
        total: 30,
        timeLeft: "2.5 hours left",
        thumbnail:
            "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=200&fit=crop",
        color: "from-green-500 to-green-600",
    },
    {
        id: "oncology-treatment",
        title: "Oncology: Modern Cancer Treatment Approaches",
        instructor: "Dr. James Wilson",
        progress: 10,
        total: 38,
        timeLeft: "5 hours left",
        thumbnail:
            "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=300&h=200&fit=crop",
        color: "from-red-500 to-red-600",
    },
];

export function ContinueLearning() {
    const navigate = useNavigate();
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const handleResumeCourse = (courseId: string) => {
        navigate(`/courses/${courseId}`);
    };

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = 400;
            const newScrollLeft = direction === 'left'
                ? scrollContainerRef.current.scrollLeft - scrollAmount
                : scrollContainerRef.current.scrollLeft + scrollAmount;

            scrollContainerRef.current.scrollTo({
                left: newScrollLeft,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                    Continue Learning
                </h2>
                <div className="flex gap-2">
                    <button
                        onClick={() => scroll('left')}
                        className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-200 border border-gray-200 dark:border-gray-700"
                        aria-label="Scroll left"
                    >
                        <ChevronLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-200 border border-gray-200 dark:border-gray-700"
                        aria-label="Scroll right"
                    >
                        <ChevronRight className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    </button>
                </div>
            </div>
            <div
                ref={scrollContainerRef}
                className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
                style={{
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                }}
            >
                {continueCourses.map((course) => (
                    <Card
                        key={course.id}
                        className="flex-shrink-0 w-[320px] p-6 hover:shadow-lg transition-all duration-300 border-0 bg-white dark:bg-gray-800 cursor-pointer"
                    >
                        <div className="relative mb-4">
                            <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-full h-32 object-cover rounded-lg"
                            />
                            <div
                                className={`absolute inset-0 bg-gradient-to-r ${course.color} opacity-20 rounded-lg`}
                            ></div>
                            <button className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-200">
                                <Play className="w-8 h-8 text-white" />
                            </button>
                        </div>

                        <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                            {course.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                            by {course.instructor}
                        </p>

                        <div className="mb-4">
                            <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
                                <span>
                                    {course.progress}/{course.total} Lessons
                                </span>
                                <span>
                                    {Math.round((course.progress / course.total) * 100)}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div
                                    className={`h-2 rounded-full bg-gradient-to-r ${course.color}`}
                                    style={{
                                        width: `${(course.progress / course.total) * 100}%`,
                                    }}
                                ></div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                <Clock className="w-4 h-4 mr-1" />
                                {course.timeLeft}
                            </div>
                            <button
                                onClick={() => handleResumeCourse(course.id)}
                                className={`px-4 py-2 bg-gradient-to-r ${course.color} text-white rounded-lg text-sm font-medium hover:shadow-md transition-all duration-200`}
                            >
                                Resume Course
                            </button>
                        </div>
                    </Card>
                ))}
            </div>

            <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </section>
    );
}