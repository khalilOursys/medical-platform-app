import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { MainContent } from "@/components/MainContent";
import CourseDetailsPage from "./pages/CourseDetailsPage";
import LessonPlayerPage from "./pages/LessonPlayerPage"; // ADD THIS IMPORT
import SignInPage from "./pages/SignInPage";
import CertificatesPage from "./pages/CertificatesPage";
import SettingsPage from "./pages/SettingsPage";
import EventsPage from "./pages/EventsPage";
import EventDetailsPage from "./pages/EventDetailsPage";
import ProfilePage from "./pages/ProfilePage";
import GoalsPage from "./pages/GoalsPage";
import SupportPage from "./pages/SupportPage";
import ExplorePage from "./pages/ExplorePage";
import NotFound from "./pages/NotFound";
import LearningPathPage from "./pages/LearningPathPage";
import UploadContentPage from "./pages/UploadContentPage";
import UploadContent from "./pages/UploadContent";
import SignUpPage from "./pages/SignUpPage";
import UpGradePage from "./pages/UpGradePage";
import WaitingForAccountConfirmation from "./pages/WaitingForAccountConfirmation";
import ContentAnalyticsDashboard from "./pages/ContentAnalyticsDashboard";

const queryClient = new QueryClient();

const App = () => (
    <QueryClientProvider client={queryClient}>
        <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
                <Routes>
                    {/* Auth & Standalone Pages */}
                    <Route path="/ContentAnalyticsDashboard" element={<ContentAnalyticsDashboard />} />
                    <Route path="/WaitingForAccountConfirmation" element={<WaitingForAccountConfirmation />} />
                    <Route path="/UpGradePage" element={<UpGradePage />} />
                    <Route path="/SignUpPage" element={<SignUpPage />} />
                    <Route path="/SignInPage" element={<SignInPage />} />

                    {/* Main App Layout with Sidebar + Header */}
                    <Route path="/" element={<Index />}>
                        {/* Homepage */}
                        <Route index element={<MainContent />} />

                        {/* All other pages with layout */}
                        <Route path="courses/:courseId" element={<CourseDetailsPage />} />

                        {/* ADD THIS NEW ROUTE FOR LESSON PLAYER */}
                        <Route path="courses/:courseId/lesson/:lessonId" element={<LessonPlayerPage />} />

                        <Route path="certificates" element={<CertificatesPage />} />
                        <Route path="settings" element={<SettingsPage />} />
                        <Route path="events" element={<EventsPage />} />
                        <Route path="events/:eventId" element={<EventDetailsPage />} />
                        <Route path="profile" element={<ProfilePage />} />
                        <Route path="goals" element={<GoalsPage />} />
                        <Route path="learning-path" element={<LearningPathPage />} />
                        <Route path="support" element={<SupportPage />} />
                        <Route path="explore" element={<ExplorePage />} />
                        <Route path="upload/add" element={<UploadContentPage />} />
                        <Route path="upload" element={<UploadContent />} />
                    </Route>

                    {/* 404 Catch-all - Keep at the end */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </TooltipProvider>
    </QueryClientProvider>
);

export default App;