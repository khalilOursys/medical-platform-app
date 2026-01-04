import { useState } from "react";
import {
    Camera,
    Edit2,
    Save,
    X,
    MapPin,
    Calendar,
    Award,
    BookOpen,
    GraduationCap,
    Clock,
    CheckCircle,
    ExternalLink,
    Plus,
    Briefcase,
    Trash2,
    Star,
    Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { PersonalInfoSection } from "@/components/profile/PersonalInfoSection";
import { AboutMeSection } from "@/components/profile/AboutMeSection";
import { SocialContactSection } from "@/components/profile/SocialContactSection";
import { ActivityStatsSection } from "@/components/profile/ActivityStatsSection";

const myCourses = [
    {
        id: 1,
        title: "Advanced Cardiac Imaging",
        thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=250&fit=crop",
        uploadDate: "2024-10-15",
        students: 245,
        status: "Published",
    },
    {
        id: 2,
        title: "ECG Interpretation Masterclass",
        thumbnail: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=250&fit=crop",
        uploadDate: "2024-09-20",
        students: 189,
        status: "Published",
    },
    {
        id: 3,
        title: "Heart Failure Management",
        thumbnail: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=250&fit=crop",
        uploadDate: "2024-08-10",
        students: 167,
        status: "Published",
    },
];

const myAchievements = [
    {
        id: 1,
        title: "Emergency Medicine Fundamentals",
        completedDate: "2024-10-28",
        duration: "40 hours",
        instructor: "Dr. Sarah Johnson",
    },
    {
        id: 2,
        title: "Clinical Research Methods",
        completedDate: "2024-10-15",
        duration: "30 hours",
        instructor: "Prof. Michael Chen",
    },
    {
        id: 3,
        title: "Medical Ethics & Law",
        completedDate: "2024-09-22",
        duration: "25 hours",
        instructor: "Dr. Emily Rodriguez",
    },
];

const interests = [
    "Cardiology",
    "Emergency Medicine",
    "Medical Research",
    "Clinical Trials",
    "Medical Education",
    "Healthcare Technology",
    "Patient Care",
    "Preventive Medicine",
];

export default function ProfilePage() {
    const [isEditingHeader, setIsEditingHeader] = useState(false);
    const [profileData, setProfileData] = useState({
        name: "Dr. Ameur Essouayed",
        role: "Cardiologist",
        profileImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face",
        coverImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=300&fit=crop",
    });

    const [tempProfileData, setTempProfileData] = useState(profileData);

    const [education, setEducation] = useState([
        {
            id: 1,
            degree: "Doctor of Medicine (MD)",
            institution: "University of Tunis El Manar",
            fieldOfStudy: "Medicine",
            startDate: "2010-09",
            endDate: "2016-06",
            current: false,
            description: "Specialized in Cardiovascular Medicine with honors",
        },
        {
            id: 2,
            degree: "Cardiology Fellowship",
            institution: "Tunis Military Hospital",
            fieldOfStudy: "Cardiology",
            startDate: "2016-09",
            endDate: "2020-06",
            current: false,
            description: "Advanced training in interventional cardiology and echocardiography",
        },
    ]);

    const [isAddingEducation, setIsAddingEducation] = useState(false);
    const [newEducation, setNewEducation] = useState({
        degree: "",
        institution: "",
        fieldOfStudy: "",
        startDate: "",
        endDate: "",
        current: false,
        description: "",
    });

    const [experience, setExperience] = useState([
        {
            id: 1,
            title: "Senior Cardiologist",
            company: "Tunis Military Hospital",
            location: "Tunis, Tunisia",
            startDate: "2020-07",
            endDate: "",
            current: true,
            description: "Leading cardiac care team, performing interventional procedures, and mentoring junior doctors",
        },
        {
            id: 2,
            title: "Cardiology Consultant",
            company: "Private Practice",
            location: "Tunis, Tunisia",
            startDate: "2018-01",
            endDate: "",
            current: true,
            description: "Providing specialized cardiac consultations and diagnostic services",
        },
    ]);

    const [isAddingExperience, setIsAddingExperience] = useState(false);
    const [newExperience, setNewExperience] = useState({
        title: "",
        company: "",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        description: "",
    });

    const handleSaveHeader = () => {
        setProfileData(tempProfileData);
        setIsEditingHeader(false);
    };

    const handleCancelHeader = () => {
        setTempProfileData(profileData);
        setIsEditingHeader(false);
    };

    const handleImageUpload = (type: "profile" | "cover") => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";
        input.onchange = (e) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const imageUrl = e.target?.result as string;
                    if (type === "profile") {
                        setTempProfileData((prev) => ({ ...prev, profileImage: imageUrl }));
                    } else {
                        setTempProfileData((prev) => ({ ...prev, coverImage: imageUrl }));
                    }
                };
                reader.readAsDataURL(file);
            }
        };
        input.click();
    };

    const handleAddEducation = () => {
        if (newEducation.degree && newEducation.institution) {
            setEducation([...education, { ...newEducation, id: Date.now() }]);
            setNewEducation({
                degree: "",
                institution: "",
                fieldOfStudy: "",
                startDate: "",
                endDate: "",
                current: false,
                description: "",
            });
            setIsAddingEducation(false);
        }
    };

    const handleDeleteEducation = (id: number) => {
        setEducation(education.filter((edu) => edu.id !== id));
    };

    const handleAddExperience = () => {
        if (newExperience.title && newExperience.company) {
            setExperience([...experience, { ...newExperience, id: Date.now() }]);
            setNewExperience({
                title: "",
                company: "",
                location: "",
                startDate: "",
                endDate: "",
                current: false,
                description: "",
            });
            setIsAddingExperience(false);
        }
    };

    const handleDeleteExperience = (id: number) => {
        setExperience(experience.filter((exp) => exp.id !== id));
    };

    const formatDate = (dateString: string) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", { year: "numeric", month: "short" });
    };

    const calculateDuration = (startDate: string, endDate: string, current: boolean) => {
        const start = new Date(startDate);
        const end = current ? new Date() : new Date(endDate);
        const months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth();
        const years = Math.floor(months / 12);
        const remainingMonths = months % 12;

        if (years === 0) return `${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
        if (remainingMonths === 0) return `${years} year${years !== 1 ? 's' : ''}`;
        return `${years} year${years !== 1 ? 's' : ''} ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 py-6 space-y-8">
                {/* Profile Header */}
                <Card className="overflow-hidden">
                    <div className="relative">
                        {/* Cover Image */}
                        <div className="h-48 bg-gradient-to-r from-blue-500 to-blue-600 relative">
                            <img
                                src={tempProfileData.coverImage}
                                alt="Cover"
                                className="w-full h-full object-cover"
                            />
                            {isEditingHeader && (
                                <Button
                                    size="sm"
                                    variant="secondary"
                                    className="absolute top-4 right-4"
                                    onClick={() => handleImageUpload("cover")}
                                >
                                    <Camera className="w-4 h-4 mr-2" />
                                    Change Cover
                                </Button>
                            )}
                        </div>

                        {/* Profile Info Overlay */}
                        <div className="absolute -bottom-16 left-6">
                            <div className="relative">
                                <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
                                    <AvatarImage
                                        src={tempProfileData.profileImage}
                                        alt={tempProfileData.name}
                                    />
                                    <AvatarFallback className="text-2xl">
                                        {tempProfileData.name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")}
                                    </AvatarFallback>
                                </Avatar>
                                {isEditingHeader && (
                                    <Button
                                        size="sm"
                                        className="absolute -bottom-2 -right-2 rounded-full p-2"
                                        onClick={() => handleImageUpload("profile")}
                                    >
                                        <Camera className="w-4 h-4" />
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>

                    <CardContent className="pt-20 pb-6">
                        <div className="flex justify-between items-start">
                            <div className="space-y-2">
                                {isEditingHeader ? (
                                    <div className="space-y-3">
                                        <input
                                            type="text"
                                            value={tempProfileData.name}
                                            onChange={(e) =>
                                                setTempProfileData((prev) => ({
                                                    ...prev,
                                                    name: e.target.value,
                                                }))
                                            }
                                            className="text-2xl font-bold bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-500"
                                        />
                                        <input
                                            type="text"
                                            value={tempProfileData.role}
                                            onChange={(e) =>
                                                setTempProfileData((prev) => ({
                                                    ...prev,
                                                    role: e.target.value,
                                                }))
                                            }
                                            className="text-lg text-gray-600 bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-500"
                                        />
                                    </div>
                                ) : (
                                    <>
                                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                            {profileData.name}
                                        </h1>
                                        <p className="text-lg text-gray-600 dark:text-gray-400">
                                            {profileData.role}
                                        </p>
                                    </>
                                )}

                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <MapPin className="w-4 h-4" />
                                        <span>Tunis, Tunisia</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Calendar className="w-4 h-4" />
                                        <span>Joined March 2024</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                {isEditingHeader ? (
                                    <>
                                        <Button size="sm" onClick={handleSaveHeader}>
                                            <Save className="w-4 h-4 mr-2" />
                                            Save
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={handleCancelHeader}
                                        >
                                            <X className="w-4 h-4 mr-2" />
                                            Cancel
                                        </Button>
                                    </>
                                ) : (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => setIsEditingHeader(true)}
                                    >
                                        <Edit2 className="w-4 h-4 mr-2" />
                                        Edit Header
                                    </Button>
                                )}
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="flex items-center gap-6 mt-6 pt-6 border-t flex-wrap">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-orange-600">3</div>
                                <div className="text-sm text-gray-600">Content Uploaded</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-600">12</div>
                                <div className="text-sm text-gray-600">Courses Completed</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-green-600">5</div>
                                <div className="text-sm text-gray-600">Certificates Earned</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-purple-600">28</div>
                                <div className="text-sm text-gray-600">Days Streak</div>
                            </div>

                            {/* CEM & CDP Points on the right */}
                            <div className="ml-auto flex gap-4">
                                <div className="text-center px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                                    <div className="flex items-center gap-2 justify-center">
                                        <Star className="w-4 h-4 text-blue-600" />
                                        <div className="text-xl font-bold text-blue-600">1,250</div>
                                    </div>
                                    <div className="text-xs text-gray-600 whitespace-nowrap">CEM Points</div>
                                </div>
                                <div className="text-center px-4 py-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                                    <div className="flex items-center gap-2 justify-center">
                                        <Upload className="w-4 h-4 text-purple-600" />
                                        <div className="text-xl font-bold text-purple-600">850</div>
                                    </div>
                                    <div className="text-xs text-gray-600 whitespace-nowrap">CDP Points</div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Profile Sections Grid */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <PersonalInfoSection />
                        <AboutMeSection />

                        {/* Professional Information Section */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Briefcase className="w-5 h-5" />
                                    Professional Information
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-8">
                                {/* Education Section */}
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-lg font-semibold flex items-center gap-2">
                                            <GraduationCap className="w-5 h-5" />
                                            Education
                                        </h3>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => setIsAddingEducation(true)}
                                        >
                                            <Plus className="w-4 h-4 mr-2" />
                                            Add Education
                                        </Button>
                                    </div>

                                    <div className="space-y-4">
                                        {education.map((edu) => (
                                            <div
                                                key={edu.id}
                                                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                            >
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <h4 className="font-semibold text-gray-900 dark:text-white">
                                                            {edu.degree}
                                                        </h4>
                                                        <p className="text-gray-700 dark:text-gray-300">
                                                            {edu.institution}
                                                        </p>
                                                        {edu.fieldOfStudy && (
                                                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                                                {edu.fieldOfStudy}
                                                            </p>
                                                        )}
                                                        {edu.startDate && (
                                                            <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                                                                <Calendar className="w-3 h-3" />
                                                                <span>
                                                                    {formatDate(edu.startDate)} -{" "}
                                                                    {edu.current ? "Present" : formatDate(edu.endDate)}
                                                                </span>
                                                                {edu.startDate && (edu.endDate || edu.current) && (
                                                                    <>
                                                                        <span className="text-gray-400">•</span>
                                                                        <span>
                                                                            {calculateDuration(edu.startDate, edu.endDate, edu.current)}
                                                                        </span>
                                                                    </>
                                                                )}
                                                            </div>
                                                        )}
                                                        {edu.description && (
                                                            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                                                                {edu.description}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() => handleDeleteEducation(edu.id)}
                                                    >
                                                        <Trash2 className="w-4 h-4 text-red-500" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}

                                        {/* Add Education Form */}
                                        {isAddingEducation && (
                                            <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800 space-y-4">
                                                <h4 className="font-semibold">Add Education</h4>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="col-span-2">
                                                        <label className="block text-sm font-medium mb-1">
                                                            Degree *
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={newEducation.degree}
                                                            onChange={(e) =>
                                                                setNewEducation({ ...newEducation, degree: e.target.value })
                                                            }
                                                            className="w-full px-3 py-2 border rounded-md"
                                                            placeholder="e.g., Bachelor of Science"
                                                        />
                                                    </div>
                                                    <div className="col-span-2">
                                                        <label className="block text-sm font-medium mb-1">
                                                            Institution *
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={newEducation.institution}
                                                            onChange={(e) =>
                                                                setNewEducation({ ...newEducation, institution: e.target.value })
                                                            }
                                                            className="w-full px-3 py-2 border rounded-md"
                                                            placeholder="e.g., University Name"
                                                        />
                                                    </div>
                                                    <div className="col-span-2">
                                                        <label className="block text-sm font-medium mb-1">
                                                            Field of Study
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={newEducation.fieldOfStudy}
                                                            onChange={(e) =>
                                                                setNewEducation({ ...newEducation, fieldOfStudy: e.target.value })
                                                            }
                                                            className="w-full px-3 py-2 border rounded-md"
                                                            placeholder="e.g., Computer Science"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium mb-1">
                                                            Start Date
                                                        </label>
                                                        <input
                                                            type="month"
                                                            value={newEducation.startDate}
                                                            onChange={(e) =>
                                                                setNewEducation({ ...newEducation, startDate: e.target.value })
                                                            }
                                                            className="w-full px-3 py-2 border rounded-md"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium mb-1">
                                                            End Date
                                                        </label>
                                                        <input
                                                            type="month"
                                                            value={newEducation.endDate}
                                                            onChange={(e) =>
                                                                setNewEducation({ ...newEducation, endDate: e.target.value })
                                                            }
                                                            className="w-full px-3 py-2 border rounded-md"
                                                            disabled={newEducation.current}
                                                        />
                                                    </div>
                                                    <div className="col-span-2">
                                                        <label className="flex items-center gap-2">
                                                            <input
                                                                type="checkbox"
                                                                checked={newEducation.current}
                                                                onChange={(e) =>
                                                                    setNewEducation({ ...newEducation, current: e.target.checked })
                                                                }
                                                                className="rounded"
                                                            />
                                                            <span className="text-sm font-medium">
                                                                I currently study here
                                                            </span>
                                                        </label>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <label className="block text-sm font-medium mb-1">
                                                            Description
                                                        </label>
                                                        <textarea
                                                            value={newEducation.description}
                                                            onChange={(e) =>
                                                                setNewEducation({ ...newEducation, description: e.target.value })
                                                            }
                                                            className="w-full px-3 py-2 border rounded-md"
                                                            rows={3}
                                                            placeholder="Describe your studies, achievements, etc."
                                                        />
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Button size="sm" onClick={handleAddEducation}>
                                                        <Save className="w-4 h-4 mr-2" />
                                                        Save
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => {
                                                            setIsAddingEducation(false);
                                                            setNewEducation({
                                                                degree: "",
                                                                institution: "",
                                                                fieldOfStudy: "",
                                                                startDate: "",
                                                                endDate: "",
                                                                current: false,
                                                                description: "",
                                                            });
                                                        }}
                                                    >
                                                        <X className="w-4 h-4 mr-2" />
                                                        Cancel
                                                    </Button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Experience Section */}
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-lg font-semibold flex items-center gap-2">
                                            <Briefcase className="w-5 h-5" />
                                            Professional Experience
                                        </h3>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => setIsAddingExperience(true)}
                                        >
                                            <Plus className="w-4 h-4 mr-2" />
                                            Add Experience
                                        </Button>
                                    </div>

                                    <div className="space-y-4">
                                        {experience.map((exp) => (
                                            <div
                                                key={exp.id}
                                                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                            >
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <h4 className="font-semibold text-gray-900 dark:text-white">
                                                            {exp.title}
                                                        </h4>
                                                        <p className="text-gray-700 dark:text-gray-300">
                                                            {exp.company}
                                                        </p>
                                                        {exp.location && (
                                                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                                                {exp.location}
                                                            </p>
                                                        )}
                                                        {exp.startDate && (
                                                            <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                                                                <Calendar className="w-3 h-3" />
                                                                <span>
                                                                    {formatDate(exp.startDate)} -{" "}
                                                                    {exp.current ? "Present" : formatDate(exp.endDate)}
                                                                </span>
                                                                {exp.startDate && (exp.endDate || exp.current) && (
                                                                    <>
                                                                        <span className="text-gray-400">•</span>
                                                                        <span>
                                                                            {calculateDuration(exp.startDate, exp.endDate, exp.current)}
                                                                        </span>
                                                                    </>
                                                                )}
                                                            </div>
                                                        )}
                                                        {exp.description && (
                                                            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                                                                {exp.description}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() => handleDeleteExperience(exp.id)}
                                                    >
                                                        <Trash2 className="w-4 h-4 text-red-500" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}

                                        {/* Add Experience Form */}
                                        {isAddingExperience && (
                                            <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800 space-y-4">
                                                <h4 className="font-semibold">Add Experience</h4>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="col-span-2">
                                                        <label className="block text-sm font-medium mb-1">
                                                            Job Title *
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={newExperience.title}
                                                            onChange={(e) =>
                                                                setNewExperience({ ...newExperience, title: e.target.value })
                                                            }
                                                            className="w-full px-3 py-2 border rounded-md"
                                                            placeholder="e.g., Senior Developer"
                                                        />
                                                    </div>
                                                    <div className="col-span-2">
                                                        <label className="block text-sm font-medium mb-1">
                                                            Company *
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={newExperience.company}
                                                            onChange={(e) =>
                                                                setNewExperience({ ...newExperience, company: e.target.value })
                                                            }
                                                            className="w-full px-3 py-2 border rounded-md"
                                                            placeholder="e.g., Company Name"
                                                        />
                                                    </div>
                                                    <div className="col-span-2">
                                                        <label className="block text-sm font-medium mb-1">
                                                            Location
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={newExperience.location}
                                                            onChange={(e) =>
                                                                setNewExperience({ ...newExperience, location: e.target.value })
                                                            }
                                                            className="w-full px-3 py-2 border rounded-md"
                                                            placeholder="e.g., San Francisco, CA"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium mb-1">
                                                            Start Date
                                                        </label>
                                                        <input
                                                            type="month"
                                                            value={newExperience.startDate}
                                                            onChange={(e) =>
                                                                setNewExperience({ ...newExperience, startDate: e.target.value })
                                                            }
                                                            className="w-full px-3 py-2 border rounded-md"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium mb-1">
                                                            End Date
                                                        </label>
                                                        <input
                                                            type="month"
                                                            value={newExperience.endDate}
                                                            onChange={(e) =>
                                                                setNewExperience({ ...newExperience, endDate: e.target.value })
                                                            }
                                                            className="w-full px-3 py-2 border rounded-md"
                                                            disabled={newExperience.current}
                                                        />
                                                    </div>
                                                    <div className="col-span-2">
                                                        <label className="flex items-center gap-2">
                                                            <input
                                                                type="checkbox"
                                                                checked={newExperience.current}
                                                                onChange={(e) =>
                                                                    setNewExperience({ ...newExperience, current: e.target.checked })
                                                                }
                                                                className="rounded"
                                                            />
                                                            <span className="text-sm font-medium">
                                                                I currently work here
                                                            </span>
                                                        </label>
                                                    </div>
                                                    <div className="col-span-2">
                                                        <label className="block text-sm font-medium mb-1">
                                                            Description
                                                        </label>
                                                        <textarea
                                                            value={newExperience.description}
                                                            onChange={(e) =>
                                                                setNewExperience({ ...newExperience, description: e.target.value })
                                                            }
                                                            className="w-full px-3 py-2 border rounded-md"
                                                            rows={3}
                                                            placeholder="Describe your responsibilities, achievements, etc."
                                                        />
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Button size="sm" onClick={handleAddExperience}>
                                                        <Save className="w-4 h-4 mr-2" />
                                                        Save
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => {
                                                            setIsAddingExperience(false);
                                                            setNewExperience({
                                                                title: "",
                                                                company: "",
                                                                location: "",
                                                                startDate: "",
                                                                endDate: "",
                                                                current: false,
                                                                description: "",
                                                            });
                                                        }}
                                                    >
                                                        <X className="w-4 h-4 mr-2" />
                                                        Cancel
                                                    </Button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* My Courses Section */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <BookOpen className="w-5 h-5" />
                                    My Courses
                                </CardTitle>
                                <CardDescription>
                                    Courses I've uploaded and published on the platform
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {myCourses.map((course) => (
                                    <div
                                        key={course.id}
                                        className="flex gap-4 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                    >
                                        <img
                                            src={course.thumbnail}
                                            alt={course.title}
                                            className="w-24 h-16 object-cover rounded"
                                        />
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-gray-900 dark:text-white">
                                                {course.title}
                                            </h3>
                                            <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="w-3 h-3" />
                                                    {new Date(course.uploadDate).toLocaleDateString()}
                                                </span>
                                                <span>{course.students} students</span>
                                                <Badge variant="secondary" className="text-xs">
                                                    {course.status}
                                                </Badge>
                                            </div>
                                        </div>
                                        <Button size="sm" variant="ghost">
                                            <ExternalLink className="w-4 h-4" />
                                        </Button>
                                    </div>
                                ))}
                                <Button variant="outline" className="w-full">
                                    View All Courses
                                </Button>
                            </CardContent>
                        </Card>

                        {/* My Achievements Section */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <GraduationCap className="w-5 h-5" />
                                    My Achievements
                                </CardTitle>
                                <CardDescription>
                                    Courses I've completed on the platform
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {myAchievements.map((achievement) => (
                                    <div
                                        key={achievement.id}
                                        className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                                    {achievement.title}
                                                    <CheckCircle className="w-4 h-4 text-green-600" />
                                                </h3>
                                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="w-3 h-3" />
                                                        Completed: {new Date(achievement.completedDate).toLocaleDateString()}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="w-3 h-3" />
                                                        {achievement.duration}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-600 mt-1">
                                                    Instructor: {achievement.instructor}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <Button variant="outline" className="w-full" onClick={() => window.location.href = '/certificates'}>
                                    View All Achievements
                                </Button>
                            </CardContent>
                        </Card>

                        <SocialContactSection />
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <ActivityStatsSection />

                        {/* Recent Achievements */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Award className="w-5 h-5" />
                                    Recent Achievements
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                                        <Award className="w-6 h-6 text-yellow-600" />
                                    </div>
                                    <div>
                                        <div className="font-medium">Course Completion Expert</div>
                                        <div className="text-sm text-gray-600">
                                            Completed 10+ courses
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                        <BookOpen className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <div className="font-medium">Learning Streak</div>
                                        <div className="text-sm text-gray-600">7 days in a row</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Skills & Expertise */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Skills & Expertise</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    <Badge variant="secondary">Cardiology</Badge>
                                    <Badge variant="secondary">Emergency Medicine</Badge>
                                    <Badge variant="secondary">Medical Ethics</Badge>
                                    <Badge variant="secondary">Research</Badge>
                                    <Badge variant="secondary">Teaching</Badge>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Interests & Preferences */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Interests & Preferences</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {interests.map((interest, index) => (
                                        <Badge key={index} variant="outline">
                                            {interest}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}