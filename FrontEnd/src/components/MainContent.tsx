import { ContinueLearning } from "@/components/ContinueLearning";
import { RecommendedCourses } from "@/components/RecommendedCourses";
import { useLocation } from "react-router-dom";

export function MainContent() {
    const location = useLocation();
    const isCoursePage = location.pathname.startsWith("/courses/");
    const isCertificatesPage = location.pathname === "/certificates";
    const isSettingsPage = location.pathname === "/settings";
    const isEventsPage = location.pathname.startsWith("/events");
    const isProfilePage = location.pathname === "/profile";
    const isGoalsPage = location.pathname === "/goals";
    const isLearningPathPage = location.pathname === "/learning-path";
    const isSupportPage = location.pathname === "/support";
    const isExplorePage = location.pathname === "/explore";
    const isUploadContentPage = location.pathname === "/upload";
    const isUploadContent = location.pathname === "/upload/add";

    if (
        isCoursePage ||
        isCertificatesPage ||
        isSettingsPage ||
        isEventsPage ||
        isProfilePage ||
        isGoalsPage ||
        isLearningPathPage ||
        isSupportPage ||
        isExplorePage ||
        isUploadContentPage ||
        isUploadContent
    ) {
        return null; // Don't render main content on these pages
    }

    return (
        <main className="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors">
            {/* Full width container to fill all available space */}
            <div className="w-full">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                        Welcome back, Doctor Ameur! 👩‍⚕️
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Continue your medical education journey and stay updated with the
                        latest healthcare advancements.
                    </p>
                </div>

                <ContinueLearning />
                <RecommendedCourses />
            </div>
        </main>
    );
}