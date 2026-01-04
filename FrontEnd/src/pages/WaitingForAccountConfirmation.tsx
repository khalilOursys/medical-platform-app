"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Pin } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const tutorialSteps = [
    {
        id: 1,
        title: "Welcome to Medsun E-Learn",
        description: "While we verify your account, discover how to navigate your dashboard efficiently.",
        image: "/tutorial/intro.svg",
    },
    {
        id: 2,
        title: "Edit Your Profile",
        description: "Add your medical specialty, update your profile photo, and personalize your account.",
        image: "/tutorial/profile.svg",
    },
    {
        id: 3,
        title: "Explore Courses",
        description: "Browse by specialty, filter by trending or editor's picks, and start learning right away.",
        image: "/tutorial/courses.svg",
    },
    {
        id: 4,
        title: "Search Effectively",
        description: "Use the top search bar to quickly find relevant topics and new releases.",
        image: "/tutorial/search.svg",
    },
    {
        id: 5,
        title: "Contact Support",
        description: "If you face issues, send us a ticket directly from your profile page.",
        image: "/tutorial/ticket.svg",
    },
];

export default function WaitingForAccountConfirmation() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % tutorialSteps.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    const step = tutorialSteps[current];

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#0a0a0a] text-white p-4">
            <Card className="relative w-full max-w-4xl bg-[#1a1a1a] border-[#2a2a2a] overflow-hidden rounded-2xl shadow-2xl flex flex-col md:flex-row">

                {/* Left Side — Vertical Step Bullets */}
                <div className="flex flex-col justify-center items-center w-full md:w-16 bg-[#141414] p-4 space-y-3 border-r border-[#2a2a2a]">
                    {tutorialSteps.map((_, index) => (
                        <motion.button
                            key={index}
                            layout
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            className={`cursor-pointer rounded-full transition-all duration-300 ${current === index
                                    ? "bg-white w-2 h-2 shadow-lg shadow-white/50"
                                    : "bg-[#3a3a3a] w-1.5 h-1.5 hover:bg-[#4a4a4a]"
                                }`}
                            onClick={() => setCurrent(index)}
                            aria-label={`Go to step ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Right Side — Tutorial Content */}
                <div className="flex-1 p-8 md:p-12 flex flex-col justify-between relative">

                    {/* Right Side Icon Panel */}
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center space-y-3">
                        <button
                            onClick={() => setCurrent((prev) => (prev - 1 + tutorialSteps.length) % tutorialSteps.length)}
                            className="p-2.5 bg-[#0f0f0f] hover:bg-[#2a2a2a] rounded-full transition-colors border border-[#2a2a2a]"
                            aria-label="Previous step"
                        >
                            <ChevronRight className="w-4 h-4 text-[#888888] hover:text-white -rotate-90" />
                        </button>
                        <button className="p-2.5 bg-[#0f0f0f] hover:bg-[#2a2a2a] rounded-full transition-colors border border-[#2a2a2a]" aria-label="Pin">
                            <Pin className="w-4 h-4 text-[#888888] hover:text-white" />
                        </button>
                        <button
                            onClick={() => setCurrent((prev) => (prev + 1) % tutorialSteps.length)}
                            className="p-2.5 bg-[#0f0f0f] hover:bg-[#2a2a2a] rounded-full transition-colors border border-[#2a2a2a]"
                            aria-label="Next step"
                        >
                            <ChevronRight className="w-4 h-4 text-[#888888] hover:text-white rotate-90" />
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="flex-1"
                        >
                            <CardHeader className="p-0 mb-8">
                                <CardTitle className="text-3xl md:text-4xl font-semibold mb-3 text-white">
                                    {step.title}
                                </CardTitle>
                                <CardDescription className="text-lg text-[#888888] leading-relaxed">
                                    {step.description}
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="p-0 mt-8">
                                <div className="h-64 md:h-80 bg-[#0f0f0f] rounded-xl flex items-center justify-center overflow-hidden border border-[#2a2a2a]">
                                    <img
                                        src={step.image}
                                        alt={step.title}
                                        className="object-contain h-full w-full opacity-80"
                                    />
                                </div>
                            </CardContent>
                        </motion.div>
                    </AnimatePresence>

                    {/* Controls */}
                    <div className="flex justify-end items-center mt-10 pt-6 border-t border-[#2a2a2a] pr-16">
                        <div className="flex gap-3">
                            <Button
                                onClick={() => window.location.href = '/SignInPage'}
                                variant="outline"
                                className="border-[#2a2a2a] text-[#888888] hover:text-white hover:bg-[#2a2a2a] transition-colors"
                            >
                                Skip Tutorial
                            </Button>
                            <Button
                                onClick={() => window.location.href = '/SignInPage'}
                                className="bg-white text-black hover:bg-gray-200 transition-colors font-medium"
                            >
                                Get Started
                            </Button>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
}