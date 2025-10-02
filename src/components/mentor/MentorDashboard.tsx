import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  Calendar, 
  Star, 
  TrendingUp, 
  MessageCircle, 
  Video, 
  BookOpen,
  Clock,
  DollarSign,
  Award,
  Settings,
  User,
  Search
} from "lucide-react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

// Mock data for mentor dashboard
const mockStudents = [
  {
    id: 1,
    name: "Priya Sharma",
    email: "priya.learner@example.com",
    program: "Bharatanatyam Intermediate",
    danceForm: "Bharatanatyam",
    level: "Intermediate",
    progress: 75,
    lastSession: "2 days ago",
    nextSession: "Tomorrow, 3:00 PM",
    avatar: "🧘‍♀️"
  },
  {
    id: 2,
    name: "Arjun Patel",
    email: "arjun.learner@example.com",
    program: "Kathak Beginner",
    danceForm: "Kathak",
    level: "Beginner",
    progress: 45,
    lastSession: "1 week ago",
    nextSession: "Friday, 5:00 PM",
    avatar: "👨‍🎭"
  },
  {
    id: 3,
    name: "Sneha Reddy",
    email: "sneha.learner@example.com",
    program: "Kuchipudi Advanced",
    danceForm: "Kuchipudi",
    level: "Advanced",
    progress: 90,
    lastSession: "Yesterday",
    nextSession: "Today, 7:00 PM",
    avatar: "👩‍🎨"
  }
];

const mockSessions = [
  {
    id: 1,
    student: "Priya Sharma",
    danceForm: "Bharatanatyam",
    time: "Today, 3:00 PM",
    duration: "60 min",
    status: "upcoming",
    type: "Live Session"
  },
  {
    id: 2,
    student: "Sneha Reddy",
    danceForm: "Kuchipudi",
    time: "Tomorrow, 7:00 PM",
    duration: "90 min",
    status: "upcoming",
    type: "Practice Review"
  },
  {
    id: 3,
    student: "Arjun Patel",
    danceForm: "Kathak",
    time: "Friday, 5:00 PM",
    duration: "60 min",
    status: "completed",
    type: "Live Session"
  }
];

const mockStats = {
  totalStudents: 12,
  activeStudents: 8,
  completedSessions: 45,
  averageRating: 4.8,
  monthlyEarnings: 25000,
  thisMonthSessions: 18
};

