
import { useState } from "react";
import { Search, TrendingUp, Users, Star, Sparkles, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

// Mock data for demonstration
const trendingCourses = [
  {
    id: 1,
    title: "Advanced Cardiac Surgery Techniques",
    description: "Latest minimally invasive procedures",
    image: "/placeholder.svg",
    enrollments: 5200,
    rating: 4.8,
    duration: "8 hours",
    specialty: "Cardiology"
  },
  {
    id: 2,
    title: "Pediatric Emergency Medicine",
    description: "Critical care for children",
    image: "/placeholder.svg",
    enrollments: 3800,
    rating: 4.9,
    duration: "6 hours",
    specialty: "Emergency Medicine"
  },
  {
    id: 3,
    title: "Neurological Assessment Updates",
    description: "New diagnostic approaches",
    image: "/placeholder.svg",
    enrollments: 4100,
    rating: 4.7,
    duration: "5 hours",
    specialty: "Neurology"
  }
];

const connectionActivities = [
  {
    id: 1,
    course: "Infectious Disease Management",
    friend: "Dr. Sarah Johnson",
    action: "completed",
    avatar: "/placeholder.svg",
    rating: 5
  },
  {
    id: 2,
    course: "Radiology Interpretation",
    friend: "Dr. Michael Chen",
    action: "enrolled in",
    avatar: "/placeholder.svg"
  },
  {
    id: 3,
    course: "Patient Communication Skills",
    friend: "Dr. Emily Rodriguez",
    action: "rated 5 stars",
    avatar: "/placeholder.svg",
    rating: 5
  }
];

const newReleases = [
  {
    id: 1,
    title: "AI in Medical Diagnosis",
    description: "Machine learning applications",
    publishedAt: "2 days ago",
    duration: "4 hours",
    specialty: "Technology"
  },
  {
    id: 2,
    title: "Telemedicine Best Practices",
    description: "Remote patient care strategies",
    publishedAt: "1 week ago",
    duration: "3 hours",
    specialty: "Digital Health"
  },
  {
    id: 3,
    title: "Genomic Medicine Fundamentals",
    description: "Personalized treatment approaches",
    publishedAt: "3 days ago",
    duration: "6 hours",
    specialty: "Genetics"
  }
];

const specialties = [
  "Cardiology", "Neurology", "Pediatrics", "Emergency Medicine", 
  "Radiology", "Oncology", "Psychiatry", "Dermatology",
  "Orthopedics", "Gastroenterology", "Endocrinology", "Immunology"
];

const editorsPicks = [
  {
    id: 1,
    title: "Evidence-Based Medicine Masterclass",
    description: "Critical analysis of medical literature",
    image: "/placeholder.svg",
    rating: 4.9,
    duration: "12 hours",
    specialty: "Research",
    featured: true
  },
  {
    id: 2,
    title: "Medical Ethics in Modern Practice",
    description: "Ethical dilemmas and decision making",
    image: "/placeholder.svg",
    rating: 4.8,
    duration: "8 hours",
    specialty: "Ethics",
    featured: true
  }
];

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Explore Medical Knowledge
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Discover new courses, trending topics, and expand your medical expertise
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="What would you like to learn today?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 py-3 text-lg"
          />
        </div>

        {/* Trending Now Section */}
        <section>
          <div className="flex items-center mb-6">
            <TrendingUp className="w-6 h-6 text-blue-600 mr-2" />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              Trending Now
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingCourses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary">{course.specialty}</Badge>
                    <div className="flex items-center text-sm text-gray-600">
                      <Star className="w-4 h-4 text-yellow-500 mr-1" />
                      {course.rating}
                    </div>
                  </div>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center text-sm text-gray-600">
                    <span>{course.duration}</span>
                    <span className="text-blue-600 font-medium">
                      {course.enrollments.toLocaleString()}+ enrolled
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* What Your Connections Are Engaging With */}
        <section>
          <div className="flex items-center mb-6">
            <Users className="w-6 h-6 text-green-600 mr-2" />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              What Your Connections Are Learning
            </h2>
          </div>
          <div className="space-y-4">
            {connectionActivities.map((activity) => (
              <Card key={activity.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-blue-600 font-medium text-sm">
                        {activity.friend.split(' ')[1]?.[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 dark:text-gray-200">
                        {activity.friend} {activity.action}{" "}
                        <span className="text-blue-600">{activity.course}</span>
                      </p>
                      {activity.rating && (
                        <div className="flex items-center mt-1">
                          {[...Array(activity.rating)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 text-yellow-500 fill-current" />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* New Releases */}
        <section>
          <div className="flex items-center mb-6">
            <Sparkles className="w-6 h-6 text-purple-600 mr-2" />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              New Releases
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newReleases.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                      NEW
                    </Badge>
                    <span className="text-sm text-gray-500">{course.publishedAt}</span>
                  </div>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center text-sm text-gray-600">
                    <span>{course.duration}</span>
                    <Badge variant="secondary">{course.specialty}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Topics to Explore */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              Explore Specialties
            </h2>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {specialties.map((specialty) => (
              <Button
                key={specialty}
                variant="outline"
                className="h-12 justify-start hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300"
              >
                {specialty}
              </Button>
            ))}
          </div>
        </section>

        {/* Editor's Picks */}
        <section>
          <div className="flex items-center mb-6">
            <Star className="w-6 h-6 text-yellow-600 mr-2" />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              Editor's Picks
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {editorsPicks.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow cursor-pointer border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start mb-2">
                    <Badge className="bg-yellow-500 text-white">
                      ⭐ Editor's Pick
                    </Badge>
                    <div className="flex items-center text-sm text-gray-600">
                      <Star className="w-4 h-4 text-yellow-500 mr-1" />
                      {course.rating}
                    </div>
                  </div>
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center text-sm text-gray-600">
                    <span>{course.duration}</span>
                    <Badge variant="secondary">{course.specialty}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
