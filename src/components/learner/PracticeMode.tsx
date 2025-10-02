import { useState, useRef, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Camera, CameraOff, Square, Play, Settings } from "lucide-react";

export const PracticeMode = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [videoKey, setVideoKey] = useState(0);
  const [currentMudra, setCurrentMudra] = useState("Anjali");
  const [confidence, setConfidence] = useState<number>(0);
  const [sessionTime, setSessionTime] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const selectedForm = searchParams.get("form");
  const mentorType = searchParams.get("mentor");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setSessionTime(prev => {
          const newTime = prev + 1;
          return isNaN(newTime) ? 0 : newTime;
        });
        // Enhanced AI feedback simulation with realistic patterns
        const baseConfidence = 65 + Math.random() * 25; // Base 65-90%
        const timeVariation = Math.sin(Date.now() / 2000) * 8; // Slower oscillation
        const practiceBonus = Math.min(sessionTime / 60, 10); // Improvement over time
        const finalConfidence = Math.max(0, Math.min(100, baseConfidence + timeVariation + practiceBonus));
        setConfidence(isNaN(finalConfidence) ? 0 : finalConfidence);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // Ensure video plays when camera is enabled
  useEffect(() => {
    if (cameraEnabled && videoRef.current && videoRef.current.srcObject) {
      console.log("Camera enabled, attempting to play video...");
      const playVideo = () => {
        if (videoRef.current && videoRef.current.paused) {
          console.log("Video is paused, attempting to play...");
          videoRef.current.play().then(() => {
            console.log("Video play successful in useEffect");
          }).catch((err) => {
            console.error("Video play failed in useEffect:", err);
          });
        } else if (videoRef.current) {
          console.log("Video is already playing or not paused");
        }
      };
      
      // Try to play immediately
      playVideo();
      
      // Also try after delays
      const timeouts = [
        setTimeout(playVideo, 200),
        setTimeout(playVideo, 500),
        setTimeout(playVideo, 1000)
      ];
      
      return () => timeouts.forEach(clearTimeout);
    }
  }, [cameraEnabled]);

  const startCamera = async () => {
    setCameraLoading(true);
    setCameraError(null);
    
    try {
      console.log("Requesting camera access...");
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: "user",
          width: { ideal: 640 },
          height: { ideal: 480 }
        },
        audio: false 
      });
      
      console.log("Camera stream obtained:", stream);
      console.log("Video tracks:", stream.getVideoTracks());
      
      if (videoRef.current) {
        console.log("Setting video srcObject...");
        
        // Clear any existing stream first
        if (videoRef.current.srcObject) {
          const oldStream = videoRef.current.srcObject as MediaStream;
          oldStream.getTracks().forEach(track => track.stop());
        }
        
        // Set the new stream
        videoRef.current.srcObject = stream;
        
        // Force the video to load and play
        videoRef.current.load();
        
        // Set up event handlers
        const video = videoRef.current;
        
        const handleLoadedMetadata = () => {
          console.log("Video metadata loaded");
          video.play().then(() => {
            console.log("Video started playing successfully");
          }).catch((err) => {
            console.error("Error playing video:", err);
          });
        };
        
        const handleCanPlay = () => {
          console.log("Video can play");
          video.play().catch(console.error);
        };
        
        const handlePlay = () => {
          console.log("Video is now playing");
        };
        
        const handleLoadedData = () => {
          console.log("Video data loaded");
          video.play().catch(console.error);
        };
        
        // Add event listeners
        video.addEventListener('loadedmetadata', handleLoadedMetadata);
        video.addEventListener('canplay', handleCanPlay);
        video.addEventListener('play', handlePlay);
        video.addEventListener('loadeddata', handleLoadedData);
        
        // Try to play immediately and multiple times
        const playAttempts = [100, 300, 500, 1000, 2000];
        playAttempts.forEach(delay => {
          setTimeout(() => {
            console.log(`Attempting video play after ${delay}ms...`);
            console.log(`Video element:`, video);
            console.log(`Video srcObject:`, video.srcObject);
            console.log(`Video paused:`, video.paused);
            console.log(`Video readyState:`, video.readyState);
            
            if (video.srcObject) {
              video.play().then(() => {
                console.log(`Video play successful after ${delay}ms`);
                // Hide the loading text when video starts playing
                const loadingText = document.querySelector('.camera-loading-text') as HTMLElement;
                if (loadingText) {
                  loadingText.style.display = 'none';
                }
              }).catch((err) => {
                console.error(`Video play failed after ${delay}ms:`, err);
              });
            }
          }, delay);
        });
        
        // Cleanup function
        return () => {
          video.removeEventListener('loadedmetadata', handleLoadedMetadata);
          video.removeEventListener('canplay', handleCanPlay);
          video.removeEventListener('play', handlePlay);
          video.removeEventListener('loadeddata', handleLoadedData);
        };
      }
      setCameraEnabled(true);
      setCameraLoading(false);
      setVideoKey(prev => prev + 1); // Force video element re-render
    } catch (error) {
      console.error("Error accessing camera:", error);
      setCameraError("Unable to access camera. Please check your camera permissions and try again.");
      setCameraLoading(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
    setCameraEnabled(false);
  };

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      setSessionTime(0);
    } else {
      setIsRecording(false);
      // Navigate to feedback page
      navigate(`/learner/feedback?form=${selectedForm}&mentor=${mentorType}&score=${confidence}`);
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) {
      return "00:00";
    }
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Practice Session
          </h1>
          <div className="flex justify-center gap-4 flex-wrap">
            <Badge variant="secondary" className="px-4 py-2">
              {selectedForm ? selectedForm.charAt(0).toUpperCase() + selectedForm.slice(1) : "Bharatanatyam"}
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              {mentorType === "ai" ? "AI Mentor" : mentorType === "human" ? "Human Mentor" : "AI Mentor"}
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              {formatTime(isNaN(sessionTime) ? 0 : sessionTime)}
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Webcam Area */}
          <div className="lg:col-span-2">
            <Card className="h-[500px] animate-fade-in">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Camera View</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={cameraEnabled ? stopCamera : startCamera}
                      disabled={cameraLoading}
                    >
                      {cameraLoading ? (
                        <div className="w-4 h-4 border-2 border-gray-300 border-t-primary rounded-full animate-spin" />
                      ) : cameraEnabled ? (
                        <CameraOff className="w-4 h-4" />
                      ) : (
                        <Camera className="w-4 h-4" />
                      )}
                      {cameraLoading ? "Starting..." : cameraEnabled ? "Stop" : "Start"} Camera
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="h-full pb-6">
                <div className="relative w-full h-full bg-muted rounded-lg overflow-hidden">
                  {cameraError ? (
                    <div className="flex items-center justify-center h-full text-destructive">
                      <div className="text-center">
                        <CameraOff className="w-16 h-16 mx-auto mb-4" />
                        <p className="text-sm">{cameraError}</p>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={startCamera}
                          className="mt-4"
                        >
                          Try Again
                        </Button>
                      </div>
                    </div>
                  ) : cameraLoading ? (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      <div className="text-center">
                        <div className="w-16 h-16 border-4 border-gray-300 border-t-primary rounded-full animate-spin mx-auto mb-4" />
                        <p>Starting camera...</p>
                      </div>
                    </div>
                  ) : cameraEnabled ? (
                    <div className="relative w-full h-full">
                      <video
                        key={videoKey}
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover scale-x-[-1]"
                        style={{ 
                          backgroundColor: '#000',
                          minHeight: '100%',
                          minWidth: '100%',
                          display: 'block',
                          position: 'absolute',
                          top: 0,
                          left: 0
                        }}
                        onLoadStart={() => console.log('Video load started')}
                        onLoadedData={() => {
                          console.log('Video data loaded');
                          if (videoRef.current) {
                            videoRef.current.play().catch(console.error);
                          }
                        }}
                        onCanPlay={() => {
                          console.log('Video can play');
                          if (videoRef.current) {
                            videoRef.current.play().catch(console.error);
                          }
                        }}
                        onError={(e) => {
                          console.error('Video error:', e);
                        }}
                      />
                      {/* Fallback text if video doesn't load */}
                      <div className="camera-loading-text absolute inset-0 flex items-center justify-center text-white text-sm">
                        Camera feed loading...
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      <div className="text-center">
                        <Camera className="w-16 h-16 mx-auto mb-4" />
                        <p>Click "Start Camera" to begin practice</p>
                      </div>
                    </div>
                  )}
                  
                  {/* Overlay for landmarks */}
                  {cameraEnabled && isRecording && (
                    <div className="absolute inset-0 pointer-events-none">
                      <svg className="w-full h-full">
                        {/* Simulated hand landmarks */}
                        <circle cx="200" cy="150" r="3" fill="#FFD700" />
                        <circle cx="220" cy="130" r="3" fill="#FFD700" />
                        <circle cx="240" cy="110" r="3" fill="#FFD700" />
                        <circle cx="180" cy="170" r="3" fill="#FFD700" />
                        <circle cx="160" cy="190" r="3" fill="#FFD700" />
                      </svg>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Practice Panel */}
          <div className="space-y-6">
            {/* Current Mudra */}
            <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">Current Mudra</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="mb-4 flex justify-center">
                    <img
                      src="data:image/jpeg;base64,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"
                      alt={currentMudra}
                      className="w-24 h-24 object-cover rounded-xl shadow-md"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        target.onerror = null;
                        target.src = `https://placehold.co/150x150?text=${encodeURIComponent(currentMudra)}`;
                      }}
                    />
                  </div>
                  <h3 className="text-xl font-bold">{currentMudra}</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Join palms together in front of the chest
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* AI Feedback */}
            <Card className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">AI Feedback</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Accuracy</span>
                    <span className="text-sm text-muted-foreground">{isNaN(confidence) ? 0 : confidence}%</span>
                  </div>
                  <Progress value={isNaN(confidence) ? 0 : confidence} className="h-2" />
                </div>
                
                {isRecording && confidence > 0 && (
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Detected: {currentMudra}</div>
                    <div className="text-xs text-muted-foreground">
                      {confidence > 80 ? "Excellent form! Hold this position." :
                       confidence > 60 ? "Good! Try to align your fingers more precisely." :
                       "Keep practicing - focus on hand positioning."}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Controls */}
            <Card className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <Button
                    onClick={toggleRecording}
                    disabled={!cameraEnabled}
                    className={`w-full ${
                      isRecording 
                        ? "bg-destructive hover:bg-destructive/90" 
                        : "bg-gradient-primary hover:opacity-90"
                    } text-white shadow-md transition-all duration-200`}
                    size="lg"
                  >
                    {isRecording ? (
                      <>
                        <Square className="w-5 h-5 mr-2" />
                        End Practice
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5 mr-2" />
                        Start Practice
                      </>
                    )}
                  </Button>
                  
                  {!cameraEnabled && (
                    <p className="text-xs text-muted-foreground text-center">
                      Enable camera to start practicing
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};