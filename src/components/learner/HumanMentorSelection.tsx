import { useMemo, useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, Calendar, Clock, MapPin, Award } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { LoadingState } from "@/components/ui/loading";

const humanMentors = [
  {
    id: "mentor1",
    name: "Priya Nair",
    imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=400&auto=format&fit=crop",
    specialization: ["Bharatanatyam", "Kathak"],
    experience: "15 years",
    rating: 4.9,
    reviews: 127,
    location: "Chennai, India",
    hourlyRate: "₹800",
    availability: "Mon-Fri 6-9 PM IST",
    bio: "Classical dance master with expertise in traditional Bharatanatyam and modern interpretations.",
    achievements: ["Natya Shiromani Award", "Kalaimamani Title"],
    compatibility: 92
  },
  {
    id: "mentor2", 
    name: "Arjun Sharma",
    imageUrl: "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=400&auto=format&fit=crop",
    specialization: ["Kathak", "Kuchipudi"],
    experience: "12 years",
    rating: 4.8,
    reviews: 89,
    location: "Mumbai, India", 
    hourlyRate: "₹600",
    availability: "Tue-Sat 7-10 PM IST",
    bio: "Professional dancer and choreographer specializing in North Indian classical forms.",
    achievements: ["Youth Icon Award", "Cultural Ambassador"],
    compatibility: 85
  },
  {
    id: "mentor3",
    name: "Meera Krishnan",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    specialization: ["Odissi", "Mohiniyattam"],
    experience: "20 years",
    rating: 5.0,
    reviews: 203,
    location: "Bhubaneswar, India",
    hourlyRate: "₹1000", 
    availability: "Mon-Wed 5-8 PM IST",
    bio: "Renowned Odissi performer with deep knowledge of temple dance traditions.",
    achievements: ["Padma Shri Nominee", "Sangeet Natak Akademi Fellow"],
    compatibility: 97
  },
  {
    id: "mentor4",
    name: "Raghav Iyer",
    imageUrl: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop",
    specialization: ["Kathakali"],
    experience: "18 years",
    rating: 4.7,
    reviews: 142,
    location: "Thrissur, India",
    hourlyRate: "₹700",
    availability: "Mon-Sat 6-9 PM IST",
    bio: "Traditional Kathakali artist focusing on expression and storytelling (abhinaya).",
    achievements: ["Kerala Sangeetha Nataka Akademi Award"],
    compatibility: 88
  },
  {
    id: "mentor5",
    name: "Anita Deshpande",
    imageUrl: "https://images.unsplash.com/photo-1541534401786-2077eed87a72?q=80&w=400&auto=format&fit=crop",
    specialization: ["Bharatanatyam"],
    experience: "10 years",
    rating: 4.6,
    reviews: 95,
    location: "Pune, India",
    hourlyRate: "₹500",
    availability: "Wed-Sun 5-8 PM IST",
    bio: "Passionate about technique foundations and stage performance preparation.",
    achievements: ["State Youth Festival Winner"],
    compatibility: 81
  },
  {
    id: "mentor6",
    name: "Farhan Qureshi",
    imageUrl: "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=400&auto=format&fit=crop",
    specialization: ["Kathak"],
    experience: "14 years",
    rating: 4.8,
    reviews: 121,
    location: "Lucknow, India",
    hourlyRate: "₹650",
    availability: "Mon-Fri 7-10 PM IST",
    bio: "Lucknow gharana Kathak specialist with focus on footwork and rhythm (tatkaar).",
    achievements: ["Guru Kelucharan Puraskar (Nominee)"],
    compatibility: 90
  },
  {
    id: "mentor7",
    name: "Leela Menon",
    imageUrl: "https://images.unsplash.com/photo-1529666402206-8cc953f1a58e?q=80&w=400&auto=format&fit=crop",
    specialization: ["Mohiniyattam"],
    experience: "16 years",
    rating: 4.9,
    reviews: 110,
    location: "Kochi, India",
    hourlyRate: "₹750",
    availability: "Tue-Sat 6-9 PM IST",
    bio: "Graceful Mohiniyattam pedagogue emphasizing lasya and fluidity.",
    achievements: ["Kerala Nritya Ratna"],
    compatibility: 93
  },
  {
    id: "mentor8",
    name: "Imphal Devi",
    imageUrl: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop",
    specialization: ["Manipuri"],
    experience: "11 years",
    rating: 4.6,
    reviews: 78,
    location: "Imphal, India",
    hourlyRate: "₹550",
    availability: "Mon-Thu 6-8 PM IST",
    bio: "Specialist in Ras and Pung cholom with focus on devotional aesthetics.",
    achievements: ["Manipur State Kala Award"],
    compatibility: 84
  },
  {
    id: "mentor9",
    name: "Suresh Ghosh",
    imageUrl: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=400&auto=format&fit=crop",
    specialization: ["Odissi", "Bharatanatyam"],
    experience: "13 years",
    rating: 4.7,
    reviews: 101,
    location: "Kolkata, India",
    hourlyRate: "₹680",
    availability: "Fri-Sun 4-8 PM IST",
    bio: "Cross-trained mentor bridging Odissi grace and Bharatanatyam precision.",
    achievements: ["Doordarshan A-Grade Artist"],
    compatibility: 89
  },
  {
    id: "mentor10",
    name: "Sai Tejaswini",
    imageUrl: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=400&auto=format&fit=crop",
    specialization: ["Kuchipudi"],
    experience: "9 years",
    rating: 4.5,
    reviews: 64,
    location: "Vijayawada, India",
    hourlyRate: "₹480",
    availability: "Sat-Sun 10 AM-1 PM IST",
    bio: "Vibrant Kuchipudi coach focusing on jatis and character portrayal.",
    achievements: ["Natya Mayuri Award"],
    compatibility: 80
  },
  {
    id: "mentor11",
    name: "Ritu Saxena",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    specialization: ["Kathak", "Bharatanatyam"],
    experience: "7 years",
    rating: 4.4,
    reviews: 52,
    location: "Jaipur, India",
    hourlyRate: "₹420",
    availability: "Tue-Fri 6-8 PM IST",
    bio: "Beginner-friendly mentor great for fundamentals and posture.",
    achievements: ["District Cultural Laureate"],
    compatibility: 78
  },
  {
    id: "mentor12",
    name: "Bhavana Rao",
    imageUrl: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop",
    specialization: ["Sattriya", "Bharatanatyam"],
    experience: "12 years",
    rating: 4.7,
    reviews: 88,
    location: "Guwahati, India",
    hourlyRate: "₹620",
    availability: "Mon-Wed 6-9 PM IST",
    bio: "Sattriya exponent bringing monastery traditions to contemporary learners.",
    achievements: ["Srimanta Sankaradeva Award (Young Artist)"],
    compatibility: 86
  }
];

