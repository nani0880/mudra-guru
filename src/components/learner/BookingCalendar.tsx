import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock, Calendar as CalendarIcon, User, MapPin, CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock mentor data - would come from API
const mentors = {
  mentor1: {
    name: "Priya Nair",
    image: "🧘‍♀️",
    hourlyRate: "₹800",
    location: "Chennai, India",
    timezone: "IST"
  },
  mentor2: {
    name: "Arjun Sharma", 
    image: "🕺",
    hourlyRate: "₹600",
    location: "Mumbai, India",
    timezone: "IST"
  },
  mentor3: {
    name: "Meera Krishnan",
    image: "👑", 
    hourlyRate: "₹1000",
    location: "Bhubaneswar, India",
    timezone: "IST"
  }
};

// Available time slots
const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
  "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM"
];

const sessionDurations = [
  { value: "30", label: "30 minutes", price: 0.5 },
  { value: "60", label: "1 hour", price: 1 },
  { value: "90", label: "1.5 hours", price: 1.5 },
  { value: "120", label: "2 hours", price: 2 }
];

export const BookingCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedDuration, setSelectedDuration] = useState<string>("60");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const mentorId = searchParams.get("mentor") || "mentor1";
  const selectedForm = searchParams.get("form");
  const mentor = mentors[mentorId as keyof typeof mentors];

  const calculatePrice = () => {
    const duration = sessionDurations.find(d => d.value === selectedDuration);
    const basePrice = parseInt(mentor.hourlyRate.replace("₹", ""));
    return basePrice * (duration?.price || 1);
  };

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) {
      toast({
        title: "Missing Information",
        description: "Please select both date and time for your session",
        variant: "destructive"
      });
      return;
    }

    const bookingData = {
      mentor: mentor.name,
      date: selectedDate.toLocaleDateString(),
      time: selectedTime,
      duration: selectedDuration,
      danceForm: selectedForm,
      price: calculatePrice()
    };

    toast({
      title: "Booking Confirmed!",
      description: `Session with ${mentor.name} booked for ${bookingData.date} at ${selectedTime}`,
    });

    // In real app, would make API call and redirect to payment
    setTimeout(() => {
      navigate("/learner/practice");
    }, 2000);
  };

  // Disable past dates
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Book Your Session
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Schedule a personalized learning session with your chosen mentor
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Mentor Info & Booking Form */}
          <div className="space-y-6">
            {/* Mentor Card */}
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="text-4xl">{mentor.image}</div>
                  <div>
                    <h3 className="text-xl font-bold">{mentor.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {mentor.location}
                    </div>
                  </div>
                </CardTitle>
                <CardDescription>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">{mentor.hourlyRate}/hour</span>
                    {selectedForm && (
                      <Badge variant="secondary">
                        {selectedForm.charAt(0).toUpperCase() + selectedForm.slice(1)}
                      </Badge>
                    )}
                  </div>
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Session Duration */}
            <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Session Duration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sessionDurations.map(duration => (
                      <SelectItem key={duration.value} value={duration.value}>
                        <div className="flex justify-between items-center w-full">
                          <span>{duration.label}</span>
                          <span className="ml-4 text-muted-foreground">
                            ₹{parseInt(mentor.hourlyRate.replace("₹", "")) * duration.price}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Time Slots */}
            {selectedDate && (
              <Card className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Available Times
                  </CardTitle>
                  <CardDescription>
                    {selectedDate.toLocaleDateString()} ({mentor.timezone})
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map(time => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedTime(time)}
                        className="text-xs"
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Booking Summary */}
            {selectedDate && selectedTime && (
              <Card className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Booking Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>Mentor:</span>
                    <span className="font-medium">{mentor.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-medium">{selectedDate.toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span className="font-medium">{selectedTime} ({mentor.timezone})</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span className="font-medium">
                      {sessionDurations.find(d => d.value === selectedDuration)?.label}
                    </span>
                  </div>
                  {selectedForm && (
                    <div className="flex justify-between">
                      <span>Dance Form:</span>
                      <span className="font-medium capitalize">{selectedForm}</span>
                    </div>
                  )}
                  <hr />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-primary">₹{calculatePrice()}</span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Calendar */}
          <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5" />
                Select Date
              </CardTitle>
              <CardDescription>
                Choose your preferred session date
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < today}
                className="rounded-md border"
              />
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="text-center mt-12 space-y-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              variant="outline"
              onClick={() => navigate(-1)}
              size="lg"
            >
              Back to Mentors
            </Button>
            <Button 
              onClick={handleBooking}
              disabled={!selectedDate || !selectedTime}
              className="bg-gradient-primary hover:opacity-90"
              size="lg"
            >
              Confirm Booking - ₹{calculatePrice()}
            </Button>
          </div>

          {(!selectedDate || !selectedTime) && (
            <p className="text-sm text-muted-foreground">
              Please select both date and time to proceed with booking
            </p>
          )}
        </div>
      </div>
    </div>
  );
};