import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Star, 
  Clock, 
  MapPin, 
  DollarSign, 
  Users, 
  Award,
  MessageCircle,
  Video,
  Calendar,
  Filter,
  Search
} from "lucide-react";
import { MatchingService, Student, Mentor, MatchResult } from "@/services/matchingService";

// Mock data
const mockMentors: Mentor[] = [
  {
    id: "1",
    name: "Dr. Priya Sharma",
    email: "priya@example.com",
    specializations: ["Bharatanatyam", "Odissi"],
    experience: 15,
    hourlyRate: 800,
    rating: 4.9,
    totalStudents: 45,
    bio: "Classical dance expert with 15+ years of experience. Specialized in Bharatanatyam and Odissi. PhD in Dance from Kalakshetra.",
    teachingStyle: ["Visual demonstrations", "Hands-on practice", "Comprehensive approach"],
    availability: {
      weekdays: ["6:00 PM", "7:00 PM", "8:00 PM"],
      weekends: ["10:00 AM", "11:00 AM", "4:00 PM", "5:00 PM"]
    },
    location: "Chennai",
    languages: ["English", "Tamil", "Hindi"],
    certifications: ["Kalakshetra Graduate", "Sangeet Natak Akademi Award"],
    completedSessions: 1200
  },
  {
    id: "2",
    name: "Arjun Patel",
    email: "arjun@example.com",
    specializations: ["Kathak", "Bharatanatyam"],
    experience: 8,
    hourlyRate: 600,
    rating: 4.7,
    totalStudents: 32,
    bio: "Kathak specialist with innovative teaching methods. Trained under renowned gurus in Lucknow and Jaipur gharanas.",
    teachingStyle: ["Rhythm training", "Physical corrections", "Music-based learning"],
    availability: {
      weekdays: ["5:00 PM", "6:00 PM", "7:00 PM"],
      weekends: ["9:00 AM", "10:00 AM", "3:00 PM"]
    },
    location: "Mumbai",
    languages: ["English", "Hindi", "Gujarati"],
    certifications: ["Kathak Kendra Graduate", "Ustad Bismillah Khan Award"],
    completedSessions: 800
  },
  {
    id: "3",
    name: "Sneha Reddy",
    email: "sneha@example.com",
    specializations: ["Kuchipudi", "Bharatanatyam"],
    experience: 12,
    hourlyRate: 700,
    rating: 4.8,
    totalStudents: 38,
    bio: "Kuchipudi exponent with deep knowledge of traditional and contemporary styles. Expert in abhinaya and nritya.",
    teachingStyle: ["Visual demonstrations", "Verbal instructions", "Multi-sensory learning"],
    availability: {
      weekdays: ["6:30 PM", "7:30 PM"],
      weekends: ["11:00 AM", "12:00 PM", "5:00 PM", "6:00 PM"]
    },
    location: "Hyderabad",
    languages: ["English", "Telugu", "Hindi"],
    certifications: ["Kuchipudi Art Academy", "Nritya Kala Pravina"],
    completedSessions: 950
  }
];

const mockStudent: Student = {
  id: "student1",
  name: "Riya Kumar",
  email: "riya@example.com",
  danceForm: "Bharatanatyam",
  level: "Intermediate",
  goals: ["Master advanced mudras", "Improve abhinaya", "Prepare for performances"],
  preferredSchedule: ["Evenings", "Weekends"],
  budget: 700,
  location: "Chennai",
  learningStyle: "Visual",
  experience: 18,
  availability: {
    weekdays: ["6:00 PM", "7:00 PM"],
    weekends: ["10:00 AM", "11:00 AM", "4:00 PM"]
  }
};

