// SidebarLogo.tsx

import React from 'react';
// Import the SAME HOOK used by Header.tsx
import { useAppTheme } from '../hooks/useAppTheme';

// IMPORTANT: Update these paths to where your logo files are
import Asset2 from '../components/LOGO/Asset 2.svg'; // Default/Light Mode Logo
import Asset3 from '../components/LOGO/Asset 3.svg'; // Dark Mode Logo

const SidebarLogo: React.FC = () => {
    // Use the hook to get the current mode state
    const { isDarkMode } = useAppTheme();

    // Select the logo based on the mode
    const logoSrc = isDarkMode ? Asset3 : Asset2;

    return (
        <div className="sidebar-logo-container">
            <img
                src={logoSrc}
                alt={isDarkMode ? "Dark Mode Logo" : "Light Mode Logo"}
                className="sidebar-logo-img"
            />
        </div>
    );
};

export default SidebarLogo;