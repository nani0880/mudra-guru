import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { LoadingOverlay } from "@/components/ui/loading";
import { Navbar } from "./components/common/Navbar";
import Index from "./pages/Index";

// Lazy load components for better performance
const LoginForm = lazy(() => import("./components/auth/LoginForm").then(module => ({ default: module.LoginForm })));
const SignupForm = lazy(() => import("./components/auth/SignupForm").then(module => ({ default: module.SignupForm })));
const MentorLoginForm = lazy(() => import("./components/auth/MentorLoginForm").then(module => ({ default: module.MentorLoginForm })));
const MentorSignupForm = lazy(() => import("./components/auth/MentorSignupForm").then(module => ({ default: module.MentorSignupForm })));
const RoleSelection = lazy(() => import("./components/RoleSelection").then(module => ({ default: module.RoleSelection })));
const DanceFormSelection = lazy(() => import("./components/learner/DanceFormSelection").then(module => ({ default: module.DanceFormSelection })));
const MentorSelection = lazy(() => import("./components/learner/MentorSelection").then(module => ({ default: module.MentorSelection })));
const HumanMentorSelection = lazy(() => import("./components/learner/HumanMentorSelection").then(module => ({ default: module.HumanMentorSelection })));
const BookingCalendar = lazy(() => import("./components/learner/BookingCalendar").then(module => ({ default: module.BookingCalendar })));
const PracticeMode = lazy(() => import("./components/learner/PracticeMode").then(module => ({ default: module.PracticeMode })));
const PerformerDanceSelection = lazy(() => import("./components/performer/PerformerDanceSelection").then(module => ({ default: module.PerformerDanceSelection })));
const AIExaminer = lazy(() => import("./components/performer/AIExaminer").then(module => ({ default: module.AIExaminer })));
const ResultsAndRoadmap = lazy(() => import("./components/performer/ResultsAndRoadmap").then(module => ({ default: module.ResultsAndRoadmap })));
const DatasetExplorer = lazy(() => import("./components/dataset/DatasetExplorer").then(module => ({ default: module.DatasetExplorer })));
const MentorDashboard = lazy(() => import("./components/mentor/MentorDashboard").then(module => ({ default: module.MentorDashboard })));
const MentorProfile = lazy(() => import("./components/mentor/MentorProfile").then(module => ({ default: module.MentorProfile })));
const MentorMatching = lazy(() => import("./components/learner/MentorMatching").then(module => ({ default: module.MentorMatching })));
const VideoSession = lazy(() => import("./components/video/VideoSession").then(module => ({ default: module.VideoSession })));
const StudentProfile = lazy(() => import("./components/learner/StudentProfile"));
const NotFound = lazy(() => import("./pages/NotFound"));
const queryClient = new QueryClient();
const VideoSessionRoute = () => {
  const { sessionId } = useParams();
  return <VideoSession sessionId={sessionId || ""} />;
};
const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Navbar />
            <Suspense fallback={<LoadingOverlay message="Loading page..." />}>
              <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignupForm />} />
          <Route path="/mentor/login" element={<MentorLoginForm />} />
          <Route path="/mentor/signup" element={<MentorSignupForm />} />      
          <Route path="/mentor/dashboard" element={<MentorDashboard />} />
          <Route path="/mentor/profile" element={<MentorProfile />} />
          <Route path="/mentor/matching" element={<MentorMatching />} />
          <Route path="/video-session/:sessionId" element={<VideoSessionRoute />} />
          <Route path="/role-selection" element={<RoleSelection />} />
          <Route path="/learner/dance-forms" element={<DanceFormSelection />} />
          <Route path="/learner/mentor-selection" element={<MentorSelection />} />
          <Route path="/learner/human-mentors" element={<HumanMentorSelection />} />
          <Route path="/learner/booking" element={<BookingCalendar />} />
          <Route path="/learner/practice" element={<PracticeMode />} />
          <Route path="/learner/profile/:id" element={<StudentProfile />} />
          <Route path="/performer/dance-forms" element={<PerformerDanceSelection />} />
          <Route path="/performer/examiner" element={<AIExaminer />} />
          <Route path="/performer/results" element={<ResultsAndRoadmap />} />
          <Route path="/dataset" element={<DatasetExplorer />} />
          <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
    </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
  </ErrorBoundary>
);
export default App;