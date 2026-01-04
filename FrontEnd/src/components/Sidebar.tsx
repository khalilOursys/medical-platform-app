import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, User, Compass, Calendar, Upload, Users,
    CheckSquare, Settings, Headphones, Building2, GraduationCap,
    Stethoscope, Heart, LogOut, ChevronLeft, ChevronRight, Award,
    TrendingUp, BarChart3
} from 'lucide-react';
import { Card } from '@/components/ui/card';

// User type definitions
type UserType = 'doctor' | 'student' | 'professor' | 'university' | 'conseil' | 'organisation';

interface SidebarProps {
    userType: UserType;
    userName: string;
    userRole: string;
    userLocation: string;
}

interface NavItem {
    icon: React.ElementType;
    label: string;
    path: string;
    badge?: number;
}

// Navigation items for each user type
const navigationConfig: Record<UserType, NavItem[]> = {
    // Regular users (Doctor, Student, Professor)
    doctor: [
        { icon: LayoutDashboard, label: 'Overview', path: '/' },
        { icon: User, label: 'My Account', path: '/profile' },
        { icon: Stethoscope, label: 'My Goals', path: '/goals' },
        { icon: Compass, label: 'Explore', path: '/explore' },
        { icon: Heart, label: 'Learning Path', path: '/learning-path' },
        { icon: Calendar, label: 'Events/Webinars', path: '/events', badge: 3 },
        { icon: Upload, label: 'Upload Content', path: '/upload' },
        { icon: Award, label: 'Certificates', path: '/certificates' },
        { icon: Headphones, label: 'Support', path: "/support" },
    ],

    student: [
        { icon: LayoutDashboard, label: 'Overview', path: '/overview' },
        { icon: User, label: 'My Account', path: '/account' },
        { icon: Stethoscope, label: 'My Goals', path: '/goals' },
        { icon: Compass, label: 'Explore', path: '/explore' },
        { icon: Heart, label: 'Learning Path', path: '/learning-path' },
        { icon: Calendar, label: 'Events/Webinars', path: '/events', badge: 3 },
        { icon: Upload, label: 'Upload Content', path: '/upload' },
        { icon: Award, label: 'Certificates', path: '/certificates' },
        { icon: Headphones, label: 'Support', path: "/support" },
    ],

    professor: [
        { icon: LayoutDashboard, label: 'Overview', path: '/overview' },
        { icon: User, label: 'My Account', path: '/account' },
        { icon: Stethoscope, label: 'My Goals', path: '/goals' },
        { icon: Compass, label: 'Explore', path: '/explore' },
        { icon: Heart, label: 'Learning Path', path: '/learning-path' },
        { icon: Calendar, label: 'Events/Webinars', path: '/events', badge: 3 },
        { icon: Upload, label: 'Upload Content', path: '/upload' },
        { icon: Award, label: 'Certificates', path: '/certificates' },
        { icon: Headphones, label: 'Support', path: "/support" },
    ],

    // Institutional users
    university: [
        { icon: BarChart3, label: 'Overview', path: '/overview' },
        { icon: User, label: 'My Account', path: '/account' },
        { icon: Compass, label: 'Explore', path: '/explore' },
        { icon: Calendar, label: 'Events/Webinars', path: '/events', badge: 5 },
        { icon: Upload, label: 'Upload Content', path: '/upload' },
        { icon: Users, label: 'My Community', path: '/community' },
        { icon: CheckSquare, label: 'Content Evaluation', path: '/evaluation' },
        { icon: Settings, label: 'Settings', path: '/settings' },
        { icon: Headphones, label: 'Support', path: '/support' },
    ],

    conseil: [
        { icon: BarChart3, label: 'Overview', path: '/overview' },
        { icon: User, label: 'My Account', path: '/account' },
        { icon: Compass, label: 'Explore', path: '/explore' },
        { icon: Calendar, label: 'Events/Webinars', path: '/events', badge: 8 },
        { icon: Upload, label: 'Upload Content', path: '/upload' },
        { icon: Users, label: 'My Community', path: '/community' },
        { icon: CheckSquare, label: 'Content Evaluation', path: '/evaluation', badge: 12 },
        { icon: Settings, label: 'Settings', path: '/settings' },
        { icon: Headphones, label: 'Support', path: '/support' },
    ],

    organisation: [
        { icon: BarChart3, label: 'Overview', path: '/overview' },
        { icon: User, label: 'My Account', path: '/account' },
        { icon: Compass, label: 'Explore', path: '/explore' },
        { icon: Calendar, label: 'Events/Webinars', path: '/events', badge: 15 },
        { icon: Upload, label: 'Upload Content', path: '/upload' },
        { icon: Users, label: 'My Community', path: '/community' },
        { icon: Settings, label: 'Settings', path: '/settings' },
        { icon: Headphones, label: 'Support', path: '/support' },
    ],
};