export const MentorMatching = () => {
  const [matches, setMatches] = useState<{
    topMatches: MatchResult[];
    budgetFriendly: MatchResult[];
    highlyRated: MatchResult[];
    nearby: MatchResult[];
  } | null>(null);
  const [selectedTab, setSelectedTab] = useState("top");
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const recommendations = MatchingService.getRecommendations(mockStudent, mockMentors);
      setMatches(recommendations);
      setIsLoading(false);
    }, 1500);
  }, []);

  const handleBookSession = (mentor: Mentor) => {
    // Navigate to video session
    navigate(`/video-session/${mentor.id}`);
  };

  const handleMessageMentor = (mentor: Mentor) => {
    // Open messaging interface
    console.log("Messaging mentor:", mentor.name);
  };

  const renderMatchCard = (match: MatchResult) => (
    <Card key={match.mentor.id} className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
              {match.mentor.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <CardTitle className="text-lg">{match.mentor.name}</CardTitle>
              <CardDescription className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                {match.mentor.rating} • {match.mentor.completedSessions} sessions
              </CardDescription>
            </div>
          </div>
          <Badge 
            variant={match.compatibilityScore >= 80 ? "default" : match.compatibilityScore >= 60 ? "secondary" : "outline"}
            className="text-sm"
          >
            {match.compatibilityScore}% match
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-medium mb-2">Specializations</h4>
          <div className="flex flex-wrap gap-2">
            {match.mentor.specializations.map(spec => (
              <Badge key={spec} variant="outline" className="text-xs">
                {spec}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-2">Why this match?</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            {match.reasons.slice(0, 3).map((reason, index) => (
              <li key={index} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                {reason}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-green-500" />
            <span>₹{match.mentor.hourlyRate}/hour</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-blue-500" />
            <span>{match.mentor.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-orange-500" />
            <span>{match.mentor.experience} years exp</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-500" />
            <span>{match.mentor.totalStudents} students</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Compatibility</span>
            <span>{match.compatibilityScore}%</span>
          </div>
          <Progress value={match.compatibilityScore} className="h-2" />
        </div>

        <div className="flex gap-2 pt-2">
          <Button 
            onClick={() => handleBookSession(match.mentor)}
            className="flex-1 bg-gradient-primary hover:opacity-90"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Book Session
          </Button>
          <Button 
            variant="outline" 
            onClick={() => handleMessageMentor(match.mentor)}
          >
            <MessageCircle className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <h2 className="text-xl font-semibold">Finding your perfect mentor...</h2>
            <p className="text-muted-foreground">Analyzing your preferences and matching with available mentors</p>
          </div>
        </div>
      </div>
    );
  }

  if (!matches) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h2 className="text-xl font-semibold">No mentors found</h2>
            <p className="text-muted-foreground">Please try adjusting your preferences</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Find Your Perfect Mentor
          </h1>
          <p className="text-xl text-muted-foreground">
            AI-powered matching to connect you with the ideal dance mentor
          </p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="top">Top Matches</TabsTrigger>
            <TabsTrigger value="budget">Budget Friendly</TabsTrigger>
            <TabsTrigger value="rated">Highly Rated</TabsTrigger>
            <TabsTrigger value="nearby">Nearby</TabsTrigger>
          </TabsList>

          <TabsContent value="top" className="space-y-6">
            <div className="grid gap-6">
              {matches.topMatches.map(renderMatchCard)}
            </div>
          </TabsContent>

          <TabsContent value="budget" className="space-y-6">
            <div className="grid gap-6">
              {matches.budgetFriendly.length > 0 ? (
                matches.budgetFriendly.map(renderMatchCard)
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <DollarSign className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No budget-friendly options</h3>
                    <p className="text-muted-foreground">Try increasing your budget or check other categories</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="rated" className="space-y-6">
            <div className="grid gap-6">
              {matches.highlyRated.map(renderMatchCard)}
            </div>
          </TabsContent>

          <TabsContent value="nearby" className="space-y-6">
            <div className="grid gap-6">
              {matches.nearby.length > 0 ? (
                matches.nearby.map(renderMatchCard)
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No nearby mentors</h3>
                    <p className="text-muted-foreground">Consider online sessions with mentors from other locations</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
