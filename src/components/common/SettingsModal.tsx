import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Moon, Sun, Eye, Hand, Zap, Target, Volume2, Camera } from "lucide-react";

interface SettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const SettingsModal = ({ open, onOpenChange }: SettingsModalProps) => {
  // Settings state - in real app this would be in global state/context
  const [settings, setSettings] = useState({
    theme: "system", // "light", "dark", "system"
    overlays: true,
    handTracking: true,
    fullBodyTracking: false,
    mode: "accuracy", // "speed", "accuracy" 
    confidence: [75], // confidence threshold
    soundEffects: true,
    voiceFeedback: false,
    cameraQuality: "high", // "low", "medium", "high"
    autoSave: true,
    showProgress: true
  });

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const resetToDefaults = () => {
    setSettings({
      theme: "system",
      overlays: true,
      handTracking: true,
      fullBodyTracking: false,
      mode: "accuracy",
      confidence: [75],
      soundEffects: true,
      voiceFeedback: false,
      cameraQuality: "high",
      autoSave: true,
      showProgress: true
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="text-2xl">⚙️</div>
            Application Settings
          </DialogTitle>
          <DialogDescription>
            Customize your mudra recognition experience
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Appearance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Sun className="w-5 h-5" />
                Appearance
              </CardTitle>
              <CardDescription>Customize the visual appearance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="theme" className="text-sm font-medium">
                  Theme
                </Label>
                <Select value={settings.theme} onValueChange={(value) => updateSetting("theme", value)}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">
                      <div className="flex items-center gap-2">
                        <Sun className="w-4 h-4" />
                        Light
                      </div>
                    </SelectItem>
                    <SelectItem value="dark">
                      <div className="flex items-center gap-2">
                        <Moon className="w-4 h-4" />
                        Dark
                      </div>
                    </SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="overlays" className="text-sm font-medium">
                    Show Overlays
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Display hand landmarks and detection overlays
                  </p>
                </div>
                <Switch
                  id="overlays"
                  checked={settings.overlays}
                  onCheckedChange={(checked) => updateSetting("overlays", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="progress" className="text-sm font-medium">
                    Show Progress Indicators
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Display progress bars and completion status
                  </p>
                </div>
                <Switch
                  id="progress"
                  checked={settings.showProgress}
                  onCheckedChange={(checked) => updateSetting("showProgress", checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Detection Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Eye className="w-5 h-5" />
                Detection Settings
              </CardTitle>
              <CardDescription>Configure AI recognition behavior</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="hand-tracking" className="text-sm font-medium">
                    Hand Tracking
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Track hand landmarks for mudra detection
                  </p>
                </div>
                <Switch
                  id="hand-tracking"
                  checked={settings.handTracking}
                  onCheckedChange={(checked) => updateSetting("handTracking", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="body-tracking" className="text-sm font-medium">
                    Full Body Tracking
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Include body posture in analysis
                  </p>
                </div>
                <Switch
                  id="body-tracking"
                  checked={settings.fullBodyTracking}
                  onCheckedChange={(checked) => updateSetting("fullBodyTracking", checked)}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="mode" className="text-sm font-medium">
                    Detection Mode
                  </Label>
                  <div className="flex gap-2">
                    <Badge 
                      variant={settings.mode === "speed" ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => updateSetting("mode", "speed")}
                    >
                      <Zap className="w-3 h-3 mr-1" />
                      Speed
                    </Badge>
                    <Badge 
                      variant={settings.mode === "accuracy" ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => updateSetting("mode", "accuracy")}
                    >
                      <Target className="w-3 h-3 mr-1" />
                      Accuracy
                    </Badge>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Speed mode processes faster but may be less accurate
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="confidence" className="text-sm font-medium">
                    Confidence Threshold
                  </Label>
                  <span className="text-sm font-medium">{settings.confidence[0]}%</span>
                </div>
                <Slider
                  id="confidence"
                  min={50}
                  max={95}
                  step={5}
                  value={settings.confidence}
                  onValueChange={(value) => updateSetting("confidence", value)}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground">
                  Minimum confidence required for mudra recognition
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Audio & Camera */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Camera className="w-5 h-5" />
                Audio & Camera
              </CardTitle>
              <CardDescription>Configure multimedia settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="camera-quality" className="text-sm font-medium">
                  Camera Quality
                </Label>
                <Select 
                  value={settings.cameraQuality} 
                  onValueChange={(value) => updateSetting("cameraQuality", value)}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low (480p)</SelectItem>
                    <SelectItem value="medium">Medium (720p)</SelectItem>
                    <SelectItem value="high">High (1080p)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="sound-effects" className="text-sm font-medium">
                    Sound Effects
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Play sounds for recognition events
                  </p>
                </div>
                <Switch
                  id="sound-effects"
                  checked={settings.soundEffects}
                  onCheckedChange={(checked) => updateSetting("soundEffects", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="voice-feedback" className="text-sm font-medium">
                    Voice Feedback
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Spoken mudra names and corrections
                  </p>
                </div>
                <Switch
                  id="voice-feedback"
                  checked={settings.voiceFeedback}
                  onCheckedChange={(checked) => updateSetting("voiceFeedback", checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Data & Privacy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Hand className="w-5 h-5" />
                Data & Privacy
              </CardTitle>
              <CardDescription>Manage your practice data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="auto-save" className="text-sm font-medium">
                    Auto-save Progress
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Automatically save practice sessions
                  </p>
                </div>
                <Switch
                  id="auto-save"
                  checked={settings.autoSave}
                  onCheckedChange={(checked) => updateSetting("autoSave", checked)}
                />
              </div>
            </CardContent>
          </Card>

          <Separator />

          {/* Actions */}
          <div className="flex justify-between">
            <Button variant="outline" onClick={resetToDefaults}>
              Reset to Defaults
            </Button>
            <Button onClick={() => onOpenChange(false)} className="bg-gradient-primary">
              Save Settings
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};