
import { useState } from 'react';
import { Edit2, Save, X, Link, Linkedin, Globe, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function SocialContactSection() {
  const [isEditing, setIsEditing] = useState(false);
  const [socialInfo, setSocialInfo] = useState({
    linkedinUrl: 'https://linkedin.com/in/ameur-essouayed',
    researchGateUrl: 'https://researchgate.net/profile/ameur-essouayed',
    websiteUrl: 'https://dr-ameur-cardiology.com',
    publicEmail: 'contact@dr-ameur-cardiology.com'
  });

  const [tempInfo, setTempInfo] = useState(socialInfo);

  const handleSave = () => {
    setSocialInfo(tempInfo);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempInfo(socialInfo);
    setIsEditing(false);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Link className="w-5 h-5" />
              Social & Contact Information
            </CardTitle>
            <CardDescription>
              Optional: Connect with colleagues and patients
            </CardDescription>
          </div>
          {!isEditing && (
            <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
              <Edit2 className="w-4 h-4 mr-2" />
              Edit
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="linkedinUrl">LinkedIn Profile</Label>
              <Input
                id="linkedinUrl"
                type="url"
                value={tempInfo.linkedinUrl}
                onChange={(e) => setTempInfo(prev => ({ ...prev, linkedinUrl: e.target.value }))}
                placeholder="https://linkedin.com/in/your-profile"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="researchGateUrl">ResearchGate Profile</Label>
              <Input
                id="researchGateUrl"
                type="url"
                value={tempInfo.researchGateUrl}
                onChange={(e) => setTempInfo(prev => ({ ...prev, researchGateUrl: e.target.value }))}
                placeholder="https://researchgate.net/profile/your-profile"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="websiteUrl">Personal Website</Label>
              <Input
                id="websiteUrl"
                type="url"
                value={tempInfo.websiteUrl}
                onChange={(e) => setTempInfo(prev => ({ ...prev, websiteUrl: e.target.value }))}
                placeholder="https://your-website.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="publicEmail">Public Contact Email</Label>
              <Input
                id="publicEmail"
                type="email"
                value={tempInfo.publicEmail}
                onChange={(e) => setTempInfo(prev => ({ ...prev, publicEmail: e.target.value }))}
                placeholder="contact@your-email.com"
              />
            </div>
            <div className="flex gap-2 pt-4">
              <Button size="sm" onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
              <Button size="sm" variant="outline" onClick={handleCancel}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {socialInfo.linkedinUrl && (
              <div className="flex items-center gap-3">
                <Linkedin className="w-4 h-4 text-blue-600" />
                <div>
                  <div className="text-sm text-gray-500">LinkedIn</div>
                  <a 
                    href={socialInfo.linkedinUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    View LinkedIn Profile
                  </a>
                </div>
              </div>
            )}
            {socialInfo.researchGateUrl && (
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-green-600" />
                <div>
                  <div className="text-sm text-gray-500">ResearchGate</div>
                  <a 
                    href={socialInfo.researchGateUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-green-600 hover:underline"
                  >
                    View Research Profile
                  </a>
                </div>
              </div>
            )}
            {socialInfo.websiteUrl && (
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-500">Personal Website</div>
                  <a 
                    href={socialInfo.websiteUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    Visit Website
                  </a>
                </div>
              </div>
            )}
            {socialInfo.publicEmail && (
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-500">Public Contact</div>
                  <a 
                    href={`mailto:${socialInfo.publicEmail}`}
                    className="text-blue-600 hover:underline"
                  >
                    {socialInfo.publicEmail}
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
