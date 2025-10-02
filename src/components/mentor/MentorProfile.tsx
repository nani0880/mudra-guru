import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  DollarSign, 
  Clock, 
  Star, 
  Award,
  Camera,
  Edit,
  Save,
  X,
  Plus,
  Trash2,
  Upload,
  Calendar,
  Users,
  BookOpen,
  Settings
} from "lucide-react";

interface MentorProfileData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
    bio: string;
    profileImage: string;
    languages: string[];
  };
  professionalInfo: {
    specializations: string[];
    experience: number;
    hourlyRate: number;
    teachingStyle: string[];
    certifications: string[];
    achievements: string[];
  };
  availability: {
    weekdays: string[];
    weekends: string[];
    timezone: string;
    isAvailable: boolean;
  };
  preferences: {
    maxStudents: number;
    sessionDuration: number;
    preferredLevels: string[];
    autoAcceptBookings: boolean;
    emailNotifications: boolean;
    smsNotifications: boolean;
  };
}

const initialProfileData: MentorProfileData = {
  personalInfo: {
    name: "Dr. Priya Sharma",
    email: "priya@example.com",
    phone: "+91 98765 43210",
    location: "Chennai, Tamil Nadu",
    bio: "Classical dance expert with 15+ years of experience. Specialized in Bharatanatyam and Odissi. PhD in Dance from Kalakshetra. Passionate about preserving and teaching traditional Indian classical dance forms.",
    profileImage: "",
    languages: ["English", "Tamil", "Hindi", "Sanskrit"]
  },
  professionalInfo: {
    specializations: ["Bharatanatyam", "Odissi"],
    experience: 15,
    hourlyRate: 800,
    teachingStyle: ["Visual demonstrations", "Hands-on practice", "Comprehensive approach"],
    certifications: ["Kalakshetra Graduate", "Sangeet Natak Akademi Award", "PhD in Dance"],
    achievements: ["Taught 500+ students", "Performed at 50+ venues", "Published 3 research papers"]
  },
  availability: {
    weekdays: ["6:00 PM", "7:00 PM", "8:00 PM"],
    weekends: ["10:00 AM", "11:00 AM", "4:00 PM", "5:00 PM"],
    timezone: "IST",
    isAvailable: true
  },
  preferences: {
    maxStudents: 20,
    sessionDuration: 60,
    preferredLevels: ["Beginner", "Intermediate", "Advanced"],
    autoAcceptBookings: false,
    emailNotifications: true,
    smsNotifications: false
  }
};