// User type display names and icons
const userTypeConfig = {
    doctor: { name: 'Healthcare Professional', icon: Stethoscope, color: 'from-blue-500 to-blue-600' },
    student: { name: 'Medical Student', icon: GraduationCap, color: 'from-purple-500 to-purple-600' },
    professor: { name: 'Medical Professor', icon: GraduationCap, color: 'from-indigo-500 to-indigo-600' },
    university: { name: 'University Institution', icon: Building2, color: 'from-emerald-500 to-emerald-600' },
    conseil: { name: "Conseil d'Ordre", icon: CheckSquare, color: 'from-amber-500 to-amber-600' },
    organisation: { name: 'Non-Profit Organization', icon: Award, color: 'from-rose-500 to-rose-600' },
};

export default function Sidebar({ userType, userName, userRole, userLocation }: SidebarProps) {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // 🔧 CHANGE THIS VALUE TO TEST DIFFERENT USER TYPES:
    // Options: 'doctor' | 'student' | 'professor' | 'university' | 'conseil' | 'organisation'
    const TEST_USER_TYPE: UserType = 'doctor'; // <-- Change this to test different sidebars

    // Add fallback to 'doctor' if userType is invalid
    const validUserType = TEST_USER_TYPE && navigationConfig[TEST_USER_TYPE] ? TEST_USER_TYPE : 'doctor';

    const navItems = navigationConfig[validUserType];
    const userConfig = userTypeConfig[validUserType];
    const UserIcon = userConfig.icon;

    const isInstitutional = ['university', 'conseil', 'organisation'].includes(validUserType);

    // Handle logout
    const handleLogout = () => {
        // Add your logout logic here (clear tokens, etc.)
        navigate('/SignInPage');
    };

    return (
        <aside className={`
      ${isCollapsed ? 'w-20' : 'w-64'} 
      bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 
      transition-all duration-300 ease-in-out flex flex-col h-screen
    `}>
            {/* Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between mb-4">
                    {!isCollapsed ? (
                        <div className="flex items-center gap-3">
                            <img
                                src="/src/components/LOGO/Asset 2.svg"
                                alt="MedSun Logo"
                                className="w-28 h-auto logo-container dark:hidden"
                            />
                            <img
                                src="/src/components/LOGO/Asset 3.svg"
                                alt="MedSun Logo"
                                className="w-28 h-auto logo-container hidden dark:block"
                            />
                        </div>
                    ) : null}
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors ${isCollapsed ? 'mx-auto' : ''}`}
                    >
                        {isCollapsed ? (
                            <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        ) : (
                            <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        )}
                    </button>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-2 overflow-y-auto">
                <div className="space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <button
                                key={item.path}
                                onClick={() => navigate(item.path)}
                                className={`
                  w-full flex items-center gap-3 px-3 py-3 rounded-lg
                  transition-all duration-200 group relative
                  ${isActive
                                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                                    }
                `}
                            >
                                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-blue-600 dark:text-blue-400' : ''}`} />
                                {!isCollapsed && (
                                    <>
                                        <span className="font-medium text-sm flex-1 text-left truncate">{item.label}</span>
                                        {item.badge && (
                                            <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full flex-shrink-0">
                                                {item.badge}
                                            </span>
                                        )}
                                    </>
                                )}

                                {isCollapsed && item.badge && (
                                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </nav>

            {/* Institutional Stats - Only for institutional users */}
            {!isCollapsed && isInstitutional && (
                <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                    <Card className="p-4 border-0 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
                        <h4 className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-3 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" />
                            Quick Stats
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <div className="text-xl font-bold text-gray-900 dark:text-white">
                                    {validUserType === 'university' ? '2,450' : validUserType === 'conseil' ? '8,920' : '156'}
                                </div>
                                <div className="text-xs text-gray-600 dark:text-gray-400">
                                    {validUserType === 'university' ? 'Students' : validUserType === 'conseil' ? 'Members' : 'Participants'}
                                </div>
                            </div>
                            <div>
                                <div className="text-xl font-bold text-gray-900 dark:text-white">
                                    {validUserType === 'university' ? '145' : validUserType === 'conseil' ? '342' : '28'}
                                </div>
                                <div className="text-xs text-gray-600 dark:text-gray-400">
                                    {validUserType === 'conseil' ? 'Pending' : 'Active'}
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            )}

            {/* Premium/Upgrade Section - Only for regular users */}
            {!isCollapsed && !isInstitutional && (
                <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                    <Card className="p-4 border-0 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                        <div className="flex items-center gap-2 mb-2">
                            <Award className="w-5 h-5" />
                            <h4 className="font-bold text-sm">Go Premium</h4>
                        </div>
                        <p className="text-xs opacity-90 mb-3">
                            Access advanced courses and CME credits
                        </p>
                        <button
                            className="w-full py-2 px-4 bg-white text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors"
                            onClick={() => navigate('/UpGradePage')}
                        >
                            Upgrade Now
                        </button>
                    </Card>
                </div>
            )}

            {/* Disconnect */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                <button
                    onClick={handleLogout}
                    className={`
          w-full flex items-center gap-3 px-3 py-3 rounded-lg
          text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20
          transition-colors
        `}>
                    <LogOut className="w-5 h-5" />
                    {!isCollapsed && <span className="font-medium text-sm">Disconnect</span>}
                </button>
            </div>
        </aside>
    );
}