import { Star, Clock, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useRef } from "react";

const recommendedCourses = [
    {
        id: 1,
        title: "Medical Imaging: MRI & CT Scan Interpretation",
        instructor: "Dr. Alan Walker",
        duration: "42 hours",
        rating: 4.8,
        students: 1542,
        price: "Free",
        thumbnail: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=300&h=200&fit=crop",
        tag: "CME Credits"
    },
    {
        id: 2,
        title: "Pharmacology: Drug Interactions & Safety",
        instructor: "Dr. Lisa Rodriguez",
        duration: "38 hours",
        rating: 4.9,
        students: 875,
        price: "$79",
        thumbnail: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=200&fit=crop",
        tag: "New"
    },
    {
        id: 3,
        title: "Surgical Techniques: Minimally Invasive Procedures",
        instructor: "Dr. David Kim",
        duration: "28 hours",
        rating: 4.7,
        students: 1230,
        price: "$149",
        thumbnail: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=300&h=200&fit=crop",
        tag: "Popular"
    },
    {
        id: 4,
        title: "Mental Health: Clinical Psychology Foundations",
        instructor: "Dr. Sarah Mitchell",
        duration: "35 hours",
        rating: 4.6,
        students: 985,
        price: "$99",
        thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=200&fit=crop",
        tag: "Featured"
    },
    {
        id: 5,
        title: "Neurology: Brain Function & Disorders",
        instructor: "Dr. James Wilson",
        duration: "45 hours",
        rating: 4.9,
        students: 2103,
        price: "$129",
        thumbnail: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop",
        tag: "Trending"
    },
    {
        id: 6,
        title: "Cardiology: Advanced Heart Care",
        instructor: "Dr. Emily Brown",
        duration: "50 hours",
        rating: 4.8,
        students: 1876,
        price: "$159",
        thumbnail: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=300&h=200&fit=crop",
        tag: "Popular"
    },
    {
        id: 7,
        title: "Oncology: Cancer Treatment Protocols",
        instructor: "Dr. Robert Garcia",
        duration: "55 hours",
        rating: 4.7,
        students: 1456,
        price: "$179",
        thumbnail: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=200&fit=crop",
        tag: "CME Credits"
    },
    {
        id: 8,
        title: "Emergency Medicine: Trauma Care",
        instructor: "Dr. Maria Lopez",
        duration: "40 hours",
        rating: 4.9,
        students: 1998,
        price: "$139",
        thumbnail: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=300&h=200&fit=crop",
        tag: "New"
    }
];

export function RecommendedCourses() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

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
        <section className="relative">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                    Recommended Medical Courses For You
                </h2>
                <div className="flex items-center gap-4">
                    <button className="text-blue-500 hover:text-blue-600 font-medium">
                        View All
                    </button>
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
            </div>

            <div
                ref={scrollContainerRef}
                className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
                style={{
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                }}
            >
                {recommendedCourses.map((course) => (
                    <Card
                        key={course.id}
                        className="flex-shrink-0 w-[320px] overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-gray-800 group cursor-pointer"
                    >
                        <div className="relative">
                            <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute top-3 left-3">
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${course.tag === 'CME Credits' ? 'bg-blue-500 text-white' :
                                        course.tag === 'New' ? 'bg-green-500 text-white' :
                                            course.tag === 'Popular' ? 'bg-orange-500 text-white' :
                                                course.tag === 'Trending' ? 'bg-red-500 text-white' :
                                                    'bg-purple-500 text-white'
                                    }`}>
                                    {course.tag}
                                </span>
                            </div>
                        </div>

                        <div className="p-5">
                            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 line-clamp-2 min-h-[3rem]">
                                {course.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                by {course.instructor}
                            </p>

                            <div className="flex items-center gap-4 mb-3 text-sm text-gray-500 dark:text-gray-400">
                                <div className="flex items-center">
                                    <Clock className="w-4 h-4 mr-1" />
                                    {course.duration}
                                </div>
                                <div className="flex items-center">
                                    <Users className="w-4 h-4 mr-1" />
                                    {course.students.toLocaleString()}
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <div className="flex items-center mr-2">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`w-4 h-4 ${i < Math.floor(course.rating)
                                                        ? 'text-yellow-400 fill-current'
                                                        : 'text-gray-300'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        {course.rating}
                                    </span>
                                </div>
                                <div className="text-right">
                                    <span className="text-xl font-bold text-gray-800 dark:text-gray-200">
                                        {course.price}
                                    </span>
                                </div>
                            </div>

                            <button className="w-full mt-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200">
                                Enroll Now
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