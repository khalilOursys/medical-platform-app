
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Users, PlayCircle, Download, Calendar, Share2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type EventStatus = 'upcoming' | 'live' | 'completed';

export default function EventDetailsPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [hasWatchedRecording, setHasWatchedRecording] = useState(false);
  const [hasCompletedQuiz, setHasCompletedQuiz] = useState(false);

  // Mock event data (in real app, would fetch based on eventId)
  const event = {
    id: eventId || '1',
    title: "Minimally Invasive Spine Surgery Techniques",
    speaker: "Prof. Dr. Karim Ben Salah",
    speakerTitle: "Neurosurgeon",
    date: "August 15, 2025",
    time: "10:00 AM CET",
    duration: "2 hours",
    participants: 156,
    maxParticipants: 200,
    cmeCredits: 2.5,
    tags: ["Surgery", "Orthopedics", "Advanced"],
    image: "/placeholder.svg",
    status: 'completed' as EventStatus,
    countdown: "Starts in 3 days, 14 hours",
    description: `Join us for an comprehensive exploration of the latest minimally invasive spine surgery techniques. This advanced session will cover cutting-edge approaches to spinal pathologies, featuring live surgical demonstrations and interactive case discussions.

Learning Objectives:
• Master the fundamentals of minimally invasive spine surgery
• Understand patient selection criteria and contraindications
• Review surgical techniques and instrumentation
• Analyze case studies and outcomes
• Discuss complications and management strategies`,
    agenda: [
      { time: "10:00 - 10:15", topic: "Introduction and Overview" },
      { time: "10:15 - 11:00", topic: "Surgical Techniques Demonstration" },
      { time: "11:00 - 11:15", topic: "Break" },
      { time: "11:15 - 11:45", topic: "Case Studies Analysis" },
      { time: "11:45 - 12:00", topic: "Q&A Session" }
    ],
    speakers: [
      {
        name: "Prof. Dr. Karim Ben Salah",
        title: "Neurosurgeon",
        affiliation: "Tunis University Hospital",
        bio: "Prof. Ben Salah is a renowned neurosurgeon with over 15 years of experience in minimally invasive spine surgery. He has published numerous research papers and is a leading expert in the field.",
        image: "/placeholder.svg"
      }
    ],
    resources: [
      { name: "Surgical Techniques Guide", type: "PDF", size: "2.3 MB" },
      { name: "Case Study Collection", type: "PDF", size: "1.8 MB" },
      { name: "Recommended Readings", type: "Link", size: "" }
    ]
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: `Check out this medical webinar: ${event.title}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      // You could show a toast here
    }
  };

  const handleWatchRecording = () => {
    setHasWatchedRecording(true);
    console.log("Starting recording playback...");
  };

  const handleTakeQuiz = () => {
    setHasCompletedQuiz(true);
    console.log("Quiz completed successfully!");
  };

  const canDownloadCertificate = () => {
    return event.status === 'completed' && (hasWatchedRecording || hasCompletedQuiz);
  };

  const renderRatingStars = () => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => setRating(star)}
            className="text-yellow-400 hover:text-yellow-500 transition-colors"
          >
            <Star 
              className={`w-5 h-5 ${star <= rating ? 'fill-current' : ''}`} 
            />
          </button>
        ))}
      </div>
    );
  };

  const getStatusBadge = () => {
    switch (event.status) {
      case 'upcoming':
        return <Badge className="bg-blue-500 text-white">Upcoming</Badge>;
      case 'live':
        return <Badge className="bg-red-500 text-white animate-pulse">Live Now</Badge>;
      case 'completed':
        return <Badge className="bg-green-500 text-white">Completed</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-6">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate('/events')}
          className="mb-6 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Events
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Event Header */}
            <Card>
              <div className="relative">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-64 object-cover rounded-t-lg"
                />
                <div className="absolute top-4 right-4">
                  {getStatusBadge()}
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-2xl font-bold">{event.title}</CardTitle>
                <div className="flex flex-wrap gap-2 mt-2">
                  {event.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400 mt-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{event.date} | {event.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{event.participants} participants</span>
                  </div>
                </div>
                
                {event.countdown && event.status === 'upcoming' && (
                  <div className="text-lg font-medium text-blue-600">
                    {event.countdown}
                  </div>
                )}
              </CardHeader>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About This Event</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="whitespace-pre-line">{event.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* Agenda */}
            <Card>
              <CardHeader>
                <CardTitle>Event Agenda</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {event.agenda.map((item, index) => (
                    <div key={index} className="flex gap-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                      <div className="font-medium text-blue-600 min-w-[100px]">
                        {item.time}
                      </div>
                      <div>{item.topic}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Speakers */}
            <Card>
              <CardHeader>
                <CardTitle>Speakers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {event.speakers.map((speaker, index) => (
                    <div key={index} className="flex gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={speaker.image} alt={speaker.name} />
                        <AvatarFallback>{speaker.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-lg">{speaker.name}</h3>
                        <p className="text-blue-600">{speaker.title}</p>
                        <p className="text-gray-600 text-sm">{speaker.affiliation}</p>
                        <p className="mt-2 text-gray-700 dark:text-gray-300">{speaker.bio}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Resources */}
            {event.status === 'completed' && (
              <Card>
                <CardHeader>
                  <CardTitle>Event Resources</CardTitle>
                  <CardDescription>
                    Download materials and resources from this event
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {event.resources.map((resource, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{resource.name}</div>
                          <div className="text-sm text-gray-600">
                            {resource.type} {resource.size && `• ${resource.size}`}
                          </div>
                        </div>
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quiz Section (for completed events) */}
            {event.status === 'completed' && !hasCompletedQuiz && (
              <Card>
                <CardHeader>
                  <CardTitle>Complete Quiz for Certificate</CardTitle>
                  <CardDescription>
                    Take the quiz to earn your CME certificate for this event.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={handleTakeQuiz} className="w-full">
                    Take Quiz
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Event Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Duration</div>
                  <div className="font-medium">{event.duration}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">CME Credits</div>
                  <div className="font-medium">{event.cmeCredits} Credits</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Participants</div>
                  <div className="font-medium">{event.participants} / {event.maxParticipants}</div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  {event.status === 'upcoming' && (
                    <>
                      <Button className="w-full" size="lg">
                        <Calendar className="w-4 h-4 mr-2" />
                        Register Now
                      </Button>
                      <Button variant="outline" className="w-full">
                        Add to Calendar
                      </Button>
                    </>
                  )}

                  {event.status === 'live' && (
                    <Button className="w-full" size="lg">
                      <PlayCircle className="w-4 h-4 mr-2" />
                      Join Live Session
                    </Button>
                  )}

                  {event.status === 'completed' && (
                    <>
                      <Button className="w-full" size="lg" onClick={handleWatchRecording}>
                        <PlayCircle className="w-4 h-4 mr-2" />
                        Watch Recording
                      </Button>
                      {canDownloadCertificate() && (
                        <Button variant="outline" className="w-full">
                          <Download className="w-4 h-4 mr-2" />
                          Download Certificate
                        </Button>
                      )}
                      {hasWatchedRecording && !hasCompletedQuiz && (
                        <p className="text-sm text-gray-600 text-center">
                          Complete the quiz to earn your certificate
                        </p>
                      )}
                    </>
                  )}

                  <Separator />
                  
                  <Button variant="outline" className="w-full" onClick={handleShare}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Event
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Rating (for completed events) */}
            {event.status === 'completed' && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Rate This Event</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {renderRatingStars()}
                    {rating > 0 && (
                      <Button size="sm" className="w-full">
                        Submit Rating
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
