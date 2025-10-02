import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, Target, Calendar, Award, Home } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export const ResultsAndRoadmap = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Parse the examination data
  const data = JSON.parse(decodeURIComponent(searchParams.get("data") || "{}"));
  const { scores, selectedForms, totalMudras, averageScore } = data;

  // Process data for charts
  const scoreEntries = Object.entries(scores);
  const chartData = scoreEntries.map(([mudraId, score]) => ({
    name: mudraId.charAt(0).toUpperCase() + mudraId.slice(1),
    score: score as number
  }));

  const strengths = scoreEntries.filter(([_, score]) => (score as number) > 70);
  const weaknesses = scoreEntries.filter(([_, score]) => (score as number) <= 70);

  // Performance categories
  const performanceData = [
    { name: "Excellent (80-100%)", value: scoreEntries.filter(([_, s]) => (s as number) >= 80).length, color: "#22c55e" },
    { name: "Good (60-79%)", value: scoreEntries.filter(([_, s]) => (s as number) >= 60 && (s as number) < 80).length, color: "#eab308" },
    { name: "Needs Work (<60%)", value: scoreEntries.filter(([_, s]) => (s as number) < 60).length, color: "#ef4444" }
  ];

  // Generate roadmap
  const roadmap = [
    {
      week: "Week 1-2",
      focus: "Foundation Strengthening",
      mudras: weaknesses.slice(0, 2).map(([mudra]) => mudra),
      goal: "Master basic hand positions and alignment"
    },
    {
      week: "Week 3-4", 
      focus: "Precision Training",
      mudras: weaknesses.slice(2, 4).map(([mudra]) => mudra),
      goal: "Improve accuracy and consistency"
    },
    {
      week: "Week 5-6",
      focus: "Advanced Techniques",
      mudras: strengths.slice(0, 2).map(([mudra]) => mudra),
      goal: "Refine and perfect strong mudras"
    },
    {
      week: "Week 7-8",
      focus: "Performance Integration", 
      mudras: ["All practiced mudras"],
      goal: "Seamless transitions and storytelling"
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600"; 
    return "text-red-600";
  };

  const getPerformanceLevel = () => {
    if (averageScore >= 80) return { level: "Expert", color: "text-green-600", description: "Outstanding performance!" };
    if (averageScore >= 60) return { level: "Intermediate", color: "text-yellow-600", description: "Good foundation, room for growth" };
    return { level: "Beginner", color: "text-red-600", description: "Focus on fundamentals" };
  };

  const performance = getPerformanceLevel();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="text-6xl mb-4">🏆</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Examination Results
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your performance analysis and personalized learning roadmap
          </p>
        </div>

        {/* Overall Score */}
        <Card className="max-w-4xl mx-auto mb-8 animate-fade-in">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">Overall Performance</CardTitle>
            <CardDescription>Based on {totalMudras} mudras across {selectedForms.length} dance forms</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-4">
              <div className={`text-6xl font-bold ${performance.color}`}>
                {Math.round(averageScore)}%
              </div>
              <div>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  {performance.level} Level
                </Badge>
                <p className="text-muted-foreground mt-2">{performance.description}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Performance Distribution */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-center">Performance Distribution</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={performanceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {performanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2">
                  {performanceData.map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span>{item.name}: {item.value} mudras</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Score Chart */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-center">Individual Scores</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-8">
          {/* Strengths */}
          <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-600">
                <TrendingUp className="w-5 h-5" />
                Strengths
              </CardTitle>
              <CardDescription>Mudras you've mastered well</CardDescription>
            </CardHeader>
            <CardContent>
              {strengths.length > 0 ? (
                <div className="space-y-3">
                  {strengths.map(([mudra, score]) => (
                    <div key={mudra} className="flex justify-between items-center">
                      <span className="capitalize font-medium">{mudra}</span>
                      <div className="flex items-center gap-2">
                        <Progress value={score as number} className="w-24" />
                        <span className={`font-bold ${getScoreColor(score as number)}`}>
                          {score}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  Focus on building fundamental skills
                </p>
              )}
            </CardContent>
          </Card>

          {/* Weaknesses */}
          <Card className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <TrendingDown className="w-5 h-5" />
                Areas for Improvement
              </CardTitle>
              <CardDescription>Mudras that need more practice</CardDescription>
            </CardHeader>
            <CardContent>
              {weaknesses.length > 0 ? (
                <div className="space-y-3">
                  {weaknesses.map(([mudra, score]) => (
                    <div key={mudra} className="flex justify-between items-center">
                      <span className="capitalize font-medium">{mudra}</span>
                      <div className="flex items-center gap-2">
                        <Progress value={score as number} className="w-24" />
                        <span className={`font-bold ${getScoreColor(score as number)}`}>
                          {score}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Award className="w-12 h-12 text-green-600 mx-auto mb-2" />
                  <p className="text-green-600 font-medium">Perfect Performance!</p>
                  <p className="text-muted-foreground text-sm">All mudras scored above 70%</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Learning Roadmap */}
        <Card className="max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Personalized Learning Roadmap
            </CardTitle>
            <CardDescription>
              AI-generated 8-week plan to improve your mudra mastery
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {roadmap.map((phase, index) => (
                <div key={index} className="border-l-4 border-primary pl-6 pb-6 last:pb-0">
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold">{phase.week}</h3>
                    <Badge variant="outline">{phase.focus}</Badge>
                  </div>
                  <p className="text-muted-foreground mb-3">{phase.goal}</p>
                  <div className="flex flex-wrap gap-2">
                    {phase.mudras.map((mudra, mudraIndex) => (
                      <Badge key={mudraIndex} variant="secondary" className="capitalize">
                        {mudra}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="text-center mt-12 space-y-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              onClick={() => navigate("/performer/dance-forms")}
              variant="outline"
              size="lg"
            >
              Retake Examination
            </Button>
            <Button 
              onClick={() => navigate("/dataset")}
              variant="outline" 
              size="lg"
            >
              Explore Mudra Library
            </Button>
            <Button 
              onClick={() => navigate("/")}
              className="bg-gradient-primary hover:opacity-90"
              size="lg"
            >
              <Home className="w-5 h-5 mr-2" />
              Return Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};