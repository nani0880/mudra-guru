import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Users } from "lucide-react";

const danceForms = [
  {
    id: "bharatanatyam",
    name: "Bharatanatyam", 
    description: "Classical dance from Tamil Nadu with precise movements",
    image: "https://plus.unsplash.com/premium_photo-1682096116534-7dc8d83b6d72?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QmhhcmF0YW5hdHlhbSUyMGRhbmNlfGVufDB8fDB8fHww",
    mudras: 24,
    difficulty: "Advanced"
  },
  {
    id: "kathak",
    name: "Kathak",
    description: "North Indian classical dance known for spins and storytelling", 
    image: "https://images.unsplash.com/photo-1511858776089-9fd29d2fa6d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8S2F0aGFrJTIwZGFuY2V8ZW58MHx8MHx8fDA%3",
    mudras: 18,
    difficulty: "Intermediate"
  },
  {
    id: "odissi", 
    name: "Odissi",
    description: "Ancient dance form from Odisha with sculptural poses",
    image: "https://media.istockphoto.com/id/1643476223/photo/bharatanatyam-pose.webp?a=1&b=1&s=612x612&w=0&k=20&c=7-1mBjMYn_9NIu9CiTZzew7s2ZDeyNUxPbn2EcosW64=", 
    mudras: 22,
    difficulty: "Advanced"
  },
  {
    id: "kuchipudi",
    name: "Kuchipudi",
    description: "Andhra Pradesh classical dance with dramatic expressions",
    image: "https://media.istockphoto.com/id/184329009/photo/classical-indian-kuchipudi-dancer.webp?a=1&b=1&s=612x612&w=0&k=20&c=ACu-EX4Xsha_W_Nj_twziOGLJoeBBwo-Nmj3DlSy5us=",
    mudras: 20,
    difficulty: "Intermediate"
  },
  {
    id: "manipuri",
    name: "Manipuri", 
    description: "Graceful dance from Manipur with subtle movements",
    image: "https://images.unsplash.com/photo-1645264090488-a019de493023?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fE1hbmlwdXJpJTIwZGFuY2V8ZW58MHx8MHx8fDA%3D",
    mudras: 15,
    difficulty: "Beginner"
  },
  {
    id: "mohiniyattam",
    name: "Mohiniyattam",
    description: "Kerala's classical dance with feminine grace",
    image: "https://caleidoscope.in/wp-content/uploads/2019/10/Mohiniyattam-Information.jpg", 
    mudras: 19,
    difficulty: "Intermediate"
  }
];

export const PerformerDanceSelection = () => {
  const [selectedForms, setSelectedForms] = useState<string[]>([]);
  const navigate = useNavigate();

  const handleFormToggle = (formId: string) => {
    setSelectedForms(prev => 
      prev.includes(formId) 
        ? prev.filter(id => id !== formId)
        : [...prev, formId]
    );
  };

  const handleContinue = () => {
    if (selectedForms.length > 0) {
      navigate(`/performer/examiner?forms=${selectedForms.join(',')}`);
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
            Select Your Expertise Areas
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the dance forms you'd like to be evaluated on. You can select multiple forms to test your versatility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-8">
          {danceForms.map((form, index) => (
            <Card 
              key={form.id}
              
              className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in ${
                selectedForms.includes(form.id)
                  ? "ring-2 ring-primary shadow-traditional border-primary bg-primary/5" 
                  : "hover:border-primary/50"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => handleFormToggle(form.id)}
            >
              <CardHeader className="text-center pb-4">
                <div className="mb-4 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                  <img
                    src={form.image}
                    alt={form.name}
                    className="w-24 h-24 object-cover rounded-xl mx-auto shadow-md"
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
                  {selectedForms.includes(form.id) && (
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
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="w-3 h-3" />
                    {form.mudras} mudras
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <Button 
            onClick={handleContinue}
            disabled={selectedForms.length === 0}
            className="px-8 py-3 bg-gradient-primary hover:opacity-90 text-primary-foreground shadow-md transition-all duration-200"
            size="lg"
          >
            Start AI Examination ({selectedForms.length} selected)
          </Button>
          
          {selectedForms.length > 0 && (
            <p className="mt-4 text-sm text-muted-foreground">
              Selected: {selectedForms.map(id => danceForms.find(f => f.id === id)?.name).join(', ')}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};