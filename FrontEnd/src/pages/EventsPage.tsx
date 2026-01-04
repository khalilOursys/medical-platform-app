
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Calendar, Users, Clock, Award, PlayCircle, Radio } from "lucide-react";

interface Event {
  id: string;
  title: string;
  speaker: string;
  speakerTitle: string;
  date: string;
  time: string;
  duration: string;
  cmeCredits: number;
  tags: string[];
  image: string;
  description: string;
  audienceCount?: number;
  status: 'upcoming' | 'live' | 'completed';
  countdown?: string;
}

const mockEvents: Event[] = [
  {
    id: "1",
    title: "Minimally Invasive Spine Surgery Techniques",
    speaker: "Prof. Dr. Karim Ben Salah",
    speakerTitle: "Neurosurgeon",
    date: "August 15, 2025",
    time: "10:00 AM CET",
    duration: "2 hours",
    cmeCredits: 2.5,
    tags: ["Surgery", "Orthopedics", "Advanced"],
    image: "/placeholder.svg",
    description: "Learn the latest techniques in minimally invasive spine surgery...",
    status: 'upcoming',
    countdown: "Starts in 3 days, 14 hours"
  },
  {
    id: "2",
    title: "Real-Time Diagnosis of Rare Diseases",
    speaker: "Dr. Fatma Said",
    speakerTitle: "Geneticist",
    date: "Today",
    time: "2:00 PM CET",
    duration: "1.5 hours",
    cmeCredits: 1.0,
    tags: ["Diagnostics", "Genetics"],
    image: "/placeholder.svg",
    description: "Interactive session on diagnosing rare genetic conditions...",
    status: 'live',
    audienceCount: 256
  },
  {
    id: "3",
    title: "The Future of AI in Radiology",
    speaker: "Dr. Hassen Zribi",
    speakerTitle: "Radiologist",
    date: "June 28, 2025",
    time: "Completed",
    duration: "1 hour 15 minutes",
    cmeCredits: 1.5,
    tags: ["AI", "Radiology", "Technology"],
    image: "/placeholder.svg",
    description: "Exploring how artificial intelligence is revolutionizing radiology...",
    status: 'completed'
  }
];

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("upcoming");

  const filteredEvents = mockEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    switch (activeTab) {
      case "upcoming":
        return event.status === 'upcoming' && matchesSearch;
      case "live":
        return event.status === 'live' && matchesSearch;
      case "completed":
        return event.status === 'completed' && matchesSearch;
      default:
        return matchesSearch;
    }
  });

  const renderEventCard = (event: Event) => {
    return (
      <Card key={event.id} className="hover:shadow-lg transition-shadow">
        <div className="relative">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-48 object-cover rounded-t-lg"
          />
          {event.status === 'live' && (
            <Badge className="absolute top-2 right-2 bg-red-500 text-white animate-pulse">
              <Radio className="w-3 h-3 mr-1" />
              LIVE NOW
            </Badge>
          )}
          {event.status === 'completed' && (
            <Badge className="absolute top-2 right-2 bg-gray-500 text-white">
              Recorded
            </Badge>
          )}
        </div>
        
        <CardHeader>
          <CardTitle className="text-lg">{event.title}</CardTitle>
          <CardDescription>
            <span className="font-medium">{event.speaker}</span> - {event.speakerTitle}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {event.date}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {event.time}
            </div>
          </div>

          {event.status === 'upcoming' && event.countdown && (
            <div className="text-sm font-medium text-blue-600">
              {event.countdown}
            </div>
          )}

          {event.status === 'live' && event.audienceCount && (
            <div className="flex items-center gap-1 text-sm text-green-600">
              <Users className="w-4 h-4" />
              {event.audienceCount} participants
            </div>
          )}

          <div className="flex items-center gap-1 text-sm">
            <Award className="w-4 h-4 text-yellow-500" />
            {event.cmeCredits} CME Credits
          </div>

          <div className="flex flex-wrap gap-1">
            {event.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex gap-2 pt-2">
            {event.status === 'upcoming' && (
              <>
                <Button className="flex-1">Register Now</Button>
                <Button variant="outline" size="sm">
                  <Calendar className="w-4 h-4" />
                </Button>
              </>
            )}
            
            {event.status === 'live' && (
              <>
                <Button className="flex-1 bg-red-500 hover:bg-red-600">
                  <Radio className="w-4 h-4 mr-2" />
                  Join Live Session
                </Button>
                <Button variant="outline">See Details</Button>
              </>
            )}
            
            {event.status === 'completed' && (
              <>
                <Button className="flex-1">
                  <PlayCircle className="w-4 h-4 mr-2" />
                  Watch Recording
                </Button>
                <Button variant="outline">Download Certificate</Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderEmptyState = (type: string) => {
    const messages = {
      upcoming: {
        title: "No upcoming webinars or events scheduled right now.",
        subtitle: "Check back soon for new opportunities to learn!",
        action: "Explore our on-demand courses"
      },
      live: {
        title: "There are no live sessions happening at this moment.",
        subtitle: "You can browse our upcoming events or watch recorded ones.",
        action: "View Upcoming Events"
      },
      completed: {
        title: "No past events match your current filters.",
        subtitle: "Clear filters or browse other categories.",
        action: "Clear Filters"
      }
    };

    const message = messages[type as keyof typeof messages];

    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {message.title}
          </h3>
          <p className="text-gray-500 mb-6">
            {message.subtitle}
          </p>
          <Button variant="outline">
            {message.action}
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Webinars & Events
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Your gateway to live discussions, expert sessions, and recorded medical education.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search events by title, speaker, or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Event Category Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3 mb-6">
            <TabsTrigger value="upcoming">Coming Soon</TabsTrigger>
            <TabsTrigger value="live">On Live</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          {/* Coming Soon Events */}
          <TabsContent value="upcoming">
            {filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map(renderEventCard)}
              </div>
            ) : (
              renderEmptyState('upcoming')
            )}
          </TabsContent>

          {/* Live Events */}
          <TabsContent value="live">
            {filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map(renderEventCard)}
              </div>
            ) : (
              renderEmptyState('live')
            )}
          </TabsContent>

          {/* Completed Events */}
          <TabsContent value="completed">
            {filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map(renderEventCard)}
              </div>
            ) : (
              renderEmptyState('completed')
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
