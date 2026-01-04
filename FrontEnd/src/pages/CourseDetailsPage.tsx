import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CourseService } from '@/services/courseService';
import { CourseDetailsPresenter } from '@/presenters/courseDetailsPresenter';
import { CourseHeader } from '@/components/course/CourseHeader';
import { CourseTabs } from '@/components/course/CourseTabs';
import { OverviewContent } from '@/components/course/OverviewContent';
import { CourseContentList } from '@/components/course/CourseContentList';
import { AuthorContent } from '@/components/course/AuthorContent';
import { FAQContent } from '@/components/course/FAQContent';
import { UserRating } from '@/components/course/UserRating';
import { Loader2 } from 'lucide-react';

const CourseDetailsPage = () => {
    const { courseId } = useParams<{ courseId: string }>();
    const navigate = useNavigate();
    const [, forceUpdate] = useState({});
    const presenterRef = useRef<CourseDetailsPresenter | null>(null);

    const updateView = () => {
        forceUpdate({});
    };

    useEffect(() => {
        const courseService = new CourseService();
        presenterRef.current = new CourseDetailsPresenter(courseService, updateView);

        if (courseId) {
            presenterRef.current.init(courseId);
        }
    }, [courseId]);

    const handleLessonClick = (lessonId: string, moduleId: string) => {
        // Navigate to lesson player or video page
        console.log('Starting lesson:', lessonId, 'from module:', moduleId);

        // Option 1: Navigate to a lesson player page
        navigate(`/courses/${courseId}/lesson/${lessonId}`);

        // Option 2: Open in a modal or sidebar
        // setCurrentLesson({ lessonId, moduleId });

        // Option 3: Scroll to video player on the same page
        // For now, we'll just log it
        // alert(`Starting lesson: ${lessonId}\nYou can implement video player navigation here!`);
    };

    const presenter = presenterRef.current;

    if (!presenter) {
        return (
            <main className="flex-1 flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </main>
        );
    }

    if (presenter.loading) {
        return (
            <main className="flex-1 flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                    <p className="text-lg text-gray-600 dark:text-gray-400">Loading course details...</p>
                </div>
            </main>
        );
    }

    if (presenter.errorMessage) {
        return (
            <main className="flex-1 flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
                <div className="flex flex-col items-center gap-4 text-center px-4">
                    <div className="text-xl text-red-600 dark:text-red-400">
                        Error: {presenter.errorMessage}
                    </div>
                    <button
                        onClick={() => navigate('/')}
                        className="text-blue-600 hover:underline dark:text-blue-400"
                    >
                        Go back to home
                    </button>
                </div>
            </main>
        );
    }

    if (!presenter.course) {
        return (
            <main className="flex-1 flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
                <div className="flex flex-col items-center gap-4 text-center px-4">
                    <div className="text-xl text-gray-700 dark:text-gray-300">
                        Course not found
                    </div>
                    <button
                        onClick={() => navigate('/')}
                        className="text-blue-600 hover:underline dark:text-blue-400"
                    >
                        Go back to home
                    </button>
                </div>
            </main>
        );
    }

    const tabs = ['Overview', 'Content', 'Author', 'FAQ'];

    const renderTabContent = () => {
        switch (presenter.currentTab) {
            case 'Overview':
                return (
                    <OverviewContent
                        description={presenter.course.description}
                        whatYoullLearn={presenter.course.whatYoullLearn}
                        xpPoints={presenter.course.xpPoints}
                        certificateAvailable={presenter.course.certificateAvailable}
                    />
                );
            case 'Content':
                return (
                    <CourseContentList
                        modules={presenter.course.modules}
                        courseId={presenter.course.id}
                        onLessonClick={handleLessonClick}
                    />
                );
            case 'Author':
                return <AuthorContent author={presenter.course.author} />;
            case 'FAQ':
                return <FAQContent faqItems={presenter.course.faqItems} />;
            default:
                return null;
        }
    };

    return (
        <main className="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors">
            <div className="max-w-4xl mx-auto">
                <CourseHeader
                    title={presenter.course.title}
                    totalDuration={presenter.course.totalDuration}
                    totalLessons={presenter.course.totalLessons}
                    overallRating={presenter.course.overallRating}
                    totalReviews={presenter.course.totalReviews}
                    onEnrollClick={() => presenter.handleEnrollClick()}
                    onShareClick={() => presenter.handleShareClick()}
                    onDownloadClick={() => presenter.handleDownloadClick()}
                />

                <UserRating onRatingSubmit={(rating) => presenter.handleUserRating(rating)} />

                <CourseTabs
                    tabs={tabs}
                    activeTab={presenter.currentTab}
                    onTabClick={(tabName) => presenter.handleTabChange(tabName)}
                />

                <div className="mt-6">
                    {renderTabContent()}
                </div>
            </div>
        </main>
    );
};

export default CourseDetailsPage;