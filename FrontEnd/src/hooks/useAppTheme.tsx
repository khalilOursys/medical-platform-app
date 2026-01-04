// src/hooks/useAppTheme.tsx

import { useState, useEffect, useCallback } from "react";

/**
 * Custom hook to manage the application's dark/light theme state globally.
 * It reads/writes to localStorage and controls the 'dark' class on the <html> element.
 */
export function useAppTheme() {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        // Initialize state by checking localStorage for saved theme preference
        if (typeof window !== "undefined") {
            const savedTheme = localStorage.getItem("theme");
            return savedTheme === "dark"; // Your Header component uses 'dark'
        }
        return false;
    });

    // EFFECT: This handles the DOM manipulation and persistence (moved from Header.tsx)
    useEffect(() => {
        const root = document.documentElement;
        if (isDarkMode) {
            root.classList.add("dark");
            root.classList.remove("light");
            localStorage.setItem("theme", "dark");
        } else {
            root.classList.remove("dark");
            root.classList.add("light");
            localStorage.setItem("theme", "light");
        }
    }, [isDarkMode]);

    const toggleDarkMode = useCallback(() => {
        setIsDarkMode(prevMode => !prevMode);
    }, []);

    // Return the state and the toggler so any component can use them
    return { isDarkMode, toggleDarkMode };
}