export const MentorProfile = () => {
  const [profileData, setProfileData] = useState<MentorProfileData>(initialProfileData);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");
  const [newCertification, setNewCertification] = useState("");
  const [newAchievement, setNewAchievement] = useState("");
  const [newLanguage, setNewLanguage] = useState("");

  const handleSave = () => {
    // In real implementation, this would save to backend
    console.log("Saving profile:", profileData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setProfileData(initialProfileData);
    setIsEditing(false);
  };

  const addCertification = () => {
    if (newCertification.trim()) {
      setProfileData(prev => ({
        ...prev,
        professionalInfo: {
          ...prev.professionalInfo,
          certifications: [...prev.professionalInfo.certifications, newCertification]
        }
      }));
      setNewCertification("");
    }
  };

  const removeCertification = (index: number) => {
    setProfileData(prev => ({
      ...prev,
      professionalInfo: {
        ...prev.professionalInfo,
        certifications: prev.professionalInfo.certifications.filter((_, i) => i !== index)
      }
    }));
  };

  const addAchievement = () => {
    if (newAchievement.trim()) {
      setProfileData(prev => ({
        ...prev,
        professionalInfo: {
          ...prev.professionalInfo,
          achievements: [...prev.professionalInfo.achievements, newAchievement]
        }
      }));
      setNewAchievement("");
    }
  };

  const removeAchievement = (index: number) => {
    setProfileData(prev => ({
      ...prev,
      professionalInfo: {
        ...prev.professionalInfo,
        achievements: prev.professionalInfo.achievements.filter((_, i) => i !== index)
      }
    }));
  };

  const addLanguage = () => {
    if (newLanguage.trim()) {
      setProfileData(prev => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          languages: [...prev.personalInfo.languages, newLanguage]
        }
      }));
      setNewLanguage("");
    }
  };

  const removeLanguage = (index: number) => {
    setProfileData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        languages: prev.personalInfo.languages.filter((_, i) => i !== index)
      }
    }));
  };

  const updateField = (section: keyof MentorProfileData, field: string, value: any) => {
    setProfileData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Profile Management
              </h1>
              <p className="text-xl text-muted-foreground">
                Manage your mentor profile and preferences
              </p>
            </div>
            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <Button onClick={handleSave} className="bg-gradient-primary hover:opacity-90">
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                  <Button variant="outline" onClick={handleCancel}>
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </>
              ) : (
                <Button onClick={() => setIsEditing(true)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="personal">Personal</TabsTrigger>
            <TabsTrigger value="professional">Professional</TabsTrigger>
            <TabsTrigger value="availability">Availability</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
          </TabsList>

          {/* Personal Information Tab */}
          <TabsContent value="personal" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Personal Information
                </CardTitle>
                <CardDescription>
                  Update your personal details and profile information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Profile Image */}
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-2xl">
                    {profileData.personalInfo.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <Button variant="outline" size="sm">
                      <Camera className="w-4 h-4 mr-2" />
                      Change Photo
                    </Button>
                    <p className="text-xs text-muted-foreground mt-1">
                      JPG, PNG up to 2MB
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={profileData.personalInfo.name}
                      onChange={(e) => updateField('personalInfo', 'name', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.personalInfo.email}
                      onChange={(e) => updateField('personalInfo', 'email', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={profileData.personalInfo.phone}
                      onChange={(e) => updateField('personalInfo', 'phone', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={profileData.personalInfo.location}
                      onChange={(e) => updateField('personalInfo', 'location', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={profileData.personalInfo.bio}
                    onChange={(e) => updateField('personalInfo', 'bio', e.target.value)}
                    disabled={!isEditing}
                    className="min-h-[120px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Languages</Label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {profileData.personalInfo.languages.map((language, index) => (
                      <Badge key={index} variant="secondary" className="flex items-center gap-1">
                        {language}
                        {isEditing && (
                          <button
                            onClick={() => removeLanguage(index)}
                            className="ml-1 hover:text-destructive"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </Badge>
                    ))}
                  </div>
                  {isEditing && (
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add language"
                        value={newLanguage}
                        onChange={(e) => setNewLanguage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addLanguage()}
                      />
                      <Button size="sm" onClick={addLanguage}>
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Professional Information Tab */}
          <TabsContent value="professional" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Professional Information
                </CardTitle>
                <CardDescription>
                  Update your professional details and qualifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input
                      id="experience"
                      type="number"
                      value={profileData.professionalInfo.experience}
                      onChange={(e) => updateField('professionalInfo', 'experience', parseInt(e.target.value))}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hourlyRate">Hourly Rate (₹)</Label>
                    <Input
                      id="hourlyRate"
                      type="number"
                      value={profileData.professionalInfo.hourlyRate}
                      onChange={(e) => updateField('professionalInfo', 'hourlyRate', parseInt(e.target.value))}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Specializations</Label>
                  <div className="flex flex-wrap gap-2">
                    {profileData.professionalInfo.specializations.map((spec, index) => (
                      <Badge key={index} variant="outline">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Teaching Style</Label>
                  <div className="flex flex-wrap gap-2">
                    {profileData.professionalInfo.teachingStyle.map((style, index) => (
                      <Badge key={index} variant="secondary">
                        {style}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Certifications</Label>
                  <div className="space-y-2">
                    {profileData.professionalInfo.certifications.map((cert, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <span>{cert}</span>
                        {isEditing && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeCertification(index)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                  {isEditing && (
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add certification"
                        value={newCertification}
                        onChange={(e) => setNewCertification(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addCertification()}
                      />
                      <Button size="sm" onClick={addCertification}>
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Achievements</Label>
                  <div className="space-y-2">
                    {profileData.professionalInfo.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <span>{achievement}</span>
                        {isEditing && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeAchievement(index)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                  {isEditing && (
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add achievement"
                        value={newAchievement}
                        onChange={(e) => setNewAchievement(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addAchievement()}
                      />
                      <Button size="sm" onClick={addAchievement}>
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Availability Tab */}
          <TabsContent value="availability" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Availability Settings
                </CardTitle>
                <CardDescription>
                  Set your available hours and timezone
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Available for New Students</Label>
                    <p className="text-sm text-muted-foreground">
                      Toggle your availability for new student bookings
                    </p>
                  </div>
                  <Switch
                    checked={profileData.availability.isAvailable}
                    onCheckedChange={(checked) => updateField('availability', 'isAvailable', checked)}
                    disabled={!isEditing}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Weekday Hours</Label>
                    <div className="space-y-2">
                      {profileData.availability.weekdays.map((time, index) => (
                        <div key={index} className="flex items-center justify-between p-2 border rounded">
                          <span>{time}</span>
                          {isEditing && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                const newWeekdays = profileData.availability.weekdays.filter((_, i) => i !== index);
                                updateField('availability', 'weekdays', newWeekdays);
                              }}
                            >
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Weekend Hours</Label>
                    <div className="space-y-2">
                      {profileData.availability.weekends.map((time, index) => (
                        <div key={index} className="flex items-center justify-between p-2 border rounded">
                          <span>{time}</span>
                          {isEditing && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                const newWeekends = profileData.availability.weekends.filter((_, i) => i !== index);
                                updateField('availability', 'weekends', newWeekends);
                              }}
                            >
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select
                    value={profileData.availability.timezone}
                    onValueChange={(value) => updateField('availability', 'timezone', value)}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="IST">Indian Standard Time (IST)</SelectItem>
                      <SelectItem value="EST">Eastern Standard Time (EST)</SelectItem>
                      <SelectItem value="PST">Pacific Standard Time (PST)</SelectItem>
                      <SelectItem value="GMT">Greenwich Mean Time (GMT)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preferences Tab */}
          <TabsContent value="preferences" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Teaching Preferences
                </CardTitle>
                <CardDescription>
                  Configure your teaching preferences and settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="maxStudents">Maximum Students</Label>
                    <Input
                      id="maxStudents"
                      type="number"
                      value={profileData.preferences.maxStudents}
                      onChange={(e) => updateField('preferences', 'maxStudents', parseInt(e.target.value))}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sessionDuration">Session Duration (minutes)</Label>
                    <Select
                      value={profileData.preferences.sessionDuration.toString()}
                      onValueChange={(value) => updateField('preferences', 'sessionDuration', parseInt(value))}
                      disabled={!isEditing}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="45">45 minutes</SelectItem>
                        <SelectItem value="60">60 minutes</SelectItem>
                        <SelectItem value="90">90 minutes</SelectItem>
                        <SelectItem value="120">120 minutes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Preferred Student Levels</Label>
                  <div className="flex flex-wrap gap-2">
                    {profileData.preferences.preferredLevels.map((level, index) => (
                      <Badge key={index} variant="outline">
                        {level}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Auto-accept Bookings</Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically accept new session bookings
                      </p>
                    </div>
                    <Switch
                      checked={profileData.preferences.autoAcceptBookings}
                      onCheckedChange={(checked) => updateField('preferences', 'autoAcceptBookings', checked)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive email notifications for bookings and messages
                      </p>
                    </div>
                    <Switch
                      checked={profileData.preferences.emailNotifications}
                      onCheckedChange={(checked) => updateField('preferences', 'emailNotifications', checked)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>SMS Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive SMS notifications for urgent updates
                      </p>
                    </div>
                    <Switch
                      checked={profileData.preferences.smsNotifications}
                      onCheckedChange={(checked) => updateField('preferences', 'smsNotifications', checked)}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
