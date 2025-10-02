import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Crown } from "lucide-react";

export const RoleSelection = () => {
  const navigate = useNavigate();

  const roles = [
    {
      id: "learner",
      title: "New Learner",
      description: "Start your journey in Indian classical dance with guided lessons and AI mentorship",
      icon: GraduationCap,
      gradient: "from-green-500 to-emerald-600",
      bgColor: "bg-green-50 dark:bg-green-900/20",
      textColor: "text-green-700 dark:text-green-300",
      route: "/learner/dance-forms"
    },
    {
      id: "performer",
      title: "Experienced Performer",
      description: "Test your skills, get AI evaluation, and receive personalized improvement roadmaps",
      icon: Crown,
      gradient: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      textColor: "text-blue-700 dark:text-blue-300",
      route: "/performer/dance-forms"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Choose Your Path
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you're beginning your journey or perfecting your art, we have the right path for you just click on the displayed options.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {roles.map((role, index) => (
            <Card 
              key={role.id}
              className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl group animate-fade-in ${role.bgColor} border-2 hover:border-primary/50`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => navigate(role.route)}
            >
              <CardHeader className="text-center pb-4">
                <div className={`mx-auto w-20 h-20 rounded-full bg-gradient-to-r ${role.gradient} flex items-center justify-center mb-4 group-hover:animate-float shadow-lg`}>
                  <role.icon className="w-10 h-10 text-white" />
                </div>
                <CardTitle className={`text-2xl font-bold ${role.textColor}`}>
                  {role.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="text-center">
                <CardDescription className="text-base leading-relaxed">
                  {role.description}
                </CardDescription>
                
                <div className={`mt-6 inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r ${role.gradient} text-white font-medium transition-all duration-200 group-hover:shadow-lg`}>
                  Get Started
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <p className="text-sm text-muted-foreground">
            You can always switch between modes later in your settings
          </p>
        </div>
      </div>
    </div>
  );
};