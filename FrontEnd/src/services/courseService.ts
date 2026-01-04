import { Course } from '@/types/course';

export class CourseService {
    private baseURL = '/api/courses'; // Change this to your actual API endpoint

    /**
     * Fetch course details by ID
     */
    async getCourseDetails(courseId: string): Promise<Course> {
        try {
            // Simulate API call with mock data
            await new Promise(resolve => setTimeout(resolve, 1000));

            // TODO: Replace with actual API call when backend is ready
            // const response = await fetch(`${this.baseURL}/${courseId}`);
            // if (!response.ok) {
            //   throw new Error('Failed to fetch course');
            // }
            // return await response.json();

            // Mock data - in real app this would be an API call
            const mockCourse: Course = {
                id: courseId,
                title: "Figma from A to Z: Complete Design Course",
                description: "Master Figma and become a professional UI/UX designer. Learn everything from basics to advanced techniques including prototyping, design systems, and collaboration.",
                xpPoints: 250,
                certificateAvailable: true,
                overallRating: 4.8,
                totalReviews: 1247,
                totalLessons: 42,
                totalDuration: "8h 30m",
                modules: [
                    {
                        id: "1",
                        title: "Getting Started with Figma",
                        duration: "45m",
                        lessons: [
                            {
                                id: "1-1",
                                title: "Introduction to Figma",
                                duration: "12m",
                                pages: [
                                    {
                                        id: "1-1-page-1",
                                        title: "Welcome to Figma",
                                        content: "Welcome to this lesson! Figma is a powerful design tool used by professionals worldwide. In this introduction, you'll learn what makes Figma special and why it's become the industry standard for UI/UX design.",
                                        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                                    },
                                    {
                                        id: "1-1-page-2",
                                        title: "Why Choose Figma",
                                        content: "Figma offers real-time collaboration, cloud-based storage, and powerful design features. Unlike traditional design tools, Figma allows teams to work together seamlessly, making it perfect for modern design workflows.",
                                    },
                                    {
                                        id: "1-1-page-3",
                                        title: "Getting Started",
                                        content: "Let's explore the Figma interface and learn about its key features. You'll discover how to navigate the workspace, access tools, and start creating your first designs.",
                                    },
                                    {
                                        id: "1-1-page-4",
                                        title: "Summary",
                                        content: "Congratulations! You've completed the introduction. Now you understand what Figma is, why it's useful, and you're ready to dive deeper into its features in the next lessons.",
                                    }
                                ]
                            },
                            {
                                id: "1-2",
                                title: "Setting up your workspace",
                                duration: "8m",
                                pages: [
                                    {
                                        id: "1-2-page-1",
                                        title: "Creating Your First Project",
                                        content: "Learn how to create and organize your Figma projects effectively. We'll cover best practices for naming conventions, folder structures, and project management.",
                                    },
                                    {
                                        id: "1-2-page-2",
                                        title: "Workspace Settings",
                                        content: "Customize your workspace to match your workflow preferences. Adjust panels, customize shortcuts, and set up your ideal design environment.",
                                    },
                                    {
                                        id: "1-2-page-3",
                                        title: "Tips & Tricks",
                                        content: "Here are some productivity tips to help you work faster in Figma. Learn keyboard shortcuts, quick actions, and time-saving techniques used by professionals.",
                                    },
                                    {
                                        id: "1-2-page-4",
                                        title: "Practice Exercise",
                                        content: "Try setting up your own workspace using what you've learned. Create a new project, organize your files, and customize your workspace settings.",
                                    }
                                ]
                            },
                            {
                                id: "1-3",
                                title: "Understanding the interface",
                                duration: "15m",
                                pages: [
                                    {
                                        id: "1-3-page-1",
                                        title: "Main Interface Overview",
                                        content: "Let's explore the main components of the Figma interface. You'll learn about the toolbar, layers panel, properties panel, and canvas area.",
                                    },
                                    {
                                        id: "1-3-page-2",
                                        title: "Tools Panel",
                                        content: "Understanding the tools panel and what each tool does. We'll cover selection tools, shape tools, text tools, and more.",
                                    },
                                    {
                                        id: "1-3-page-3",
                                        title: "Properties Panel",
                                        content: "Learn how to use the properties panel to modify your designs. Adjust colors, sizes, positions, and apply effects to your elements.",
                                    },
                                    {
                                        id: "1-3-page-4",
                                        title: "Review",
                                        content: "Great job! You now understand the Figma interface and can navigate confidently. You're ready to start creating designs!",
                                    }
                                ]
                            },
                            {
                                id: "1-4",
                                title: "Basic tools overview",
                                duration: "10m",
                                pages: [
                                    {
                                        id: "1-4-page-1",
                                        title: "Selection Tools",
                                        content: "Learn about the different selection tools available in Figma. Master the move tool, frame selection, and direct selection for precise control.",
                                    },
                                    {
                                        id: "1-4-page-2",
                                        title: "Shape Tools",
                                        content: "Discover how to create and manipulate basic shapes. Learn to draw rectangles, circles, lines, and custom shapes with the pen tool.",
                                    },
                                    {
                                        id: "1-4-page-3",
                                        title: "Text Tool",
                                        content: "Master the text tool for adding typography to your designs. Learn about font selection, text properties, and text formatting.",
                                    },
                                    {
                                        id: "1-4-page-4",
                                        title: "Completion",
                                        content: "Excellent! You've learned the basic tools in Figma. Practice using these tools to build your confidence and speed.",
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "2",
                        title: "Design Fundamentals",
                        duration: "2h 15m",
                        lessons: [
                            {
                                id: "2-1",
                                title: "Typography in Figma",
                                duration: "25m",
                                pages: [
                                    {
                                        id: "2-1-page-1",
                                        title: "Introduction to Typography",
                                        content: "Typography is a crucial element of design. Learn the fundamentals of typefaces, fonts, and text hierarchy in digital design.",
                                    },
                                    {
                                        id: "2-1-page-2",
                                        title: "Font Selection",
                                        content: "Discover how to choose the right fonts for your projects. Learn about font pairing, readability, and establishing visual hierarchy.",
                                    },
                                    {
                                        id: "2-1-page-3",
                                        title: "Text Styles",
                                        content: "Master text styles in Figma to maintain consistency across your designs. Create reusable text styles for headings, body text, and more.",
                                    },
                                    {
                                        id: "2-1-page-4",
                                        title: "Typography Best Practices",
                                        content: "Learn professional typography best practices including spacing, alignment, and accessibility considerations.",
                                    }
                                ]
                            },
                            {
                                id: "2-2",
                                title: "Color theory and palettes",
                                duration: "20m",
                                pages: [
                                    {
                                        id: "2-2-page-1",
                                        title: "Color Theory Basics",
                                        content: "Understanding color theory is essential for creating beautiful designs. Learn about color wheels, harmony, and psychology.",
                                    },
                                    {
                                        id: "2-2-page-2",
                                        title: "Creating Color Palettes",
                                        content: "Learn how to create cohesive color palettes for your designs. Discover tools and techniques for choosing complementary colors.",
                                    },
                                    {
                                        id: "2-2-page-3",
                                        title: "Color Styles in Figma",
                                        content: "Set up color styles in Figma to maintain consistency. Learn how to create, organize, and apply color styles across your projects.",
                                    },
                                    {
                                        id: "2-2-page-4",
                                        title: "Accessibility Considerations",
                                        content: "Ensure your color choices are accessible to all users. Learn about contrast ratios and designing for color blindness.",
                                    }
                                ]
                            },
                            {
                                id: "2-3",
                                title: "Layout and spacing",
                                duration: "30m",
                                pages: [
                                    {
                                        id: "2-3-page-1",
                                        title: "Layout Principles",
                                        content: "Master the fundamental principles of layout design including balance, alignment, and visual flow.",
                                    },
                                    {
                                        id: "2-3-page-2",
                                        title: "Grid Systems",
                                        content: "Learn how to use grids to create organized, professional layouts. Set up column grids, baseline grids, and layout grids in Figma.",
                                    },
                                    {
                                        id: "2-3-page-3",
                                        title: "Spacing and Rhythm",
                                        content: "Discover the importance of consistent spacing. Learn about the 8-point grid system and how to create visual rhythm.",
                                    },
                                    {
                                        id: "2-3-page-4",
                                        title: "Responsive Layouts",
                                        content: "Create layouts that work across different screen sizes. Learn about responsive design principles and constraints in Figma.",
                                    }
                                ]
                            },
                            {
                                id: "2-4",
                                title: "Working with components",
                                duration: "40m",
                                pages: [
                                    {
                                        id: "2-4-page-1",
                                        title: "Introduction to Components",
                                        content: "Components are reusable design elements that help maintain consistency. Learn what components are and why they're essential.",
                                    },
                                    {
                                        id: "2-4-page-2",
                                        title: "Creating Components",
                                        content: "Learn how to create your first components in Figma. Turn any design element into a reusable component.",
                                    },
                                    {
                                        id: "2-4-page-3",
                                        title: "Component Variants",
                                        content: "Master component variants to create flexible, multi-state components. Learn about properties and variant management.",
                                    },
                                    {
                                        id: "2-4-page-4",
                                        title: "Component Best Practices",
                                        content: "Learn professional best practices for organizing and naming components. Build a scalable component library.",
                                    }
                                ]
                            },
                            {
                                id: "2-5",
                                title: "Auto-layout mastery",
                                duration: "20m",
                                pages: [
                                    {
                                        id: "2-5-page-1",
                                        title: "What is Auto-layout?",
                                        content: "Auto-layout is Figma's powerful feature for creating responsive designs. Learn how it works and when to use it.",
                                    },
                                    {
                                        id: "2-5-page-2",
                                        title: "Auto-layout Basics",
                                        content: "Master the fundamentals of auto-layout including direction, spacing, and padding. Create your first auto-layout frame.",
                                    },
                                    {
                                        id: "2-5-page-3",
                                        title: "Advanced Techniques",
                                        content: "Explore advanced auto-layout techniques including nested auto-layouts, absolute positioning, and resizing behaviors.",
                                    },
                                    {
                                        id: "2-5-page-4",
                                        title: "Practical Examples",
                                        content: "Apply auto-layout to real-world examples like buttons, cards, navigation bars, and forms. See the power of responsive design.",
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "3",
                        title: "Advanced Techniques",
                        duration: "3h 30m",
                        lessons: [
                            {
                                id: "3-1",
                                title: "Advanced prototyping",
                                duration: "45m",
                                pages: [
                                    {
                                        id: "3-1-page-1",
                                        title: "Prototyping Basics",
                                        content: "Learn the fundamentals of prototyping in Figma. Create interactive prototypes to demonstrate your designs.",
                                    },
                                    {
                                        id: "3-1-page-2",
                                        title: "Interactions and Animations",
                                        content: "Add interactions and animations to bring your prototypes to life. Learn about triggers, actions, and transitions.",
                                    },
                                    {
                                        id: "3-1-page-3",
                                        title: "Advanced Interactions",
                                        content: "Master advanced prototyping features like overlays, scrolling behaviors, and smart animate transitions.",
                                    },
                                    {
                                        id: "3-1-page-4",
                                        title: "Prototype Testing",
                                        content: "Learn how to share and test your prototypes. Gather feedback and iterate on your designs effectively.",
                                    }
                                ]
                            },
                            {
                                id: "3-2",
                                title: "Design systems",
                                duration: "60m",
                                pages: [
                                    {
                                        id: "3-2-page-1",
                                        title: "What are Design Systems?",
                                        content: "Design systems are collections of reusable components and guidelines. Learn why they're crucial for scalable design.",
                                    },
                                    {
                                        id: "3-2-page-2",
                                        title: "Building Your Design System",
                                        content: "Start building your own design system. Learn about component libraries, styles, and documentation.",
                                    },
                                    {
                                        id: "3-2-page-3",
                                        title: "Maintaining Design Systems",
                                        content: "Learn best practices for maintaining and evolving design systems. Version control, updates, and team collaboration.",
                                    },
                                    {
                                        id: "3-2-page-4",
                                        title: "Real-world Examples",
                                        content: "Study successful design systems like Material Design and Apple's Human Interface Guidelines. Apply these principles to your work.",
                                    }
                                ]
                            },
                            {
                                id: "3-3",
                                title: "Collaboration features",
                                duration: "35m",
                                pages: [
                                    {
                                        id: "3-3-page-1",
                                        title: "Team Collaboration",
                                        content: "Figma shines in team collaboration. Learn how to work effectively with designers, developers, and stakeholders.",
                                    },
                                    {
                                        id: "3-3-page-2",
                                        title: "Comments and Feedback",
                                        content: "Use commenting features to give and receive feedback. Learn best practices for design reviews and iteration.",
                                    },
                                    {
                                        id: "3-3-page-3",
                                        title: "Version History",
                                        content: "Master version history to track changes and restore previous versions. Never lose work and maintain design history.",
                                    },
                                    {
                                        id: "3-3-page-4",
                                        title: "Sharing and Permissions",
                                        content: "Learn about sharing settings, permissions, and team libraries. Control access and maintain security.",
                                    }
                                ]
                            },
                            {
                                id: "3-4",
                                title: "Plugins and integrations",
                                duration: "25m",
                                pages: [
                                    {
                                        id: "3-4-page-1",
                                        title: "Introduction to Plugins",
                                        content: "Plugins extend Figma's functionality. Discover the most useful plugins for designers and how to install them.",
                                    },
                                    {
                                        id: "3-4-page-2",
                                        title: "Essential Plugins",
                                        content: "Learn about must-have plugins including Unsplash, Iconify, Content Reel, and Lorem Ipsum generators.",
                                    },
                                    {
                                        id: "3-4-page-3",
                                        title: "Third-party Integrations",
                                        content: "Integrate Figma with other tools in your workflow. Connect with Slack, Jira, Notion, and development tools.",
                                    },
                                    {
                                        id: "3-4-page-4",
                                        title: "Building Your Own Plugins",
                                        content: "Get an introduction to Figma's plugin API. Learn the basics of creating custom plugins for your specific needs.",
                                    }
                                ]
                            },
                            {
                                id: "3-5",
                                title: "Handoff to developers",
                                duration: "45m",
                                pages: [
                                    {
                                        id: "3-5-page-1",
                                        title: "Design to Development",
                                        content: "Learn how to prepare your designs for development. Understand the handoff process and developer needs.",
                                    },
                                    {
                                        id: "3-5-page-2",
                                        title: "Inspect Mode",
                                        content: "Master Figma's inspect mode for developers. Learn how developers extract code, assets, and specifications.",
                                    },
                                    {
                                        id: "3-5-page-3",
                                        title: "Exporting Assets",
                                        content: "Learn best practices for exporting assets. Understand different formats, resolutions, and optimization techniques.",
                                    },
                                    {
                                        id: "3-5-page-4",
                                        title: "Documentation",
                                        content: "Create clear documentation for developers. Include specifications, behavior notes, and design rationale.",
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: "4",
                        title: "Real-World Projects",
                        duration: "2h",
                        lessons: [
                            {
                                id: "4-1",
                                title: "Mobile app design project",
                                duration: "50m",
                                pages: [
                                    {
                                        id: "4-1-page-1",
                                        title: "Project Overview",
                                        content: "In this project, you'll design a complete mobile app from scratch. Learn the process from concept to final design.",
                                    },
                                    {
                                        id: "4-1-page-2",
                                        title: "User Research and Wireframes",
                                        content: "Start with user research and create wireframes. Define user flows and information architecture.",
                                    },
                                    {
                                        id: "4-1-page-3",
                                        title: "High-fidelity Design",
                                        content: "Transform your wireframes into high-fidelity designs. Apply typography, colors, and components.",
                                    },
                                    {
                                        id: "4-1-page-4",
                                        title: "Prototype and Test",
                                        content: "Create an interactive prototype and conduct user testing. Iterate based on feedback to improve your design.",
                                    }
                                ]
                            },
                            {
                                id: "4-2",
                                title: "Web dashboard design",
                                duration: "45m",
                                pages: [
                                    {
                                        id: "4-2-page-1",
                                        title: "Dashboard Requirements",
                                        content: "Design a data-rich dashboard for web. Learn about information hierarchy and data visualization principles.",
                                    },
                                    {
                                        id: "4-2-page-2",
                                        title: "Layout Structure",
                                        content: "Create the layout structure with navigation, content areas, and responsive grid. Plan for different screen sizes.",
                                    },
                                    {
                                        id: "4-2-page-3",
                                        title: "Data Visualization",
                                        content: "Design charts, graphs, and data displays. Learn to present complex information clearly and beautifully.",
                                    },
                                    {
                                        id: "4-2-page-4",
                                        title: "Interactive Elements",
                                        content: "Add interactive elements like filters, modals, and tooltips. Create a functional, user-friendly dashboard.",
                                    }
                                ]
                            },
                            {
                                id: "4-3",
                                title: "Design system creation",
                                duration: "25m",
                                pages: [
                                    {
                                        id: "4-3-page-1",
                                        title: "Planning Your System",
                                        content: "Plan and structure a complete design system. Define your approach, scope, and organization.",
                                    },
                                    {
                                        id: "4-3-page-2",
                                        title: "Building Components",
                                        content: "Build a comprehensive component library. Create buttons, forms, cards, navigation, and more.",
                                    },
                                    {
                                        id: "4-3-page-3",
                                        title: "Documentation",
                                        content: "Document your design system with usage guidelines. Make it easy for teams to adopt and maintain.",
                                    },
                                    {
                                        id: "4-3-page-4",
                                        title: "Course Complete!",
                                        content: "Congratulations! You've completed the Figma course. You now have the skills to create professional designs and design systems. Keep practicing and building your portfolio!",
                                    }
                                ]
                            }
                        ]
                    }
                ],
                author: {
                    id: "author-1",
                    name: "Sarah Johnson",
                    title: "Senior UX Designer at Google",
                    bio: "Sarah is a seasoned UX designer with over 8 years of experience at top tech companies. She has led design teams at Google and has mentored hundreds of designers worldwide. Her passion for teaching and design excellence has helped thousands of students launch successful careers in UX/UI design.",
                    socialLinks: {
                        twitter: "https://twitter.com/sarahdesigns",
                        linkedin: "https://linkedin.com/in/sarahjohnson",
                        website: "https://sarahdesigns.com"
                    }
                },
                faqItems: [
                    {
                        id: "faq-1",
                        question: "Do I need any prior design experience?",
                        answer: "No prior experience is required! This course is designed for complete beginners and will take you from zero to hero in Figma."
                    },
                    {
                        id: "faq-2",
                        question: "How long do I have access to the course?",
                        answer: "You have lifetime access to all course materials, including any future updates and additions."
                    },
                    {
                        id: "faq-3",
                        question: "Will I get a certificate?",
                        answer: "Yes! Upon completion, you'll receive a certificate that you can add to your portfolio and LinkedIn profile."
                    },
                    {
                        id: "faq-4",
                        question: "Is there a money-back guarantee?",
                        answer: "Absolutely! We offer a 30-day money-back guarantee. If you're not satisfied, we'll refund your purchase."
                    },
                    {
                        id: "faq-5",
                        question: "Can I download the course videos?",
                        answer: "Yes, all videos are available for download so you can learn offline at your convenience."
                    },
                    {
                        id: "faq-6",
                        question: "Do you provide support if I get stuck?",
                        answer: "Yes! You'll have access to our community forum and can ask questions directly. Sarah also hosts monthly live Q&A sessions."
                    }
                ],
                whatYoullLearn: [
                    "Master all Figma tools and features from basics to advanced",
                    "Create professional UI/UX designs for web and mobile",
                    "Build comprehensive design systems and component libraries",
                    "Prototype interactive user interfaces with advanced animations",
                    "Collaborate effectively with team members and stakeholders",
                    "Hand off designs to developers with proper specifications",
                    "Apply design principles and best practices in real projects",
                    "Use plugins and integrations to enhance your workflow"
                ]
            };

            return mockCourse;
        } catch (error) {
            console.error('Error fetching course details:', error);
            throw new Error('Failed to load course details. Please try again later.');
        }
    }

    /**
     * Fetch all available courses
     */
    async getAllCourses(): Promise<Course[]> {
        try {
            await new Promise(resolve => setTimeout(resolve, 800));

            // TODO: Replace with actual API call
            // const response = await fetch(this.baseURL);
            // if (!response.ok) throw new Error('Failed to fetch courses');
            // return await response.json();

            // Return mock data - you can expand this with more courses
            const course = await this.getCourseDetails('course-1');
            return [course];
        } catch (error) {
            console.error('Error fetching courses:', error);
            throw new Error('Failed to load courses. Please try again later.');
        }
    }

    /**
     * Search courses by query
     */
    async searchCourses(query: string): Promise<Course[]> {
        try {
            await new Promise(resolve => setTimeout(resolve, 600));

            // TODO: Replace with actual API call
            // const response = await fetch(`${this.baseURL}/search?q=${encodeURIComponent(query)}`);
            // if (!response.ok) throw new Error('Failed to search courses');
            // return await response.json();

            const allCourses = await this.getAllCourses();

            // Simple mock search - filter by title or description
            const lowerQuery = query.toLowerCase();
            return allCourses.filter(course =>
                course.title.toLowerCase().includes(lowerQuery) ||
                course.description.toLowerCase().includes(lowerQuery)
            );
        } catch (error) {
            console.error('Error searching courses:', error);
            throw new Error('Failed to search courses. Please try again later.');
        }
    }

    /**
     * Get courses by author ID
     */
    async getCoursesByAuthor(authorId: string): Promise<Course[]> {
        try {
            await new Promise(resolve => setTimeout(resolve, 700));

            // TODO: Replace with actual API call
            // const response = await fetch(`${this.baseURL}/author/${authorId}`);
            // if (!response.ok) throw new Error('Failed to fetch author courses');
            // return await response.json();

            const allCourses = await this.getAllCourses();
            return allCourses.filter(course => course.author.id === authorId);
        } catch (error) {
            console.error('Error fetching courses by author:', error);
            throw new Error('Failed to load author courses. Please try again later.');
        }
    }

    /**
     * Enroll in a course
     */
    async enrollInCourse(courseId: string, userId: string): Promise<{ success: boolean; message: string }> {
        try {
            await new Promise(resolve => setTimeout(resolve, 500));

            // TODO: Replace with actual API call
            // const response = await fetch(`${this.baseURL}/${courseId}/enroll`, {
            //   method: 'POST',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify({ userId })
            // });
            // if (!response.ok) throw new Error('Failed to enroll');
            // return await response.json();

            // Mock success response
            return {
                success: true,
                message: 'Successfully enrolled in the course!'
            };
        } catch (error) {
            console.error('Error enrolling in course:', error);
            throw new Error('Failed to enroll in course. Please try again later.');
        }
    }
}

// Export a singleton instance for convenience
export const courseService = new CourseService();