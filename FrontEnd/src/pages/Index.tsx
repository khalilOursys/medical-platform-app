import { Outlet } from "react-router-dom";
import Sidebar from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";

const Index = () => {
    const isMobile = useIsMobile();

    return (
        <SidebarProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex w-full transition-colors">
                {/* Mobile viewport adjustment */}
                {isMobile && (
                    <style>{`
            @media (max-width: 767px) {
              .mobile-scaled {
                transform: scale(0.9);
                transform-origin: top left;
                width: 111.11%;
                height: 111.11%;
              }
            }
          `}</style>
                )}

                <div className={`flex w-full h-screen ${isMobile ? "mobile-scaled" : ""}`}>
                    {/* Sidebar - Flexible width based on collapsed state */}
                    <Sidebar
                        userType="doctor"
                        userName="Dr. Ameur Essouayed"
                        userRole="Cardiologist"
                        userLocation="Tunis, Tunisia"
                    />

                    {/* Main content area - Will expand to fill remaining space */}
                    <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                        <Header onProfileClick={() => { }} />

                        {/* Content area with Outlet for nested routes */}
                        <div className="flex-1 relative overflow-auto">
                            <Outlet />
                        </div>
                    </div>
                </div>
            </div>
        </SidebarProvider>
    );
};

export default Index;