export const MentorDashboard = () => {
  const [selectedTab, setSelectedTab] = useState("overview");
  const navigate = useNavigate();
  const [sessions, setSessions] = useState(mockSessions);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [reviewStudentId, setReviewStudentId] = useState<number | null>(null);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState<number>(5);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming": return "text-blue-600 bg-blue-100 dark:bg-blue-900/20";
      case "completed": return "text-green-600 bg-green-100 dark:bg-green-900/20";
      case "cancelled": return "text-red-600 bg-red-100 dark:bg-red-900/20";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner": return "text-green-600 bg-green-100 dark:bg-green-900/20";
      case "Intermediate": return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20";
      case "Advanced": return "text-red-600 bg-red-100 dark:bg-red-900/20";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const incompleteSessions = useMemo(() => sessions.filter(s => s.status !== "completed" && s.status !== "cancelled"), [sessions]);

  const handleViewAllSessions = () => {
    setSelectedTab("sessions");
  };

  const handleAttemptSession = (id: number) => {
    navigate(`/video-session/${id}`);
  };

  const handlePostponeSession = (id: number) => {
    // Simple postpone: append " (Postponed)" to time and keep as upcoming
    setSessions(prev => prev.map(s => s.id === id ? { ...s, time: `${s.time} (Postponed)` } : s));
  };

  const handleCancelSession = (id: number) => {
    if (confirm("Are you sure you want to cancel this session?")) {
      setSessions(prev => prev.map(s => s.id === id ? { ...s, status: "cancelled" } : s));
    }
  };

  const openReviewModal = (studentId: number) => {
    setReviewStudentId(studentId);
    setReviewText("");
    setReviewRating(5);
    setIsReviewOpen(true);
  };

  const persistReview = (studentId: number, review: { text: string; rating: number; date: string }) => {
    try {
      const key = `student_reviews_${studentId}`;
      const existing = localStorage.getItem(key);
      const list = existing ? JSON.parse(existing) : [];
      list.push(review);
      localStorage.setItem(key, JSON.stringify(list));
    } catch {}
  };

  const submitReview = () => {
    if (reviewStudentId == null) return;
    persistReview(reviewStudentId, { text: reviewText.trim(), rating: reviewRating, date: new Date().toISOString() });
    setIsReviewOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Mentor Dashboard
              </h1>
              <p className="text-xl text-muted-foreground">
                Welcome back! Here's your teaching overview and student progress.
              </p>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={() => navigate("/mentor/profile")}
                className="flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                Profile
              </Button>
              <Button 
                variant="outline" 
                onClick={() => navigate("/mentor/matching")}
                className="flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                Find Students
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                  <p className="text-2xl font-bold">{mockStats.totalStudents}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Students</p>
                  <p className="text-2xl font-bold">{mockStats.activeStudents}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Average Rating</p>
                  <p className="text-2xl font-bold flex items-center gap-1">
                    {mockStats.averageRating}
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  </p>
                </div>
                <Award className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Monthly Earnings</p>
                  <p className="text-2xl font-bold">₹{mockStats.monthlyEarnings.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="sessions">Sessions</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Upcoming Sessions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Upcoming Sessions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockSessions.slice(0, 3).map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{session.student}</p>
                        <p className="text-sm text-muted-foreground">{session.danceForm} • {session.time}</p>
                      </div>
                      <Badge className={getStatusColor(session.status)}>
                        {session.status}
                      </Badge>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full" onClick={handleViewAllSessions}>
                    View All Sessions
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Student Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Student Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockStudents.slice(0, 3).map((student) => (
                    <div key={student.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{student.avatar}</span>
                          <div>
                            <p className="font-medium">{student.name}</p>
                            <p className="text-sm text-muted-foreground">{student.danceForm}</p>
                          </div>
                        </div>
                        <Badge className={getLevelColor(student.level)}>
                          {student.level}
                        </Badge>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{student.progress}%</span>
                        </div>
                        <Progress value={student.progress} className="h-2" />
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => openReviewModal(student.id)}>
                          Send Review
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => navigate(`/learner/profile/${student.id}`)}>
                          View Profile
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>All Students</CardTitle>
                <CardDescription>Manage your students and track their progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockStudents.map((student) => (
                    <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">{student.avatar}</span>
                        <div>
                          <h3 className="font-medium">{student.name}</h3>
                          <p className="text-sm text-muted-foreground">{student.danceForm} • {student.level}</p>
                          <p className="text-xs text-muted-foreground">Program: {student.program}</p>
                          <p className="text-xs text-muted-foreground">Email: {student.email}</p>
                          <p className="text-xs text-muted-foreground">Last session: {student.lastSession}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-sm font-medium">{student.progress}% Complete</div>
                          <Progress value={student.progress} className="w-20 h-2" />
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => openReviewModal(student.id)}>
                            <MessageCircle className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => navigate(`/learner/profile/${student.id}`)}>
                            <Video className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sessions Tab */}
          <TabsContent value="sessions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Session Management</CardTitle>
                <CardDescription>Schedule and manage your teaching sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {incompleteSessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <Video className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium">{session.student}</h3>
                          <p className="text-sm text-muted-foreground">{session.danceForm} • {session.type}</p>
                          <p className="text-xs text-muted-foreground">{session.time} • {session.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getStatusColor(session.status)}>
                          {session.status}
                        </Badge>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleAttemptSession(session.id)}
                        >
                          <Video className="w-4 h-4 mr-2" />
                          Attempt Session
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handlePostponeSession(session.id)}>
                          <Calendar className="w-4 h-4 mr-2" />
                          Postpone
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleCancelSession(session.id)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Sessions Completed</span>
                      <span className="text-2xl font-bold">{mockStats.thisMonthSessions}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Total Earnings</span>
                      <span className="text-2xl font-bold">₹{mockStats.monthlyEarnings.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Student Satisfaction</span>
                      <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold">{mockStats.averageRating}</span>
                        <Star className="h-5 w-5 text-yellow-500 fill-current" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Dance Form Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {["Bharatanatyam", "Kathak", "Kuchipudi", "Odissi"].map((form, index) => (
                      <div key={form} className="flex justify-between items-center">
                        <span className="text-sm">{form}</span>
                        <div className="flex items-center gap-2">
                          <Progress value={[60, 40, 25, 15][index]} className="w-20 h-2" />
                          <span className="text-sm font-medium">{[60, 40, 25, 15][index]}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      <Dialog open={isReviewOpen} onOpenChange={setIsReviewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Review/Feedback</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <Input type="number" min={1} max={5} value={reviewRating} onChange={(e) => setReviewRating(parseInt(e.target.value) || 1)} placeholder="Rating (1-5)" />
            <Textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} placeholder="Write your feedback..." />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsReviewOpen(false)}>Cancel</Button>
            <Button disabled={!reviewText.trim()} onClick={submitReview}>Send</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      </div>
    </div>
  );
};