export const HumanMentorSelection = () => {
  const [selectedMentor, setSelectedMentor] = useState<string | null>(null);
  const [tab, setTab] = useState("personalized");
  const [maxBudget, setMaxBudget] = useState<number>(700);
  const [minRating, setMinRating] = useState<number>(4.7);
  const [isLoading, setIsLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const selectedForm = searchParams.get("form");

  // Simulate loading mentors
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const mentorsByForm = useMemo(() => humanMentors.filter(mentor => 
    mentor.specialization.some(spec => 
      spec.toLowerCase().includes(selectedForm?.toLowerCase() || "")
    )
  ), [selectedForm]);

  const personalized = useMemo(() => mentorsByForm.slice().sort((a, b) => b.compatibility - a.compatibility), [mentorsByForm]);
  const budgetFriendly = useMemo(() => mentorsByForm
    .filter(m => parseInt(m.hourlyRate.replace(/[^0-9]/g, "")) <= maxBudget)
    .slice()
    .sort((a, b) => parseInt(a.hourlyRate.replace(/[^0-9]/g, "")) - parseInt(b.hourlyRate.replace(/[^0-9]/g, ""))), [mentorsByForm, maxBudget]);
  const bestMatch = useMemo(() => mentorsByForm
    .filter(m => (m.rating || 0) >= minRating)
    .slice()
    .sort((a, b) => (b.rating - a.rating) || (b.compatibility - a.compatibility)), [mentorsByForm, minRating]);

  const handleBookSlot = (mentorId: string) => {
    navigate(`/learner/booking?form=${selectedForm}&mentor=${mentorId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Choose Your Human Mentor
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Learn from experienced masters who can share cultural insights and personalized guidance.
          </p>
          {selectedForm && (
            <Badge variant="secondary" className="mt-4 px-4 py-2 text-sm">
              Dance Form: {selectedForm.charAt(0).toUpperCase() + selectedForm.slice(1)}
            </Badge>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-6 max-w-6xl mx-auto">
            <div className="flex justify-center">
              <div className="animate-pulse text-muted-foreground">Finding the best mentors for you...</div>
            </div>
            <LoadingState type="mentors" count={6} />
          </div>
        ) : (
        <Tabs value={tab} onValueChange={setTab} className="space-y-6 max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="personalized">Personalized</TabsTrigger>
            <TabsTrigger value="budget">Budget-friendly</TabsTrigger>
            <TabsTrigger value="best">Best match</TabsTrigger>
          </TabsList>

          <TabsContent value="personalized">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {personalized.map((mentor, index) => (
            <Card 
              key={mentor.id}
              className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-elegant animate-fade-in ${
                selectedMentor === mentor.id 
                  ? "ring-2 ring-primary shadow-traditional border-primary" 
                  : "hover:border-primary/50"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedMentor(mentor.id)}
            >
              <CardHeader className="text-center pb-4">
                     <div className="mx-auto w-20 h-20 mb-4 animate-float overflow-hidden rounded-full" style={{ animationDelay: `${index * 0.2}s` }}>
                       <img src={mentor.imageUrl} alt={mentor.name} className="w-20 h-20 object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://placehold.co/80x80?text=${encodeURIComponent(mentor.name.split(' ')[0])}`; }} />
                     </div>
                <CardTitle className="text-xl font-bold">
                  {mentor.name}
                </CardTitle>
                <div className="flex items-center justify-center gap-2 text-sm">
                  <Badge variant="secondary">{mentor.compatibility}% match</Badge>
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{mentor.rating}</span>
                  <span className="text-muted-foreground">({mentor.reviews} reviews)</span>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  {mentor.specialization.map(spec => (
                    <Badge key={spec} variant="outline" className="text-xs">
                      {spec}
                    </Badge>
                  ))}
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-primary" />
                    <span>{mentor.experience} experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{mentor.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{mentor.availability}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-border">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-lg font-bold text-primary">{mentor.hourlyRate}/hour</span>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          View Profile
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle className="text-center">
                                 <div className="mb-4 flex justify-center">
                                   <img src={mentor.imageUrl} alt={mentor.name} className="w-24 h-24 rounded-full object-cover" />
                                 </div>
                            {mentor.name}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <p className="text-sm text-muted-foreground">{mentor.bio}</p>
                          <div>
                            <h4 className="font-medium mb-2">Achievements</h4>
                            <ul className="text-sm space-y-1">
                              {mentor.achievements.map(achievement => (
                                <li key={achievement} className="flex items-center gap-2">
                                  <Award className="w-3 h-3 text-primary" />
                                  {achievement}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                  
                  <Button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBookSlot(mentor.id);
                    }}
                    className="w-full bg-gradient-primary hover:opacity-90 text-primary-foreground"
                    size="sm"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Slot
                  </Button>
                </div>
              </CardContent>
            </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="budget">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Max price (₹)</span>
                <Input type="number" value={maxBudget} onChange={(e) => setMaxBudget(parseInt(e.target.value || "0"))} className="w-28 h-8" />
              </div>
              <Badge variant="secondary">Showing {budgetFriendly.length} mentors</Badge>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {budgetFriendly.map((mentor, index) => (
                <Card key={mentor.id} className={`transition-all duration-300 hover:scale-105 hover:shadow-elegant animate-fade-in ${selectedMentor === mentor.id ? "ring-2 ring-primary shadow-traditional border-primary" : "hover:border-primary/50"}`} style={{ animationDelay: `${index * 0.1}s` }} onClick={() => setSelectedMentor(mentor.id)}>
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto w-20 h-20 mb-4 animate-float overflow-hidden rounded-full"><img src={mentor.imageUrl} alt={mentor.name} className="w-20 h-20 object-cover" /></div>
                    <CardTitle className="text-xl font-bold">{mentor.name}</CardTitle>
                    <CardDescription className="text-sm">Best price</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-primary">{mentor.hourlyRate}/hour</span>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{mentor.rating}</span>
                      </div>
                    </div>
                    <Button className="w-full mt-3 bg-gradient-primary" size="sm" onClick={(e) => { e.stopPropagation(); handleBookSlot(mentor.id); }}>Book Slot</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="best">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Min rating</span>
                <Input type="number" step="0.1" value={minRating} onChange={(e) => setMinRating(parseFloat(e.target.value || "0"))} className="w-24 h-8" />
              </div>
              <Badge variant="secondary">Showing {bestMatch.length} mentors</Badge>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bestMatch.map((mentor, index) => (
                <Card key={mentor.id} className={`transition-all duration-300 hover:scale-105 hover:shadow-elegant animate-fade-in ${selectedMentor === mentor.id ? "ring-2 ring-primary shadow-traditional border-primary" : "hover:border-primary/50"}`} style={{ animationDelay: `${index * 0.1}s` }} onClick={() => setSelectedMentor(mentor.id)}>
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto w-20 h-20 mb-4 animate-float overflow-hidden rounded-full"><img src={mentor.imageUrl} alt={mentor.name} className="w-20 h-20 object-cover" /></div>
                    <CardTitle className="text-xl font-bold">{mentor.name}</CardTitle>
                    <CardDescription className="text-sm">Top rated</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-primary">{mentor.hourlyRate}/hour</span>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{mentor.rating}</span>
                      </div>
                    </div>
                    <Button className="w-full mt-3 bg-gradient-primary" size="sm" onClick={(e) => { e.stopPropagation(); handleBookSlot(mentor.id); }}>Book Slot</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
        )}

        <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <Button 
            variant="outline"
            onClick={() => navigate(-1)}
            className="px-6 py-2"
          >
            Back to Mentor Selection
          </Button>
        </div>
      </div>
    </div>
  );
};