import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Camera, BookOpen, Award } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Camera,
      title: "AI-Powered Recognition",
      description: "Real-time mudra detection using advanced computer vision"
    },
    {
      icon: Users,
      title: "Expert Mentors",
      description: "Learn from experienced classical dance performers"
    },
    {
      icon: BookOpen,
      title: "Cultural Heritage",
      description: "Explore the rich traditions of Indian classical dance"
    },
    {
      icon: Award,
      title: "Skill Assessment",
      description: "Track your progress with detailed performance analytics"
    }
  ];

  const galleryImages = [
    { src: "https://images.unsplash.com/photo-1740456952709-7bf505a09b8a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fEJoYXJhdGFuYXR5YW0lMjBkYW5jZXxlbnwwfHwwfHx8MA%3D%3D", alt: "Bharatanatyam dance" },
    { src: "https://images.unsplash.com/photo-1511858776089-9fd29d2fa6d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8S2F0aGFrJTIwZGFuY2V8ZW58MHx8MHx8fDA%3D", alt: "Kathak dance" },
    { src: "https://media.istockphoto.com/id/2167735931/photo/kathakali-dancer-performing-against-black-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=SxKmX4tc8-SpURvBW9POWuNptTW1BRCJJl2lZ_BGJ2g=", alt: "Kathakali dance" },
    { src: "https://media.istockphoto.com/id/155392786/photo/classical-indian-kuchipudi-dancer.webp?a=1&b=1&s=612x612&w=0&k=20&c=D5Ndtm4cvw3Tr_oWRWaZBo10psO_8CHGhxFygqGHsY8=", alt: "Kuchipudi dance" },
    { src: "https://media.istockphoto.com/id/171159020/photo/dancer.webp?a=1&b=1&s=612x612&w=0&k=20&c=g5-KQWxFdvuwty799YpA0VbPmI6kxMh33_1tmUcMc_k=", alt: "Odissi dance" },
    { src: "https://media.istockphoto.com/id/1652330199/photo/beautiful-sattriya-dancer-in-various-poses.webp?a=1&b=1&s=612x612&w=0&k=20&c=7oS1fb5tRrRzRukasevrTGv2BzhJYy-Pe73hn1mZXsw=", alt: "Manipuri dance" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent inline-block" style={{ backgroundImage: 'var(--gradient-primary)' }}>
            Bharatiya Natya
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-secondary">
            Mudra Recognition
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Master the art of Indian classical dance mudras with AI-powered guidance and expert mentorship
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={() => navigate("/signup")}
              className="px-8 py-4 text-lg bg-gradient-primary hover:opacity-90 text-primary-foreground shadow-traditional transition-all duration-200"
              size="lg"
            >
              Start Learning
            </Button>
            <Button 
              onClick={() => navigate("/login")}
              variant="outline"
              className="px-8 py-4 text-lg border-primary text-primary hover:bg-primary/5"
              size="lg"
            >
              Sign In
            </Button>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground mb-3">Are you a dance mentor?</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button 
                onClick={() => navigate("/mentor/signup")}
                variant="outline"
                className="px-6 py-3 text-sm border-primary text-primary hover:bg-primary/5"
              >
                Become a Mentor
              </Button>
              <Button 
                onClick={() => navigate("/mentor/login")}
                variant="ghost"
                className="px-6 py-3 text-sm text-muted-foreground hover:text-primary"
              >
                Mentor Login
              </Button>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="text-center hover:scale-105 transition-all duration-300 animate-fade-in shadow-md hover:shadow-xl"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-4">
                <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4 shadow-gold">
                  <feature.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Traditional Dance Forms Preview */}
        <div className="text-center animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-foreground">
            Explore Classical Dance Forms
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-24 sm:h-28 md:h-32 object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget as HTMLImageElement;
                    target.onerror = null;
                    target.src = `https://placehold.co/600x400?text=${encodeURIComponent(img.alt)}`;
                  }}
                />
              </div>
            ))}
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From Bharatanatyam to Mohiniyattam, discover the beauty and precision of India's classical dance traditions
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
