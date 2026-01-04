import { Search, Bell, MessageSquare, Sun, Moon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// ==========================================================
// Interface Definitions
// ==========================================================

interface HeaderProps {
    onProfileClick?: () => void;
}

interface Notification {
    id: string;
    title: string;
    time: string;
    unread: boolean;
}

interface Message {
    id: string;
    sender: string;
    message: string;
    time: string;
    unread: boolean;
}

// ==========================================================
// Component
// ==========================================================

export function Header({ onProfileClick }: HeaderProps) {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        // Check localStorage for saved theme preference
        if (typeof window !== "undefined") {
            const savedTheme = localStorage.getItem("theme");
            return savedTheme === "dark";
        }
        return false;
    });

    // Apply theme on initial render and when it changes
    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add("dark");
            document.documentElement.classList.remove("light");
            localStorage.setItem("theme", "dark");
        } else {
            // FIX IS HERE: Ensure we target document.documentElement (the <html> tag)
            document.documentElement.classList.remove("dark");
            document.documentElement.classList.add("light"); // <-- CORRECTED LINE
            localStorage.setItem("theme", "light");
        }
    }, [isDarkMode]);

    // Mock data for notifications
    const notifications: Notification[] = [
        {
            id: "1",
            title: "New course available: Advanced Surgery",
            time: "2h ago",
            unread: true,
        },
        {
            id: "2",
            title: "Assignment due tomorrow",
            time: "4h ago",
            unread: false,
        },
        {
            id: "3",
            title: "Certificate ready for download",
            time: "1d ago",
            unread: true,
        },
    ];

    // Mock data for messages
    const messages: Message[] = [
        {
            id: "1",
            sender: "Dr. Sarah Johnson",
            message: "Great work on the recent case study!",
            time: "1h ago",
            unread: true,
        },
        {
            id: "2",
            sender: "Medical Team",
            message: "Weekly meeting scheduled for Friday",
            time: "3h ago",
            unread: false,
        },
    ];

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
    };

    const unreadNotifications = notifications.filter((n) => n.unread).length;
    const unreadMessages = messages.filter((m) => m.unread).length;

    return (
        <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 flex items-center justify-between transition-colors">

            {/* SECTION DE RECHERCHE AJUSTÉE : LARGEUR FIXE w-[400px] */}
            <div className="relative w-[400px]">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                    placeholder="Search courses, cases, medical content..."
                    className="pl-10 pr-4 py-2 w-full border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
                />
            </div>

            {/* SECTION DES CONTRÔLES ET DU PROFIL */}
            <div className="flex items-center space-x-4">
                <span className="text-gray-700 dark:text-gray-300 font-medium whitespace-nowrap">
                    Welcome Doctor Ameur Essouayed
                </span>

                <button
                    onClick={toggleDarkMode}
                    className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                    aria-label={
                        isDarkMode ? "Switch to light mode" : "Switch to dark mode"
                    }
                >
                    {isDarkMode ? (
                        <Sun className="w-5 h-5" />
                    ) : (
                        <Moon className="w-5 h-5" />
                    )}
                </button>

                {/* Dropdown Menu Messages */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="relative p-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                            <MessageSquare className="w-5 h-5" />
                            {unreadMessages > 0 && (
                                <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full"></span>
                            )}
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        align="end"
                        className="w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg"
                    >
                        <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                                Messages
                            </h3>
                        </div>
                        {messages.length === 0 ? (
                            <div className="px-4 py-6 text-center text-gray-500 dark:text-gray-400">
                                You have no messages
                            </div>
                        ) : (
                            messages.slice(0, 10).map((message) => (
                                <DropdownMenuItem
                                    key={message.id}
                                    className="flex items-start p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                                >
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                                {message.sender}
                                            </p>
                                            <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                                                {message.time}
                                            </span>
                                        </div>
                                        <div className="flex items-center mt-1">
                                            <p className="text-sm text-gray-600 dark:text-gray-300 truncate flex-1">
                                                {message.message}
                                            </p>
                                            {message.unread && (
                                                <span className="w-2 h-2 bg-red-500 rounded-full ml-2 flex-shrink-0"></span>
                                            )}
                                        </div>
                                    </div>
                                </DropdownMenuItem>
                            ))
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* Dropdown Menu Notifications */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="relative p-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                            <Bell className="w-5 h-5" />
                            {unreadNotifications > 0 && (
                                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                            )}
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        align="end"
                        className="w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg"
                    >
                        <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                                Notifications
                            </h3>
                        </div>
                        {notifications.length === 0 ? (
                            <div className="px-4 py-6 text-center text-gray-500 dark:text-gray-400">
                                You have no notifications
                            </div>
                        ) : (
                            notifications.slice(0, 10).map((notification) => (
                                <DropdownMenuItem
                                    key={notification.id}
                                    className="flex items-start p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                                >
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                                                {notification.title}
                                            </p>
                                            <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                                                {notification.time}
                                            </span>
                                        </div>
                                        {notification.unread && (
                                            <div className="flex justify-end mt-1">
                                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                            </div>
                                        )}
                                    </div>
                                </DropdownMenuItem>
                            ))
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* Image de Profil */}
                <img
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=40&h=40&fit=crop&crop=face"
                    alt="Profile"
                    className="w-10 h-10 rounded-full border-2 border-blue-500 cursor-pointer hover:border-blue-600 transition-colors"
                    onClick={onProfileClick}
                />
            </div>
        </header>
    );
}