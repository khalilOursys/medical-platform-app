export interface Course {
    id: string;
    title: string;
    description: string;
    xpPoints: number;
    certificateAvailable: boolean;
    overallRating: number;
    totalReviews: number;
    totalLessons: number;
    totalDuration: string;
    modules: Module[];
    author: Author;
    faqItems: FAQItem[];
    whatYoullLearn: string[];
}

export interface Module {
    id: string;
    title: string;
    duration: string;
    lessons: Lesson[];
}

export interface Lesson {
    id: string;
    title: string;
    duration: string;
    videoUrl?: string; // Changed from 'any' to optional string
    imageUrl?: string; // Changed from 'any' to optional string
    pages?: LessonPage[];
}

export interface LessonPage {
    id: string;
    title: string;
    content: string;
    videoUrl?: string; // Added - some pages have videos
    order?: number;
    completed?: boolean;
}

export interface Author {
    id: string;
    name: string;
    title: string;
    bio: string;
    socialLinks: {
        twitter?: string;
        linkedin?: string;
        website?: string;
    };
}

export interface FAQItem {
    id: string;
    question: string;
    answer: string;
}