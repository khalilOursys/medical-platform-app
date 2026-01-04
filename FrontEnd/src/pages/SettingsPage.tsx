import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Bell, Eye, Shield, Mic, Camera, Volume2, Palette } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();
  
  // Notification settings state
  const [emailNotifications, setEmailNotifications] = useState({
    courseAnnouncements: true,
    messages: true,
    systemAnnouncements: true,
  });
  const [inAppNotifications, setInAppNotifications] = useState(true);
  
  // Appearance settings state
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [language, setLanguage] = useState("english");
  
  // Privacy settings state
  const [profileVisibility, setProfileVisibility] = useState("public");
  
  // Security settings state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // Audio/Video settings state
  const [microphoneAccess, setMicrophoneAccess] = useState(false);
  const [selectedMicrophone, setSelectedMicrophone] = useState("");
  const [selectedWebcam, setSelectedWebcam] = useState("");
  const [selectedSpeaker, setSelectedSpeaker] = useState("");
  
  // Available devices
  const [audioInputDevices, setAudioInputDevices] = useState<MediaDeviceInfo[]>([]);
  const [videoInputDevices, setVideoInputDevices] = useState<MediaDeviceInfo[]>([]);
  const [audioOutputDevices, setAudioOutputDevices] = useState<MediaDeviceInfo[]>([]);

  // Get available media devices
  useEffect(() => {
    const getDevices = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        setAudioInputDevices(devices.filter(device => device.kind === 'audioinput' && device.deviceId));
        setVideoInputDevices(devices.filter(device => device.kind === 'videoinput' && device.deviceId));
        setAudioOutputDevices(devices.filter(device => device.kind === 'audiooutput' && device.deviceId));
      } catch (error) {
        console.log('Error getting media devices:', error);
      }
    };
    
    getDevices();
  }, []);

  const handleSaveSettings = () => {
    toast({
      title: "Settings saved",
      description: "Your preferences have been updated successfully.",
    });
  };

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      toast({
        title: "Error",
        description: "New passwords don't match.",
        variant: "destructive",
      });
      return;
    }
    
    if (newPassword.length < 8) {
      toast({
        title: "Error",
        description: "Password must be at least 8 characters long.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Password updated",
      description: "Your password has been changed successfully.",
    });
    
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your account preferences and customize your E-Learn experience.
          </p>
        </div>

        <div className="space-y-6">
          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notification Settings
              </CardTitle>
              <CardDescription>
                Control how and when you receive notifications from E-Learn.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <h4 className="font-medium">Email Notifications</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="course-announcements">New Course/Webinar Announcements</Label>
                    <Switch
                      id="course-announcements"
                      checked={emailNotifications.courseAnnouncements}
                      onCheckedChange={(checked) =>
                        setEmailNotifications(prev => ({ ...prev, courseAnnouncements: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="messages">New Messages/Replies</Label>
                    <Switch
                      id="messages"
                      checked={emailNotifications.messages}
                      onCheckedChange={(checked) =>
                        setEmailNotifications(prev => ({ ...prev, messages: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="system-announcements">Important System Announcements</Label>
                    <Switch
                      id="system-announcements"
                      checked={emailNotifications.systemAnnouncements}
                      onCheckedChange={(checked) =>
                        setEmailNotifications(prev => ({ ...prev, systemAnnouncements: checked }))
                      }
                    />
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="in-app-notifications">In-App Notifications</Label>
                  <p className="text-sm text-gray-500">Receive notifications within the E-Learn application</p>
                </div>
                <Switch
                  id="in-app-notifications"
                  checked={inAppNotifications}
                  onCheckedChange={setInAppNotifications}
                />
              </div>
            </CardContent>
          </Card>

          {/* Appearance Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Appearance & Display
              </CardTitle>
              <CardDescription>
                Customize how E-Learn looks and feels.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Theme</Label>
                  <p className="text-sm text-gray-500">Choose between light and dark mode</p>
                </div>
                <Button
                  variant="outline"
                  onClick={toggleTheme}
                  className="capitalize"
                >
                  {theme === "light" ? "Switch to Dark" : "Switch to Light"}
                </Button>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="language">Language</Label>
                  <p className="text-sm text-gray-500">Select your preferred display language</p>
                </div>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="french">French</SelectItem>
                    <SelectItem value="spanish">Spanish</SelectItem>
                    <SelectItem value="german">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Privacy Settings
              </CardTitle>
              <CardDescription>
                Control who can see your profile and activity.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="profile-visibility">Profile Visibility</Label>
                  <p className="text-sm text-gray-500">Control who can view your profile</p>
                </div>
                <Select value={profileVisibility} onValueChange={setProfileVisibility}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Security Settings
              </CardTitle>
              <CardDescription>
                Keep your account secure by managing your password.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input
                  id="current-password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter your current password"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter your new password"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your new password"
                />
              </div>
              <Button onClick={handlePasswordChange} className="w-full">
                Update Password
              </Button>
            </CardContent>
          </Card>

          {/* Audio/Video Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Audio/Video Settings
              </CardTitle>
              <CardDescription>
                Configure your microphone, webcam, and audio output for interactive features.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="microphone-access">Allow Microphone Access</Label>
                  <p className="text-sm text-gray-500">Enable microphone for webinars and voice features</p>
                </div>
                <Switch
                  id="microphone-access"
                  checked={microphoneAccess}
                  onCheckedChange={setMicrophoneAccess}
                />
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mic className="w-4 h-4" />
                    <Label>Select Microphone</Label>
                  </div>
                  <Select value={selectedMicrophone} onValueChange={setSelectedMicrophone}>
                    <SelectTrigger className="w-60">
                      <SelectValue placeholder="Choose microphone" />
                    </SelectTrigger>
                    <SelectContent>
                      {audioInputDevices.map((device) => (
                        <SelectItem key={device.deviceId} value={device.deviceId || `mic-${Math.random()}`}>
                          {device.label || `Microphone ${device.deviceId?.slice(0, 8) || 'Unknown'}`}
                        </SelectItem>
                      ))}
                      {audioInputDevices.length === 0 && (
                        <SelectItem value="no-microphones" disabled>No microphones detected</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Camera className="w-4 h-4" />
                    <Label>Select Webcam</Label>
                  </div>
                  <Select value={selectedWebcam} onValueChange={setSelectedWebcam}>
                    <SelectTrigger className="w-60">
                      <SelectValue placeholder="Choose webcam" />
                    </SelectTrigger>
                    <SelectContent>
                      {videoInputDevices.map((device) => (
                        <SelectItem key={device.deviceId} value={device.deviceId || `cam-${Math.random()}`}>
                          {device.label || `Camera ${device.deviceId?.slice(0, 8) || 'Unknown'}`}
                        </SelectItem>
                      ))}
                      {videoInputDevices.length === 0 && (
                        <SelectItem value="no-cameras" disabled>No cameras detected</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4" />
                    <Label>Sound Output Device</Label>
                  </div>
                  <Select value={selectedSpeaker} onValueChange={setSelectedSpeaker}>
                    <SelectTrigger className="w-60">
                      <SelectValue placeholder="Choose audio output" />
                    </SelectTrigger>
                    <SelectContent>
                      {audioOutputDevices.map((device) => (
                        <SelectItem key={device.deviceId} value={device.deviceId || `speaker-${Math.random()}`}>
                          {device.label || `Speaker ${device.deviceId?.slice(0, 8) || 'Unknown'}`}
                        </SelectItem>
                      ))}
                      {audioOutputDevices.length === 0 && (
                        <SelectItem value="no-speakers" disabled>No audio outputs detected</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button onClick={handleSaveSettings} size="lg">
              Save All Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
