import { useState } from "react";
import {
    ArrowLeft,
    Eye,
    MessageSquare,
    ThumbsUp,
    Share2,
    TrendingUp,
    TrendingDown,
    Users,
    Clock,
    Award,
    Download,
    Target,
    BarChart3,
    PieChart,
    Activity,
    PlayCircle,
    Pause,
    CheckCircle,
    UserPlus,
    MousePointerClick,
    Zap,
    Percent,
    DollarSign,
    BookOpen,
    Video
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ContentAnalyticsReview = () => {
    const [timeRange, setTimeRange] = useState("30days");
    const [selectedTab, setSelectedTab] = useState("consumption");

    // Course data
    const courseData = {
        id: "card-004",
        title: "Neurology Fundamentals: Brain Function and Disorders",
        instructor: "Dr. James Wilson",
        thumbnail: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&h=400&fit=crop",
        publishDate: "Oct 15, 2025",
        version: "1.0",
        cpdPoints: 12,
        cemPoints: 15,
        status: "published",
        totalLessons: 15,
        totalDuration: "6h 30m"
    };

    // CONSUMPTION METRICS
    const consumptionMetrics = {
        totalViews: { current: 1248, previous: 1023, change: 22 },
        uniqueViewers: { current: 892, previous: 756, change: 18 },
        totalWatchTime: { current: "3,842 hours", previous: "3,156 hours", change: 22 },
        avgWatchTime: { current: "4.3 hours", previous: "4.1 hours", change: 5 },
        completionRate: { current: 67, previous: 59, change: 14 },

        viewsByLesson: [
            { lesson: "Lesson 1: Introduction to Neurology", views: 892, avgTime: "18m", completion: 94 },
            { lesson: "Lesson 2: Brain Anatomy", views: 834, avgTime: "25m", completion: 89 },
            { lesson: "Lesson 3: Neural Pathways", views: 756, avgTime: "32m", completion: 78 },
            { lesson: "Lesson 4: Neurotransmitters", views: 712, avgTime: "28m", completion: 82 },
            { lesson: "Lesson 5: Common Disorders", views: 689, avgTime: "35m", completion: 76 }
        ],

        watchPatterns: {
            peakHours: ["9AM-11AM", "2PM-4PM", "8PM-10PM"],
            avgSessionDuration: "28 minutes",
            returnRate: 73,
            bingWatchers: 234 // Users who completed in one session
        },

        deviceBreakdown: [
            { device: "Desktop", percentage: 58, count: 517 },
            { device: "Mobile", percentage: 32, count: 285 },
            { device: "Tablet", percentage: 10, count: 90 }
        ]
    };

    // ENGAGEMENT METRICS
    const engagementMetrics = {
        likes: { current: 892, previous: 756, change: 18 },
        shares: { current: 156, previous: 142, change: 10 },
        comments: { current: 45, previous: 38, change: 18 },
        questions: { current: 23, previous: 19, change: 21 },
        saves: { current: 312, previous: 278, change: 12 },

        engagementRate: { current: 71.5, previous: 68.2, change: 4.8 }, // (likes + comments + shares) / unique viewers * 100
        interactionRate: { current: 45.3, previous: 41.7, change: 8.6 }, // Users who took any action

        socialShares: [
            { platform: "WhatsApp", count: 67, percentage: 43 },
            { platform: "Twitter", count: 45, percentage: 29 },
            { platform: "LinkedIn", count: 32, percentage: 20 },
            { platform: "Email", count: 12, percentage: 8 }
        ],

        averageRating: 4.6,
        totalRatings: 234,
        ratingDistribution: [
            { stars: 5, count: 152, percentage: 65 },
            { stars: 4, count: 59, percentage: 25 },
            { stars: 3, count: 19, percentage: 8 },
            { stars: 2, count: 4, percentage: 2 },
            { stars: 1, count: 0, percentage: 0 }
        ],

        topCommenters: [
            { name: "Dr. Sarah Mitchell", comments: 8, helpful: 45 },
            { name: "Dr. Ahmed Hassan", comments: 6, helpful: 32 },
            { name: "Dr. Emily Chen", comments: 5, helpful: 38 }
        ]
    };

    // CONVERSION METRICS
    const conversionMetrics = {
        enrollments: { current: 892, previous: 756, change: 18 },

        conversionFunnel: [
            { stage: "Course Page Views", count: 2456, percentage: 100, dropOff: 0 },
            { stage: "Preview Watched", count: 1823, percentage: 74, dropOff: 26 },
            { stage: "Enrolled", count: 892, percentage: 36, dropOff: 38 },
            { stage: "Started First Lesson", count: 789, percentage: 32, dropOff: 4 },
            { stage: "Completed 50%", count: 645, percentage: 26, dropOff: 6 },
            { stage: "Completed Course", count: 598, percentage: 24, dropOff: 2 }
        ],

        enrollmentRate: { current: 36.3, previous: 32.8, change: 10.7 }, // Enrollments / Page Views
        startRate: { current: 88.5, previous: 84.2, change: 5.1 }, // Started / Enrolled
        completionRate: { current: 67.0, previous: 59.3, change: 13.0 }, // Completed / Started

        cpdGenerated: { current: 7176, previous: 5940, change: 21 }, // Completions * CPD points
        cemDistributed: { current: 8970, previous: 7425, change: 21 }, // Completions * CEM points

        certificatesIssued: { current: 598, previous: 492, change: 21.5 },

        revenueMetrics: {
            potentialReach: 2456,
            actualEnrollments: 892,
            activeStudents: 789,
            graduates: 598
        },

        goalCompletions: [
            { goal: "Complete Course", completions: 598, rate: 67 },
            { goal: "Pass Assessment", completions: 534, rate: 60 },
            { goal: "Earn Certificate", completions: 598, rate: 67 },
            { goal: "Join Community", completions: 312, rate: 35 }
        ],

        referralImpact: {
            usersFromReferrals: 178,
            referralRate: 20,
            viralCoefficient: 0.35
        }
    };

    // Recent feedback
    const recentFeedback = [
        {
            id: 1,
            user: "Dr. Sarah Mitchell",
            specialty: "Neurology Resident",
            rating: 5,
            comment: "Excellent course! The case studies were particularly helpful in understanding complex neurological conditions.",
            date: "Nov 7, 2025",
            helpful: 12
        },
        {
            id: 2,
            user: "Dr. Ahmed Hassan",
            specialty: "General Practitioner",
            rating: 4,
            comment: "Very informative content. Would love to see more practical examples in the diagnostic section.",
            date: "Nov 6, 2025",
            helpful: 8
        },
        {
            id: 3,
            user: "Dr. Emily Chen",
            specialty: "Emergency Medicine",
            rating: 5,
            comment: "The interactive diagrams really helped visualize the neural pathways. Great teaching approach!",
            date: "Nov 5, 2025",
            helpful: 15
        }
    ];

    const getChangeIcon = (change: number) => {
        return change > 0 ? <TrendingUp className="w-4 h-4 text-green-600" /> : <TrendingDown className="w-4 h-4 text-red-600" />;
    };

    const getChangeColor = (change: number) => {
        return change > 0 ? "text-green-600" : "text-red-600";
    };

    // 💡 Implementation Note: I've removed the outer div that sets 'min-h-screen' and 'bg-gray-50' 
    // and replaced it with a React Fragment (<>) and adjusted the inner container.
    // The background and height will now be inherited from the parent layout component (e.g., Index.tsx).

    return (
        <>
            <div className="container mx-auto px-4 py-6 space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Button
                        onClick={() => window.location.href = '/upload'}
                        variant="outline"
                        size="icon"
                        className="rounded-full"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                            Content Analytics
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Consumption • Engagement • Conversion Metrics
                        </p>
                    </div>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                        <Download className="w-4 h-4 mr-2" />
                        Export Report
                    </Button>
                </div>

                {/* Course Overview Card */}
                <Card className="p-6 bg-white dark:bg-gray-800">
                    <div className="flex gap-6">
                        <img
                            src={courseData.thumbnail}
                            alt={courseData.title}
                            className="w-64 h-36 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                        {courseData.title}
                                    </h2>
                                    <p className="text-gray-600 dark:text-gray-400">by {courseData.instructor}</p>
                                </div>
                                <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm font-medium">
                                    Published
                                </span>
                            </div>

                            <div className="grid grid-cols-5 gap-4 mt-4">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Published</p>
                                    <p className="font-semibold text-gray-800 dark:text-gray-200">{courseData.publishDate}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Lessons</p>
                                    <p className="font-semibold text-gray-800 dark:text-gray-200">{courseData.totalLessons}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Duration</p>
                                    <p className="font-semibold text-gray-800 dark:text-gray-200">{courseData.totalDuration}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">CPD Points</p>
                                    <p className="font-semibold text-amber-600 dark:text-amber-400">{courseData.cpdPoints} pts</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">CEM Points</p>
                                    <p className="font-semibold text-blue-600 dark:text-blue-400">{courseData.cemPoints} pts</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Time Range Selector */}
                <div className="flex gap-3">
                    {["7days", "30days", "90days", "alltime"].map((range) => (
                        <Button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            variant={timeRange === range ? "default" : "outline"}
                            className={timeRange === range ? "bg-blue-600" : ""}
                        >
                            {range === "7days" && "Last 7 Days"}
                            {range === "30days" && "Last 30 Days"}
                            {range === "90days" && "Last 90 Days"}
                            {range === "alltime" && "All Time"}
                        </Button>
                    ))}
                </div>

                {/* Tabs */}
                <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700">
                    {[
                        { id: "consumption", label: "Consumption", icon: PlayCircle },
                        { id: "engagement", label: "Engagement", icon: MessageSquare },
                        { id: "conversion", label: "Conversion", icon: Target }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setSelectedTab(tab.id)}
                            className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 ${selectedTab === tab.id
                                ? "text-blue-600 border-b-2 border-blue-600"
                                : "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* CONSUMPTION METRICS TAB */}
                {selectedTab === "consumption" && (
                    <div className="space-y-6">
                        {/* Key Consumption Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <Eye className="w-5 h-5 text-blue-600" />
                                    {getChangeIcon(consumptionMetrics.totalViews.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {consumptionMetrics.totalViews.current.toLocaleString()}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Views</p>
                                <p className={`text-xs mt-1 ${getChangeColor(consumptionMetrics.totalViews.change)}`}>
                                    +{consumptionMetrics.totalViews.change}% vs previous
                                </p>
                            </Card>

                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <Users className="w-5 h-5 text-purple-600" />
                                    {getChangeIcon(consumptionMetrics.uniqueViewers.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {consumptionMetrics.uniqueViewers.current.toLocaleString()}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Unique Viewers</p>
                                <p className={`text-xs mt-1 ${getChangeColor(consumptionMetrics.uniqueViewers.change)}`}>
                                    +{consumptionMetrics.uniqueViewers.change}% vs previous
                                </p>
                            </Card>

                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <Clock className="w-5 h-5 text-green-600" />
                                    {getChangeIcon(consumptionMetrics.totalWatchTime.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {consumptionMetrics.totalWatchTime.current}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Watch Time</p>
                                <p className={`text-xs mt-1 ${getChangeColor(consumptionMetrics.totalWatchTime.change)}`}>
                                    +{consumptionMetrics.totalWatchTime.change}% vs previous
                                </p>
                            </Card>

                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <Activity className="w-5 h-5 text-orange-600" />
                                    {getChangeIcon(consumptionMetrics.avgWatchTime.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {consumptionMetrics.avgWatchTime.current}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Watch Time</p>
                                <p className={`text-xs mt-1 ${getChangeColor(consumptionMetrics.avgWatchTime.change)}`}>
                                    +{consumptionMetrics.avgWatchTime.change}% vs previous
                                </p>
                            </Card>

                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <CheckCircle className="w-5 h-5 text-teal-600" />
                                    {getChangeIcon(consumptionMetrics.completionRate.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {consumptionMetrics.completionRate.current}%
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Completion Rate</p>
                                <p className={`text-xs mt-1 ${getChangeColor(consumptionMetrics.completionRate.change)}`}>
                                    +{consumptionMetrics.completionRate.change}% vs previous
                                </p>
                            </Card>
                        </div>

                        {/* Views by Lesson */}
                        <Card className="p-6 bg-white dark:bg-gray-800">
                            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                                <Video className="w-5 h-5 text-blue-600" />
                                Views by Lesson
                            </h3>
                            <div className="space-y-4">
                                {consumptionMetrics.viewsByLesson.map((lesson, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{lesson.lesson}</span>
                                            <div className="flex gap-4 text-sm">
                                                <span className="text-gray-600 dark:text-gray-400">{lesson.views} views</span>
                                                <span className="text-gray-600 dark:text-gray-400">Avg: {lesson.avgTime}</span>
                                                <span className="text-green-600 dark:text-green-400">{lesson.completion}% complete</span>
                                            </div>
                                        </div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                            <div
                                                className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"
                                                style={{ width: `${(lesson.views / consumptionMetrics.uniqueViewers.current) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Watch Patterns */}
                            <Card className="p-6 bg-white dark:bg-gray-800">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-purple-600" />
                                    Watch Patterns
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Peak Viewing Hours</p>
                                        <div className="flex gap-2">
                                            {consumptionMetrics.watchPatterns.peakHours.map((hour, index) => (
                                                <span key={index} className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm font-medium">
                                                    {hour}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center pt-3 border-t border-gray-200 dark:border-gray-700">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Avg Session Duration</span>
                                        <span className="font-semibold text-gray-800 dark:text-gray-200">{consumptionMetrics.watchPatterns.avgSessionDuration}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Return Rate</span>
                                        <span className="font-semibold text-green-600">{consumptionMetrics.watchPatterns.returnRate}%</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Binge Watchers</span>
                                        <span className="font-semibold text-gray-800 dark:text-gray-200">{consumptionMetrics.watchPatterns.bingWatchers}</span>
                                    </div>
                                </div>
                            </Card>

                            {/* Device Breakdown */}
                            <Card className="p-6 bg-white dark:bg-gray-800">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                                    <PieChart className="w-5 h-5 text-green-600" />
                                    Device Breakdown
                                </h3>
                                <div className="space-y-4">
                                    {consumptionMetrics.deviceBreakdown.map((device, index) => (
                                        <div key={index}>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-gray-700 dark:text-gray-300">{device.device}</span>
                                                <span className="font-semibold text-gray-800 dark:text-gray-200">{device.count} ({device.percentage}%)</span>
                                            </div>
                                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                <div
                                                    className="h-2 rounded-full bg-gradient-to-r from-green-500 to-green-600"
                                                    style={{ width: `${device.percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </div>
                    </div>
                )}

                {/* ENGAGEMENT METRICS TAB */}
                {selectedTab === "engagement" && (
                    <div className="space-y-6">
                        {/* Key Engagement Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <ThumbsUp className="w-5 h-5 text-green-600" />
                                    {getChangeIcon(engagementMetrics.likes.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {engagementMetrics.likes.current.toLocaleString()}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Likes</p>
                                <p className={`text-xs mt-1 ${getChangeColor(engagementMetrics.likes.change)}`}>
                                    +{engagementMetrics.likes.change}% vs previous
                                </p>
                            </Card>

                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <MessageSquare className="w-5 h-5 text-blue-600" />
                                    {getChangeIcon(engagementMetrics.comments.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {engagementMetrics.comments.current}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Comments</p>
                                <p className={`text-xs mt-1 ${getChangeColor(engagementMetrics.comments.change)}`}>
                                    +{engagementMetrics.comments.change}% vs previous
                                </p>
                            </Card>

                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <Share2 className="w-5 h-5 text-purple-600" />
                                    {getChangeIcon(engagementMetrics.shares.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {engagementMetrics.shares.current}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Shares</p>
                                <p className={`text-xs mt-1 ${getChangeColor(engagementMetrics.shares.change)}`}>
                                    +{engagementMetrics.shares.change}% vs previous
                                </p>
                            </Card>

                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <BookOpen className="w-5 h-5 text-orange-600" />
                                    {getChangeIcon(engagementMetrics.saves.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {engagementMetrics.saves.current}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Saved</p>
                                <p className={`text-xs mt-1 ${getChangeColor(engagementMetrics.saves.change)}`}>
                                    +{engagementMetrics.saves.change}% vs previous
                                </p>
                            </Card>
                        </div>

                        {/* Engagement Rates */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <Card className="p-5 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                                <div className="flex items-center justify-between mb-2">
                                    <Zap className="w-6 h-6" />
                                    {getChangeIcon(engagementMetrics.engagementRate.change)}
                                </div>
                                <p className="text-3xl font-bold mb-1">
                                    {engagementMetrics.engagementRate.current}%
                                </p>
                                <p className="text-sm text-blue-100">Overall Engagement Rate</p>
                                <p className="text-xs mt-1 text-blue-100">
                                    +{engagementMetrics.engagementRate.change}% vs previous period
                                </p>
                            </Card>

                            <Card className="p-5 bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                                <div className="flex items-center justify-between mb-2">
                                    <MousePointerClick className="w-6 h-6" />
                                    {getChangeIcon(engagementMetrics.interactionRate.change)}
                                </div>
                                <p className="text-3xl font-bold mb-1">
                                    {engagementMetrics.interactionRate.current}%
                                </p>
                                <p className="text-sm text-purple-100">Interaction Rate</p>
                                <p className="text-xs mt-1 text-purple-100">
                                    +{engagementMetrics.interactionRate.change}% vs previous period
                                </p>
                            </Card>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Rating Distribution */}
                            <Card className="p-6 bg-white dark:bg-gray-800">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                                    <Award className="w-5 h-5 text-amber-600" />
                                    Rating Distribution
                                </h3>
                                <div className="flex items-center gap-6 mb-6">
                                    <div className="text-center">
                                        <p className="text-5xl font-bold text-gray-800 dark:text-gray-100">{engagementMetrics.averageRating}</p>
                                        <div className="flex gap-1 mt-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <span key={star} className="text-amber-500">★</span>
                                            ))}
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{engagementMetrics.totalRatings} ratings</p>
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        {engagementMetrics.ratingDistribution.map((rating) => (
                                            <div key={rating.stars} className="flex items-center gap-2">
                                                <span className="text-sm text-gray-600 dark:text-gray-400 w-8">{rating.stars}★</span>
                                                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                    <div
                                                        className="h-2 rounded-full bg-amber-500"
                                                        style={{ width: `${rating.percentage}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm text-gray-600 dark:text-gray-400 w-12 text-right">{rating.percentage}%</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </Card>

                            {/* Social Shares */}
                            <Card className="p-6 bg-white dark:bg-gray-800">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                                    <Share2 className="w-5 h-5 text-purple-600" />
                                    Social Shares by Platform
                                </h3>
                                <div className="space-y-4">
                                    {engagementMetrics.socialShares.map((platform, index) => (
                                        <div key={index}>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-gray-700 dark:text-gray-300">{platform.platform}</span>
                                                <span className="font-semibold text-gray-800 dark:text-gray-200">{platform.count} ({platform.percentage}%)</span>
                                            </div>
                                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                <div
                                                    className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-purple-600"
                                                    style={{ width: `${platform.percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </div>

                        {/* Recent Feedback */}
                        <Card className="p-6 bg-white dark:bg-gray-800">
                            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">Recent Feedback</h3>
                            <div className="space-y-4">
                                {recentFeedback.map((feedback) => (
                                    <div key={feedback.id} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0">
                                        <div className="flex items-start justify-between mb-2">
                                            <div>
                                                <p className="font-semibold text-gray-800 dark:text-gray-200">{feedback.user}</p>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">{feedback.specialty}</p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="flex gap-1">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <span key={star} className={star <= feedback.rating ? "text-amber-500" : "text-gray-300 dark:text-gray-600"}>
                                                            ★
                                                        </span>
                                                    ))}
                                                </div>
                                                <span className="text-sm text-gray-500 dark:text-gray-400">{feedback.date}</span>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 dark:text-gray-300 mb-2">{feedback.comment}</p>
                                        <button className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1">
                                            <ThumbsUp className="w-3 h-3" />
                                            {feedback.helpful} found this helpful
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                )}

                {/* CONVERSION METRICS TAB */}
                {selectedTab === "conversion" && (
                    <div className="space-y-6">
                        {/* Key Conversion Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <UserPlus className="w-5 h-5 text-blue-600" />
                                    {getChangeIcon(conversionMetrics.enrollments.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {conversionMetrics.enrollments.current.toLocaleString()}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Enrollments</p>
                                <p className={`text-xs mt-1 ${getChangeColor(conversionMetrics.enrollments.change)}`}>
                                    +{conversionMetrics.enrollments.change}% vs previous
                                </p>
                            </Card>

                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <Percent className="w-5 h-5 text-green-600" />
                                    {getChangeIcon(conversionMetrics.enrollmentRate.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {conversionMetrics.enrollmentRate.current}%
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Enrollment Rate</p>
                                <p className={`text-xs mt-1 ${getChangeColor(conversionMetrics.enrollmentRate.change)}`}>
                                    +{conversionMetrics.enrollmentRate.change}% vs previous
                                </p>
                            </Card>

                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <PlayCircle className="w-5 h-5 text-purple-600" />
                                    {getChangeIcon(conversionMetrics.startRate.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {conversionMetrics.startRate.current}%
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Start Rate</p>
                                <p className={`text-xs mt-1 ${getChangeColor(conversionMetrics.startRate.change)}`}>
                                    +{conversionMetrics.startRate.change}% vs previous
                                </p>
                            </Card>

                            <Card className="p-5 bg-white dark:bg-gray-800">
                                <div className="flex items-center justify-between mb-2">
                                    <CheckCircle className="w-5 h-5 text-teal-600" />
                                    {getChangeIcon(conversionMetrics.completionRate.change)}
                                </div>
                                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                                    {conversionMetrics.completionRate.current}%
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Completion Rate</p>
                                <p className={`text-xs mt-1 ${getChangeColor(conversionMetrics.completionRate.change)}`}>
                                    +{conversionMetrics.completionRate.change}% vs previous
                                </p>
                            </Card>
                        </div>

                        {/* Conversion Funnel */}
                        <Card className="p-6 bg-white dark:bg-gray-800">
                            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                                <BarChart3 className="w-5 h-5 text-blue-600" />
                                Conversion Funnel
                            </h3>
                            <div className="space-y-4">
                                {conversionMetrics.conversionFunnel.map((stage, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{stage.stage}</span>
                                            <div className="flex gap-4 text-sm">
                                                <span className="font-semibold text-gray-800 dark:text-gray-200">{stage.count.toLocaleString()}</span>
                                                <span className="text-gray-600 dark:text-gray-400">{stage.percentage}%</span>
                                                {stage.dropOff > 0 && (
                                                    <span className="text-red-600">-{stage.dropOff}%</span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                                            <div
                                                className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"
                                                style={{ width: `${stage.percentage}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Points Generated */}
                            <Card className="p-6 bg-white dark:bg-gray-800">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                                    <Award className="w-5 h-5 text-amber-600" />
                                    Points Generated
                                </h3>
                                <div className="space-y-4">
                                    <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm text-amber-700 dark:text-amber-400">CPD Points (Creator)</span>
                                            {getChangeIcon(conversionMetrics.cpdGenerated.change)}
                                        </div>
                                        <p className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-1">
                                            {conversionMetrics.cpdGenerated.current.toLocaleString()}
                                        </p>
                                        <p className="text-xs text-amber-600 dark:text-amber-500">
                                            +{conversionMetrics.cpdGenerated.change}% vs previous period
                                        </p>
                                    </div>
                                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm text-blue-700 dark:text-blue-400">CEM Points (Learners)</span>
                                            {getChangeIcon(conversionMetrics.cemDistributed.change)}
                                        </div>
                                        <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                                            {conversionMetrics.cemDistributed.current.toLocaleString()}
                                        </p>
                                        <p className="text-xs text-blue-600 dark:text-blue-500">
                                            +{conversionMetrics.cemDistributed.change}% vs previous period
                                        </p>
                                    </div>
                                    <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm text-green-700 dark:text-green-400">Certificates Issued</span>
                                            {getChangeIcon(conversionMetrics.certificatesIssued.change)}
                                        </div>
                                        <p className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">
                                            {conversionMetrics.certificatesIssued.current}
                                        </p>
                                        <p className="text-xs text-green-600 dark:text-green-500">
                                            +{conversionMetrics.certificatesIssued.change}% vs previous period
                                        </p>
                                    </div>
                                </div>
                            </Card>

                            {/* Goal Completions */}
                            <Card className="p-6 bg-white dark:bg-gray-800">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                                    <Target className="w-5 h-5 text-purple-600" />
                                    Goal Completions
                                </h3>
                                <div className="space-y-4">
                                    {conversionMetrics.goalCompletions.map((goal, index) => (
                                        <div key={index}>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-gray-700 dark:text-gray-300">{goal.goal}</span>
                                                <span className="font-semibold text-gray-800 dark:text-gray-200">{goal.completions} ({goal.rate}%)</span>
                                            </div>
                                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                <div
                                                    className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-purple-600"
                                                    style={{ width: `${goal.rate}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </div>

                        {/* Revenue & Reach Metrics */}
                        <Card className="p-6 bg-white dark:bg-gray-800">
                            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                                <Users className="w-5 h-5 text-green-600" />
                                Reach & Impact
                            </h3>
                            <div className="grid grid-cols-4 gap-6">
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                                        {conversionMetrics.revenueMetrics.potentialReach.toLocaleString()}
                                    </p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Potential Reach</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Course page views</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                                        {conversionMetrics.revenueMetrics.actualEnrollments.toLocaleString()}
                                    </p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Enrollments</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                                        {((conversionMetrics.revenueMetrics.actualEnrollments / conversionMetrics.revenueMetrics.potentialReach) * 100).toFixed(1)}% conversion
                                    </p>
                                </div>
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                                        {conversionMetrics.revenueMetrics.activeStudents.toLocaleString()}
                                    </p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Active Students</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Currently learning</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                                        {conversionMetrics.revenueMetrics.graduates.toLocaleString()}
                                    </p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Graduates</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Completed course</p>
                                </div>
                            </div>
                        </Card>

                        {/* Referral Impact */}
                        <Card className="p-6 bg-gradient-to-r from-green-500 to-teal-600 text-white">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Share2 className="w-5 h-5" />
                                Referral Impact
                            </h3>
                            <div className="grid grid-cols-3 gap-6">
                                <div>
                                    <p className="text-3xl font-bold mb-1">
                                        {conversionMetrics.referralImpact.usersFromReferrals}
                                    </p>
                                    <p className="text-sm text-green-100">Users from Referrals</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold mb-1">
                                        {conversionMetrics.referralImpact.referralRate}%
                                    </p>
                                    <p className="text-sm text-green-100">Referral Rate</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold mb-1">
                                        {conversionMetrics.referralImpact.viralCoefficient}
                                    </p>
                                    <p className="text-sm text-green-100">Viral Coefficient</p>
                                    <p className="text-xs text-green-200 mt-1">Avg referrals per user</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                )}
            </div>
        </>
    );
};

export default ContentAnalyticsReview;