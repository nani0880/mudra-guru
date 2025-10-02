import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff, 
  Settings, 
  Users,
  MessageCircle,
  Share,
  Circle,
  Square,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize
} from "lucide-react";

interface VideoSessionProps {
  sessionId: string;
  isMentor?: boolean;
  studentName?: string;
  mentorName?: string;
  danceForm?: string;
  duration?: number; // in minutes
}

export const VideoSession = ({ 
  sessionId, 
  isMentor = false, 
  studentName = "Student",
  mentorName = "Mentor",
  danceForm = "Bharatanatyam",
  duration = 60
}: VideoSessionProps) => {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sessionTime, setSessionTime] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionQuality, setConnectionQuality] = useState<'excellent' | 'good' | 'poor'>('good');
  const [participants, setParticipants] = useState(2);
  const [chatMessages, setChatMessages] = useState<Array<{
    id: string;
    sender: string;
    message: string;
    timestamp: Date;
  }>>([
    {
      id: '1',
      sender: mentorName,
      message: 'Welcome to your dance session! Let\'s start with some basic mudras.',
      timestamp: new Date(Date.now() - 2000)
    }
  ]);
  const [showChat, setShowChat] = useState(false);
  const [newMessage, setNewMessage] = useState("");

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate connection
    const timer = setTimeout(() => {
      setIsConnected(true);
      startSession();
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isConnected) {
      interval = setInterval(() => {
        setSessionTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isConnected]);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const startSession = async () => {
    try {
      // Simulate getting user media
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      });
      
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Error accessing media devices:", error);
    }
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
    // In real implementation, this would control the video stream
  };

  const toggleAudio = () => {
    setIsAudioOn(!isAudioOn);
    // In real implementation, this would control the audio stream
  };

  const toggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing);
    // In real implementation, this would start/stop screen sharing
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // In real implementation, this would start/stop session recording
  };

  const endSession = () => {
    // In real implementation, this would end the session and cleanup
    console.log("Ending session");
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      setChatMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: isMentor ? "You" : "You",
        message: newMessage,
        timestamp: new Date()
      }]);
      setNewMessage("");
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeRemaining = () => {
    const remaining = (duration * 60) - sessionTime;
    return Math.max(0, remaining);
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <h2 className="text-xl font-semibold mb-2">Connecting to session...</h2>
            <p className="text-muted-foreground">Please wait while we establish the connection</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-black ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      <div className="flex h-screen">
        {/* Main Video Area */}
        <div className="flex-1 flex flex-col">
          {/* Session Header */}
          <div className="bg-black/80 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <h2 className="text-lg font-semibold">
                  {isMentor ? `Teaching ${studentName}` : `Learning with ${mentorName}`}
                </h2>
                <p className="text-sm text-gray-300">{danceForm} Session</p>
              </div>
              <Badge variant="secondary" className="bg-green-500 text-white">
                Live
              </Badge>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm font-medium">{formatTime(sessionTime)}</div>
                <div className="text-xs text-gray-300">
                  {formatTime(getTimeRemaining())} remaining
                </div>
              </div>
              <div className="w-32">
                <Progress 
                  value={(sessionTime / (duration * 60)) * 100} 
                  className="h-2"
                />
              </div>
            </div>
          </div>

          {/* Video Container */}
          <div className="flex-1 relative bg-gray-900">
            {/* Remote Video (Main) */}
            <div className="absolute inset-0">
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                muted={false}
                className="w-full h-full object-cover"
              />
              {/* Simulated remote video placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-12 h-12" />
                  </div>
                  <p className="text-lg font-semibold">
                    {isMentor ? studentName : mentorName}
                  </p>
                  <p className="text-sm text-gray-300">
                    {isMentor ? "Student" : "Mentor"}
                  </p>
                </div>
              </div>
            </div>

            {/* Local Video (Picture-in-Picture) */}
            <div className="absolute top-4 right-4 w-48 h-36 bg-gray-800 rounded-lg overflow-hidden border-2 border-white/20">
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]"
              />
              {!isVideoOn && (
                <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                  <VideoOff className="w-8 h-8 text-white" />
                </div>
              )}
            </div>

            {/* Session Controls Overlay */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <div className="flex items-center gap-2 bg-black/80 rounded-full p-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleVideo}
                  className={`text-white hover:bg-white/20 ${
                    !isVideoOn ? 'bg-red-500 hover:bg-red-600' : ''
                  }`}
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleAudio}
                  className={`text-white hover:bg-white/20 ${
                    !isAudioOn ? 'bg-red-500 hover:bg-red-600' : ''
                  }`}
                >
                  {isAudioOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleScreenShare}
                  className={`text-white hover:bg-white/20 ${
                    isScreenSharing ? 'bg-blue-500 hover:bg-blue-600' : ''
                  }`}
                >
                  <Share className="w-5 h-5" />
                </Button>

                {isMentor && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleRecording}
                    className={`text-white hover:bg-white/20 ${
                      isRecording ? 'bg-red-500 hover:bg-red-600' : ''
                    }`}
                  >
                    {isRecording ? <Square className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                  </Button>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowChat(!showChat)}
                  className="text-white hover:bg-white/20"
                >
                  <MessageCircle className="w-5 h-5" />
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="text-white hover:bg-white/20"
                >
                  {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                </Button>

                <Button
                  variant="destructive"
                  size="sm"
                  onClick={endSession}
                  className="ml-2"
                >
                  <PhoneOff className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Sidebar */}
        {showChat && (
          <div className="w-80 bg-white border-l flex flex-col">
            <div className="p-4 border-b">
              <h3 className="font-semibold">Session Chat</h3>
            </div>
            
            <div 
              ref={chatRef}
              className="flex-1 p-4 overflow-y-auto space-y-3"
            >
              {chatMessages.map((msg) => (
                <div key={msg.id} className="flex flex-col">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium">{msg.sender}</span>
                    <span className="text-xs text-muted-foreground">
                      {msg.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="bg-muted p-2 rounded-lg text-sm">
                    {msg.message}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 border rounded-md text-sm"
                />
                <Button size="sm" onClick={sendMessage}>
                  Send
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
