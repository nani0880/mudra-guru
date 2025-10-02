import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bot, User, Star, Clock, Calendar } from "lucide-react";

export const MentorSelection = () => {
  const [selectedMentor, setSelectedMentor] = useState<"ai" | "human" | null>(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const selectedForm = searchParams.get("form");

  const handleContinue = () => {
    if (selectedMentor === "ai") {
      navigate(`/learner/practice?form=${selectedForm}&mentor=ai`);
    } else if (selectedMentor === "human") {
      navigate(`/learner/human-mentors?form=${selectedForm}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Choose Your Learning Style
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Learn with our AI mentor for instant feedback, or connect with experienced human mentors for personalized guidance.
          </p>
          {selectedForm && (
            <Badge variant="secondary" className="mt-4 px-4 py-2 text-sm">
              Selected: {selectedForm.charAt(0).toUpperCase() + selectedForm.slice(1)}
            </Badge>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* AI Mentor Option */}
          <Card 
            className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in ${
              selectedMentor === "ai" 
                ? "ring-2 ring-primary shadow-traditional border-primary bg-primary/5" 
                : "hover:border-primary/50"
            }`}
            onClick={() => setSelectedMentor("ai")}
          >
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center mb-4 group-hover:animate-float shadow-lg">
                <Bot className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                AI Mentor
              </CardTitle>
              <CardDescription className="text-base">
                Instant feedback and 24/7 availability
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="text-sm">Available 24/7</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-blue-600" />
                  <span className="text-sm">Real-time posture correction</span>
                </div>
                <div className="flex items-center gap-3">
                  <Bot className="w-5 h-5 text-blue-600" />
                  <span className="text-sm">AI-powered movement analysis</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Perfect for self-paced learning and getting immediate feedback on your practice sessions.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Human Mentor Option */}
          <Card 
            className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in ${
              selectedMentor === "human" 
                ? "ring-2 ring-primary shadow-traditional border-primary bg-primary/5" 
                : "hover:border-primary/50"
            }`}
            style={{ animationDelay: "0.1s" }}
            onClick={() => setSelectedMentor("human")}
          >
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center mb-4 group-hover:animate-float shadow-lg">
                <User className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-amber-700 dark:text-amber-300">
                Human Mentor
              </CardTitle>
              <CardDescription className="text-base">
                Personal guidance from expert dancers
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-amber-600" />
                  <span className="text-sm">Scheduled sessions</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-amber-600" />
                  <span className="text-sm">Cultural context & stories</span>
                </div>
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-amber-600" />
                  <span className="text-sm">Personalized teaching approach</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Learn from experienced dancers who can share cultural insights and personalized techniques.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <Button 
            onClick={handleContinue}
            disabled={!selectedMentor}
            className="px-8 py-3 bg-gradient-primary hover:opacity-90 text-primary-foreground shadow-md transition-all duration-200"
            size="lg"
          >
            {selectedMentor === "ai" ? "Start AI Learning" : selectedMentor === "human" ? "Browse Mentors" : "Continue"}
          </Button>
          
          <p className="mt-4 text-sm text-muted-foreground">
            Don't worry - you can switch between AI and human mentors anytime
          </p>
        </div>
      </div>
    </div>
  );
};