import { useState } from "react";
import {
    Clock,
    Plus,
    Eye,
    CheckCircle,
    XCircle,
    AlertCircle,
    MessageSquare,
    ThumbsUp,
    Share2,
    Award,
    Edit,
    History,
    AlertTriangle
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom"; // Assuming you have 'react-router-dom' installed

const UploadContent = () => {
    const [selectedContent, setSelectedContent] = useState(null);
    const [showHistory, setShowHistory] = useState(null);
    // FIX: The hook is correctly imported as 'useNavigate' and should be called 'navigate'
    const navigate = useNavigate();

    // Content in Progress - Various stages
    const contentInProgress = [
        {
            id: "card-001",
            title: "Advanced Cardiology: Heart Disease Management",
            instructor: "Dr. Sarah Johnson",
            uploadDate: "Nov 1, 2025",
            thumbnail: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop",
            status: "pending",
            statusLabel: "Pending Review",
            statusColor: "bg-yellow-500",
            daysWaiting: 2,
            reviewCount: 0,
            maxReviews: 3
        },
        {
            id: "card-002",
            title: "Emergency Medicine: Critical Care Protocols",
            instructor: "Dr. Michael Chen",
            uploadDate: "Oct 28, 2025",
            thumbnail: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=300&h=200&fit=crop",
            status: "checking",
            statusLabel: "In Review",
            statusColor: "bg-blue-500",
            checker: "Prof. David Williams",
            daysWaiting: 5,
            reviewCount: 1,
            maxReviews: 3
        },
        {
            id: "card-003",
            title: "Pediatric Medicine: Child Healthcare Essentials",
            instructor: "Dr. Emma Davis",
            uploadDate: "Oct 25, 2025",
            thumbnail: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=200&fit=crop",
            status: "valuation",
            statusLabel: "CPD/CEM Valuation",
            statusColor: "bg-purple-500",
            cpdPoints: "Pending",
            cemPoints: "Pending",
            daysWaiting: 8,
            reviewCount: 0,
            maxReviews: 3
        }
    ];

    // Validated Content - Published and Live
    const validatedContent = [
        {
            id: "card-004",
            title: "Neurology Fundamentals: Brain Function and Disorders",
            instructor: "Dr. James Wilson",
            publishDate: "Oct 15, 2025",
            thumbnail: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=300&h=200&fit=crop",
            cpdPoints: 12,
            cemPoints: 15,
            views: 1248,
            questions: 23,
            comments: 45,
            likes: 892,
            shares: 156,
            reviewCount: 1,
            version: "1.0"
        },
        {
            id: "card-005",
            title: "Surgical Techniques: Modern Approaches",
            instructor: "Dr. Rachel Martinez",
            publishDate: "Oct 10, 2025",
            thumbnail: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=300&h=200&fit=crop",
            cpdPoints: 18,
            cemPoints: 20,
            views: 2103,
            questions: 41,
            comments: 78,
            likes: 1567,
            shares: 234,
            reviewCount: 2,
            version: "2.0",
            improvementNote: "Content improved based on feedback"
        }
    ];

    // Rejected Content
    const rejectedContent = [
        {
            id: "card-006",
            title: "General Medicine: Common Conditions Overview",
            instructor: "Dr. Tom Anderson",
            uploadDate: "Oct 20, 2025",
            rejectionDate: "Oct 22, 2025",
            thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=300&h=200&fit=crop",
            checker: "Prof. Lisa Thompson",
            reason: "Content lacks sufficient depth in diagnostic procedures section. References need updating to include 2024-2025 guidelines.",
            reviewCount: 1,
            maxReviews: 3,
            version: "1.0",
            reviewHistory: [
                {
                    version: "1.0",
                    date: "Oct 22, 2025",
                    reviewer: "Prof. Lisa Thompson",
                    status: "rejected",
                    feedback: "Content lacks sufficient depth in diagnostic procedures section. References need updating to include 2024-2025 guidelines.",
                    suggestions: [
                        "Add more detailed diagnostic flowcharts",
                        "Update references to 2024-2025 clinical guidelines",
                        "Include more case studies for practical application"
                    ]
                }
            ]
        },
        {
            id: "card-007",
            title: "Orthopedic Surgery: Joint Replacement Fundamentals",
            instructor: "Dr. Alex Kumar",
            uploadDate: "Oct 5, 2025",
            rejectionDate: "Oct 18, 2025",
            thumbnail: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop",
            checker: "Prof. Maria Garcia",
            reason: "Surgical technique explanations need more clarity. Video quality should be improved for better visibility of procedures.",
            reviewCount: 2,
            maxReviews: 3,
            version: "2.0",
            reviewHistory: [
                {
                    version: "1.0",
                    date: "Oct 8, 2025",
                    reviewer: "Prof. John Smith",
                    status: "rejected",
                    feedback: "Missing pre-operative assessment protocols. Need more emphasis on patient safety measures.",
                    suggestions: [
                        "Add comprehensive pre-op checklist",
                        "Include patient risk assessment section",
                        "Add more detail on post-operative care"
                    ]
                },
                {
                    version: "2.0",
                    date: "Oct 18, 2025",
                    reviewer: "Prof. Maria Garcia",
                    status: "rejected",
                    feedback: "Surgical technique explanations need more clarity. Video quality should be improved for better visibility of procedures.",
                    suggestions: [
                        "Re-record surgical videos with better lighting",
                        "Add voice-over explanations during procedures",
                        "Include anatomical diagrams alongside videos"
                    ],
                    improvements: "Pre-operative protocols added as requested. Patient safety section enhanced with detailed checklists."
                }
            ]
        },
        {
            id: "card-008",
            title: "Pharmacology: Drug Interactions and Safety",
            instructor: "Dr. Jennifer Lee",
            uploadDate: "Sep 28, 2025",
            rejectionDate: "Oct 25, 2025",
            thumbnail: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=200&fit=crop",
            checker: "Prof. Robert Chang",
            reason: "Maximum review attempts reached. Content still does not meet publication standards. Consider major restructuring.",
            reviewCount: 3,
            maxReviews: 3,
            version: "3.0",
            canResubmit: false,
            reviewHistory: [
                {
                    version: "1.0",
                    date: "Oct 1, 2025",
                    reviewer: "Dr. Susan White",
                    status: "rejected",
                    feedback: "Drug interaction information is incomplete. Missing critical contraindications.",
                    suggestions: [
                        "Expand drug interaction tables",
                        "Add contraindication warnings",
                        "Include more clinical scenarios"
                    ]
                },
                {
                    version: "2.0",
                    date: "Oct 12, 2025",
                    reviewer: "Prof. Michael Brown",
                    status: "rejected",
                    feedback: "Dosage calculations section contains errors. Need peer review of all calculations.",
                    suggestions: [
                        "Verify all dosage calculations",
                        "Add step-by-step calculation examples",
                        "Include pediatric dosing guidelines"
                    ],
                    improvements: "Drug interactions expanded. Contraindications section added with comprehensive warnings."
                },
                {
                    version: "3.0",
                    date: "Oct 25, 2025",
                    reviewer: "Prof. Robert Chang",
                    status: "rejected",
                    feedback: "Maximum review attempts reached. Content still does not meet publication standards. Consider major restructuring.",
                    suggestions: [
                        "Consider complete content restructure",
                        "Consult with experienced pharmacology instructors",
                        "Focus on core concepts before advanced topics"
                    ],
                    improvements: "Dosage calculations corrected. Peer-reviewed by Dr. Martinez. Examples added throughout."
                }
            ]
        }
    ];

    const getStatusBadge = (status, label, color) => (
        <span className={`${color} text-white text-xs px-3 py-1 rounded-full font-medium`}>
            {label}
        </span>
    );

    const ReviewHistoryModal = ({ content, onClose }) => {
        if (!content) return null;

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white dark:bg-gray-800 rounded-lg max-w-3xl w-full max-h-[80vh] overflow-y-auto">
                    <div className="p-6">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                                    Review History
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">{content.title}</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                            >
                                <XCircle className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="space-y-6">
                            {content.reviewHistory.map((review, index) => (
                                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-5">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-3">
                                            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
                                                Version {review.version}
                                            </span>
                                            <span className={`${review.status === 'rejected' ? 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200' : 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'} px-3 py-1 rounded-full text-sm font-medium`}>
                                                {review.status === 'rejected' ? 'Rejected' : 'Approved'}
                                            </span>
                                        </div>
                                        <span className="text-sm text-gray-500 dark:text-gray-400">{review.date}</span>
                                    </div>

                                    <div className="mb-3">
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                                            Reviewed by: <span className="font-medium text-gray-800 dark:text-gray-200">{review.reviewer}</span>
                                        </p>
                                    </div>

                                    {review.improvements && (
                                        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3 mb-3">
                                            <p className="text-xs font-semibold text-green-800 dark:text-green-300 mb-1 flex items-center gap-2">
                                                <CheckCircle className="w-4 h-4" />
                                                Improvements Made:
                                            </p>
                                            <p className="text-sm text-green-700 dark:text-green-400">{review.improvements}</p>
                                        </div>
                                    )}

                                    <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-3 mb-3">
                                        <p className="text-xs font-semibold text-gray-800 dark:text-gray-300 mb-1">Feedback:</p>
                                        <p className="text-sm text-gray-700 dark:text-gray-400">{review.feedback}</p>
                                    </div>

                                    {review.suggestions && (
                                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                                            <p className="text-xs font-semibold text-blue-800 dark:text-blue-300 mb-2">Suggestions for Improvement:</p>
                                            <ul className="space-y-1">
                                                {review.suggestions.map((suggestion, idx) => (
                                                    <li key={idx} className="text-sm text-blue-700 dark:text-blue-400 flex items-start gap-2">
                                                        <span className="text-blue-500 mt-1">•</span>
                                                        <span>{suggestion}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 py-6 space-y-8">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                            My Uploaded Content
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Track and manage your course submissions • Teaching how to teach
                        </p>
                    </div>
                    <Button
                        // FIX: Changed 'Navigate' to 'navigate' (lowercase) and set path to '/upload/add'
                        onClick={() => navigate('/upload/add')}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
                    >
                        <Plus className="w-4 h-4" />
                        Upload New Content
                    </Button>
                </div>

                {/* Section 1: Content in Progress */}
                <section>
                    <div className="flex items-center gap-3 mb-4">
                        <AlertCircle className="w-6 h-6 text-blue-600" />
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                            In Progress
                        </h2>
                        <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm px-3 py-1 rounded-full font-medium">
                            {contentInProgress.length}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {contentInProgress.map((content) => (
                            <Card key={content.id} className="p-5 hover:shadow-lg transition-all duration-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                                <div className="relative mb-4">
                                    <img
                                        src={content.thumbnail}
                                        alt={content.title}
                                        className="w-full h-40 object-cover rounded-lg"
                                    />
                                    <div className="absolute top-2 right-2">
                                        {getStatusBadge(content.status, content.statusLabel, content.statusColor)}
                                    </div>
                                    <div className="absolute bottom-2 left-2">
                                        <span className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs px-2 py-1 rounded-full font-medium border border-gray-300 dark:border-gray-600">
                                            Review {content.reviewCount}/{content.maxReviews}
                                        </span>
                                    </div>
                                </div>

                                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 line-clamp-2">
                                    {content.title}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                    by {content.instructor}
                                </p>

                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-600 dark:text-gray-400">Uploaded:</span>
                                        <span className="text-gray-800 dark:text-gray-200">{content.uploadDate}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-600 dark:text-gray-400">Waiting:</span>
                                        <span className="text-gray-800 dark:text-gray-200">{content.daysWaiting} days</span>
                                    </div>

                                    {content.checker && (
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Reviewer:</span>
                                            <span className="text-gray-800 dark:text-gray-200 text-xs">{content.checker}</span>
                                        </div>
                                    )}

                                    {content.status === "valuation" && (
                                        <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                                            <div className="flex items-center justify-between text-sm mb-1">
                                                <span className="text-gray-600 dark:text-gray-400">CPD Points:</span>
                                                <span className="text-purple-600 dark:text-purple-400 font-medium">{content.cpdPoints}</span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-gray-600 dark:text-gray-400">CEM Points:</span>
                                                <span className="text-purple-600 dark:text-purple-400 font-medium">{content.cemPoints}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <Button
                                    onClick={() => setSelectedContent(content.id)}
                                    variant="outline"
                                    className="w-full"
                                >
                                    <Eye className="w-4 h-4 mr-2" />
                                    View Details
                                </Button>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Section 2: Validated Content */}
                <section>
                    <div className="flex items-center gap-3 mb-4">
                        <CheckCircle className="w-6 h-6 text-green-600" />
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                            Published Content
                        </h2>
                        <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-sm px-3 py-1 rounded-full font-medium">
                            {validatedContent.length}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {validatedContent.map((content) => (
                            <Card key={content.id} className="p-5 hover:shadow-lg transition-all duration-300 bg-white dark:bg-gray-800 border border-green-200 dark:border-green-800">
                                <div className="relative mb-4">
                                    <img
                                        src={content.thumbnail}
                                        alt={content.title}
                                        className="w-full h-40 object-cover rounded-lg"
                                    />
                                    <div className="absolute top-2 right-2">
                                        <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1">
                                            <CheckCircle className="w-3 h-3" />
                                            Published
                                        </span>
                                    </div>
                                    <div className="absolute bottom-2 left-2">
                                        <span className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs px-2 py-1 rounded-full font-medium border border-gray-300 dark:border-gray-600">
                                            v{content.version}
                                        </span>
                                    </div>
                                </div>

                                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 line-clamp-2">
                                    {content.title}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                    by {content.instructor}
                                </p>

                                {content.improvementNote && (
                                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-2 mb-3">
                                        <p className="text-xs text-blue-700 dark:text-blue-400 flex items-center gap-1">
                                            <Award className="w-3 h-3" />
                                            {content.improvementNote}
                                        </p>
                                    </div>
                                )}

                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-600 dark:text-gray-400">Published:</span>
                                        <span className="text-gray-800 dark:text-gray-200">{content.publishDate}</span>
                                    </div>

                                    <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-200 dark:border-gray-700">
                                        <div className="flex items-center gap-1">
                                            <Award className="w-4 h-4 text-amber-500" />
                                            <span className="text-gray-600 dark:text-gray-400">CPD:</span>
                                        </div>
                                        <span className="text-amber-600 dark:text-amber-400 font-semibold">{content.cpdPoints} pts</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-1">
                                            <Award className="w-4 h-4 text-blue-500" />
                                            <span className="text-gray-600 dark:text-gray-400">CEM:</span>
                                        </div>
                                        <span className="text-blue-600 dark:text-blue-400 font-semibold">{content.cemPoints} pts</span>
                                    </div>
                                </div>

                                {/* Engagement Stats */}
                                <div className="grid grid-cols-2 gap-2 mb-4 pt-3 border-t border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-2 text-sm">
                                        <Eye className="w-4 h-4 text-gray-500" />
                                        <span className="text-gray-700 dark:text-gray-300">{content.views.toLocaleString()}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <MessageSquare className="w-4 h-4 text-blue-500" />
                                        <span className="text-gray-700 dark:text-gray-300">{content.questions}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <ThumbsUp className="w-4 h-4 text-green-500" />
                                        <span className="text-gray-700 dark:text-gray-300">{content.likes.toLocaleString()}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <Share2 className="w-4 h-4 text-purple-500" />
                                        <span className="text-gray-700 dark:text-gray-300">{content.shares}</span>
                                    </div>
                                </div>

                                <Button
                                    onClick={() => window.location.href = `/ContentAnalyticsDashboard?courseId=${content.id}`}
                                    className="w-full bg-green-600 hover:bg-green-700"
                                >
                                    View Analytics
                                </Button>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Section 3: Rejected Content */}
                <section>
                    <div className="flex items-center gap-3 mb-4">
                        <XCircle className="w-6 h-6 text-red-600" />
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                            Rejected Content
                        </h2>
                        <span className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-sm px-3 py-1 rounded-full font-medium">
                            {rejectedContent.length}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {rejectedContent.map((content) => (
                            <Card key={content.id} className="p-5 hover:shadow-lg transition-all duration-300 bg-white dark:bg-gray-800 border border-red-200 dark:border-red-800">
                                <div className="relative mb-4">
                                    <img
                                        src={content.thumbnail}
                                        alt={content.title}
                                        className="w-full h-40 object-cover rounded-lg opacity-75"
                                    />
                                    <div className="absolute top-2 right-2">
                                        <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1">
                                            <XCircle className="w-3 h-3" />
                                            Rejected
                                        </span>
                                    </div>
                                    <div className="absolute bottom-2 left-2 flex gap-2">
                                        <span className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs px-2 py-1 rounded-full font-medium border border-gray-300 dark:border-gray-600">
                                            v{content.version}
                                        </span>
                                        <span className={`${content.reviewCount >= content.maxReviews ? 'bg-orange-500' : 'bg-red-500'} text-white text-xs px-2 py-1 rounded-full font-medium`}>
                                            {content.reviewCount}/{content.maxReviews} Reviews
                                        </span>
                                    </div>
                                </div>

                                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 line-clamp-2">
                                    {content.title}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                    by {content.instructor}
                                </p>

                                {content.reviewCount >= content.maxReviews && (
                                    <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-2 mb-3 flex items-center gap-2">
                                        <AlertTriangle className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                                        <p className="text-xs text-orange-700 dark:text-orange-400 font-medium">
                                            Maximum reviews reached
                                        </p>
                                    </div>
                                )}

                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-600 dark:text-gray-400">Uploaded:</span>
                                        <span className="text-gray-800 dark:text-gray-200">{content.uploadDate}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-600 dark:text-gray-400">Rejected:</span>
                                        <span className="text-gray-800 dark:text-gray-200">{content.rejectionDate}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-600 dark:text-gray-400">Reviewer:</span>
                                        <span className="text-gray-800 dark:text-gray-200 text-xs">{content.checker}</span>
                                    </div>
                                </div>

                                {/* Rejection Reason */}
                                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-4">
                                    <p className="text-xs font-semibold text-red-800 dark:text-red-300 mb-1">
                                        Latest Feedback:
                                    </p>
                                    <p className="text-xs text-red-700 dark:text-red-400 line-clamp-3">
                                        {content.reason}
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    <Button
                                        onClick={() => setShowHistory(content)}
                                        variant="outline"
                                        className="w-full border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                                    >
                                        <History className="w-4 h-4 mr-2" />
                                        View Review History
                                    </Button>

                                    <div className="flex gap-2">
                                        <Button
                                            onClick={() => alert(`Edit content: ${content.id}`)}
                                            variant="outline"
                                            className="flex-1 border-purple-300 dark:border-purple-700 text-purple-700 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                                        >
                                            <Edit className="w-4 h-4 mr-2" />
                                            Edit Content
                                        </Button>
                                        <Button
                                            onClick={() => alert(`Request double-check for: ${content.id}`)}
                                            className="flex-1 bg-red-600 hover:bg-red-700"
                                            disabled={content.reviewCount >= content.maxReviews}
                                        >
                                            Request Review
                                        </Button>
                                    </div>

                                    {content.reviewCount >= content.maxReviews && (
                                        <p className="text-xs text-center text-orange-600 dark:text-orange-400 mt-2">
                                            Edit required before requesting additional reviews
                                        </p>
                                    )}
                                </div>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Empty State */}
                {contentInProgress.length === 0 && validatedContent.length === 0 && rejectedContent.length === 0 && (
                    <div className="text-center py-16">
                        <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Plus className="w-12 h-12 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                            No Content Yet
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                            Start by uploading your first course content
                        </p>
                        <Button
                            // Path is already correct here, but ensuring it uses 'navigate'
                            onClick={() => navigate('/upload/add')}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Upload Content
                        </Button>
                    </div>
                )}

                {/* Learning Progress Banner */}
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
                    <div className="flex items-center gap-4">
                        <div className="bg-white/20 rounded-full p-3">
                            <Award className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-xl font-bold mb-1">Teaching How to Teach</h3>
                            <p className="text-blue-100 text-sm">
                                Our review process helps you improve your content creation skills. Each feedback cycle is designed to enhance both your medical expertise and teaching abilities.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Review History Modal */}
            {showHistory && (
                <ReviewHistoryModal
                    content={showHistory}
                    onClose={() => setShowHistory(null)}
                />
            )}
        </div>
    );
};

export default UploadContent;