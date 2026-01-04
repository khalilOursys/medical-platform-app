import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Star, X, Crown, Zap, Shield, Sparkles, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

// --- Feature Lists ---

const freeFeatures = [
    "Access to all free courses",
    "Basic support (email only / whatsapp)",
    "Community forum access",
    "Remain Updated about the events",
];

const premiumFeatures = [
    "Unlimited course access (ALL content)",
    "Dedicated 24/7 priority support",
    "Personalized learning path creation",
    "Exclusive monthly workshops & events",
    "Offline content download PDFs",
    "High-resolution certificate downloads",
    "Advanced analytics & progress tracking",
];

// Mock UI Components (replace with your actual components)
const MockButton = ({ children, onClick, variant = "default", className = "", disabled = false }) => {
    const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 px-4 py-2 text-sm";

    const variantClasses = {
        default: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
        outline: "border border-gray-300 dark:border-gray-600 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} ${variantClasses[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
        >
            {children}
        </button>
    );
};

const MockCard = ({ children, className = "" }) => (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow ${className}`}>
        {children}
    </div>
);

const MockCardHeader = ({ children, className = "" }) => (
    <div className={`p-6 ${className}`}>
        {children}
    </div>
);

const MockCardTitle = ({ children, className = "" }) => (
    <h3 className={`text-lg font-semibold ${className}`}>
        {children}
    </h3>
);

const MockCardContent = ({ children, className = "" }) => (
    <div className={`p-6 pt-0 ${className}`}>
        {children}
    </div>
);

// --- Component ---

export default function UpgradePage() {
    const navigate = useNavigate();

    const handleUpgrade = () => {
        console.log("Navigating to Premium Checkout...");
        alert("Redirecting to secure payment gateway...");
    };

    const handleReturnHome = () => {
        navigate("/"); // ⚠️ CHANGE THIS PATH - e.g., "/Index", "/dashboard", etc.
    };

    return (
        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors">
            <div className="w-full px-6 py-6">
                <div className="max-w-6xl mx-auto">

                    {/* Header Section with Return Button */}
                    <div className="mb-8">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                                    <Crown className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                                        Unlock Your Full Potential
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Go Premium to remove all limits and accelerate your medical education journey
                                    </p>
                                </div>
                            </div>

                            {/* Return to Home Button - STUNNING DESIGN */}
                            <MockButton
                                onClick={handleReturnHome}
                                className="group relative flex items-center gap-2 px-6 py-3 overflow-hidden bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
                            >
                                {/* Animated gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                {/* Shimmer effect */}
                                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>

                                {/* Icon with animation */}
                                <Home className="w-5 h-5 relative z-10 group-hover:rotate-[-10deg] group-hover:scale-110 transition-all duration-300" />

                                {/* Text */}
                                <span className="relative z-10 whitespace-nowrap">Return to Home</span>

                                {/* Glow effect on hover */}
                                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 blur-xl bg-blue-400 -z-10 transition-opacity duration-300"></div>
                            </MockButton>
                        </div>
                    </div>

                    {/* Benefits Banner */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        <MockCard className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-800">
                            <MockCardContent className="p-6 flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                                    <Zap className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-gray-100">Unlimited Access</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">All courses & content</p>
                                </div>
                            </MockCardContent>
                        </MockCard>

                        <MockCard className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-800">
                            <MockCardContent className="p-6 flex items-center gap-4">
                                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                                    <Shield className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-gray-100">Priority Support</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">24/7 assistance</p>
                                </div>
                            </MockCardContent>
                        </MockCard>

                        <MockCard className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800">
                            <MockCardContent className="p-6 flex items-center gap-4">
                                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                                    <Sparkles className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-gray-100">Exclusive Events</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Workshops & webinars</p>
                                </div>
                            </MockCardContent>
                        </MockCard>
                    </div>

                    {/* Pricing Comparison */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                        {/* Free Plan */}
                        <MockCard className="h-full flex flex-col border border-gray-200 dark:border-gray-700">
                            <MockCardHeader className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                                <div className="flex items-center justify-between mb-2">
                                    <MockCardTitle className="text-xl font-bold text-gray-800 dark:text-gray-100">
                                        Standard
                                    </MockCardTitle>
                                    <div className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300">
                                        Free
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Start your medical education journey
                                </p>
                            </MockCardHeader>

                            <MockCardContent className="flex-1 p-6">
                                <div className="mb-6">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-extrabold text-gray-900 dark:text-gray-50">$0</span>
                                        <span className="text-gray-500 dark:text-gray-400">/ month</span>
                                    </div>
                                </div>

                                <ul className="space-y-3 mb-6">
                                    {freeFeatures.map((feature, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                                        </li>
                                    ))}
                                    <li className="flex items-start gap-3 opacity-50">
                                        <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                        <span className="text-sm text-gray-700 dark:text-gray-300 line-through">
                                            Offline content & downloads
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-3 opacity-50">
                                        <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                        <span className="text-sm text-gray-700 dark:text-gray-300 line-through">
                                            Priority support
                                        </span>
                                    </li>
                                </ul>

                                <MockButton
                                    variant="outline"
                                    className="w-full"
                                    disabled
                                >
                                    Current Plan
                                </MockButton>
                            </MockCardContent>
                        </MockCard>

                        {/* Premium Plan - Highlighted */}
                        <MockCard className="lg:col-span-2 relative border-2 border-blue-500 dark:border-blue-400 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">

                            {/* Best Value Badge */}
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                                <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1.5 rounded-full shadow-lg">
                                    <Star className="w-4 h-4" fill="white" />
                                    <span className="font-bold text-sm uppercase">Best Value</span>
                                </div>
                            </div>

                            <MockCardHeader className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-t-lg pt-8">
                                <div className="flex items-center gap-3 mb-2">
                                    <Crown className="w-8 h-8 text-yellow-300" />
                                    <MockCardTitle className="text-2xl font-extrabold text-white">
                                        E-Learn Premium
                                    </MockCardTitle>
                                </div>
                                <p className="text-blue-100">
                                    Everything you need to master your medical field, faster and without limits
                                </p>
                            </MockCardHeader>

                            <MockCardContent className="p-8">
                                {/* Pricing */}
                                <div className="flex items-end gap-2 mb-8">
                                    <span className="text-5xl font-extrabold text-gray-900 dark:text-gray-50">$19</span>
                                    <span className="text-xl text-gray-500 dark:text-gray-400 mb-1">/ month</span>
                                    <span className="ml-auto px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium">
                                        Save 40%
                                    </span>
                                </div>

                                {/* Features Grid */}
                                <div className="grid md:grid-cols-2 gap-4 mb-8">
                                    {premiumFeatures.map((feature, index) => (
                                        <div key={index} className="flex items-start gap-3">
                                            <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <Check className="w-3 h-3 text-white" />
                                            </div>
                                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                                                {feature}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                {/* CTA Section */}
                                <div className="space-y-4">
                                    <MockButton
                                        onClick={handleUpgrade}
                                        className="w-full h-12 text-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg"
                                    >
                                        <Crown className="w-5 h-5 mr-2" />
                                        Upgrade to Premium Now
                                    </MockButton>

                                    <div className="text-center space-y-2">
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            🎉 <strong>Limited Time Offer:</strong> Get 2 months free with annual billing
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-500">
                                            Billed monthly • Cancel anytime • 14-day money-back guarantee
                                        </p>
                                    </div>
                                </div>

                                {/* Trust Badges */}
                                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center justify-center gap-8 text-xs text-gray-500 dark:text-gray-400">
                                        <div className="flex items-center gap-2">
                                            <Shield className="w-4 h-4 text-green-500" />
                                            <span>Secure Payment</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Check className="w-4 h-4 text-green-500" />
                                            <span>No Hidden Fees</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Star className="w-4 h-4 text-yellow-500" />
                                            <span>Trusted by 50K+ Doctors</span>
                                        </div>
                                    </div>
                                </div>
                            </MockCardContent>
                        </MockCard>
                    </div>

                    {/* FAQ / Additional Info */}
                    <MockCard className="mt-8">
                        <MockCardHeader>
                            <MockCardTitle className="text-xl font-bold text-gray-800 dark:text-gray-100">
                                Why Go Premium?
                            </MockCardTitle>
                        </MockCardHeader>
                        <MockCardContent>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                        📚 Complete Access
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Access our entire library of 500+ medical courses, case studies, and exclusive webinars.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                        🎯 Personalized Learning
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        AI-powered recommendations and custom learning paths tailored to your specialty and goals.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                        🏆 Career Growth
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Earn CME credits faster and get priority access to certification programs.
                                    </p>
                                </div>
                            </div>
                        </MockCardContent>
                    </MockCard>
                </div>
            </div>
        </div>
    );
}