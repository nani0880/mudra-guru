import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const danceForms = [
  {
    id: "bharatanatyam",
    name: "Bharatanatyam",
    description: "Classical dance from Tamil Nadu with precise movements and expressions",
    image: "https://plus.unsplash.com/premium_photo-1682096116534-7dc8d83b6d72?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QmhhcmF0YW5hdHlhbSUyMGRhbmNlfGVufDB8fDB8fHww",
    difficulty: "Intermediate",
    duration: "6-8 weeks"
  },
  {
    id: "kathak",
    name: "Kathak",
    description: "North Indian classical dance known for spins and storytelling",
    image: "https://images.unsplash.com/photo-1511858776089-9fd29d2fa6d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8S2F0aGFrJTIwZGFuY2V8ZW58MHx8MHx8fDA%3D",
    difficulty: "Beginner",
    duration: "4-6 weeks"
  },
  {
    id: "odissi",
    name: "Odissi",
    description: "Ancient dance form from Odisha with sculptural poses",
    image: "https://media.istockphoto.com/id/1643476223/photo/bharatanatyam-pose.webp?a=1&b=1&s=612x612&w=0&k=20&c=7-1mBjMYn_9NIu9CiTZzew7s2ZDeyNUxPbn2EcosW64=",
    difficulty: "Advanced",
    duration: "8-10 weeks"
  },
  {
    id: "kuchipudi",
    name: "Kuchipudi",
    description: "Andhra Pradesh classical dance with dramatic expressions",
    image: "https://media.istockphoto.com/id/184329009/photo/classical-indian-kuchipudi-dancer.webp?a=1&b=1&s=612x612&w=0&k=20&c=ACu-EX4Xsha_W_Nj_twziOGLJoeBBwo-Nmj3DlSy5us=",
    difficulty: "Intermediate",
    duration: "6-8 weeks"
  },
  {
    id: "manipuri",
    name: "Manipuri",
    description: "Graceful dance from Manipur with subtle movements",
    image: "https://images.unsplash.com/photo-1645264090488-a019de493023?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fE1hbmlwdXJpJTIwZGFuY2V8ZW58MHx8MHx8fDA%3D",
    difficulty: "Beginner",
    duration: "4-5 weeks"
  },
  {
    id: "mohiniyattam",
    name: "Mohiniyattam",
    description: "Kerala's classical dance with feminine grace",
    image: "https://caleidoscope.in/wp-content/uploads/2019/10/Mohiniyattam-Information.jpg",
    difficulty: "Intermediate",
    duration: "7-9 weeks"
  }
];

export const DanceFormSelection = () => {
  const [selectedForm, setSelectedForm] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleContinue = () => {
    if (selectedForm) {
      navigate(`/learner/mentor-selection?form=${selectedForm}`);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "text-green-600 bg-green-100 dark:bg-green-900/20";
      case "Intermediate": return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20";
      case "Advanced": return "text-red-600 bg-red-100 dark:bg-red-900/20";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Choose Your Dance Form
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select the classical Indian dance form you'd like to learn. Each has its unique style and cultural heritage.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto mb-8">
          {danceForms.map((form, index) => (
            <Card 
              key={form.id}
              className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in ${
                selectedForm === form.id 
                  ? "ring-2 ring-primary shadow-traditional border-primary" 
                  : "hover:border-primary/50"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedForm(form.id)}
            >
              <CardHeader className="text-center pb-4">
                <div className="mb-4 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                  <img
                    src={form.image}
                    alt={form.name}
                    className="w-27 h-28 object-cover rounded-xl mx-auto shadow-md"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget as HTMLImageElement;
                      target.onerror = null;
                      target.src = `https://placehold.co/200x200?text=${encodeURIComponent(form.name)}`;
                    }}
                  />
                </div>
                <CardTitle className="text-xl font-bold flex items-center justify-center gap-2">
                  {form.name}
                  {selectedForm === form.id && (
                    <CheckCircle className="w-5 h-5 text-primary" />
                  )}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <CardDescription className="text-sm leading-relaxed">
                  {form.description}
                </CardDescription>
                
                <div className="flex justify-between items-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(form.difficulty)}`}>
                    {form.difficulty}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {form.duration}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <Button 
            onClick={handleContinue}
            disabled={!selectedForm}
            className="px-8 py-3 bg-gradient-primary hover:opacity-90 text-primary-foreground shadow-md transition-all duration-200"
            size="lg"
          >
            Continue to Mentor Selection
          </Button>
          
          {selectedForm && (
            <p className="mt-4 text-sm text-muted-foreground">
              You've selected {danceForms.find(f => f.id === selectedForm)?.name}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};