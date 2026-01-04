
import { useState } from 'react';
import { Edit2, Save, X, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

export function AboutMeSection() {
  const [isEditing, setIsEditing] = useState(false);
  const [aboutMe, setAboutMe] = useState(
    `I am a dedicated cardiologist with over 15 years of experience in cardiovascular medicine. My passion lies in providing comprehensive cardiac care and advancing medical education through innovative teaching methods.

I specialize in interventional cardiology and have performed over 2,000 cardiac procedures. I am committed to staying at the forefront of medical advances and enjoy sharing knowledge with the next generation of healthcare professionals.

When I'm not in the clinic or operating room, I enjoy medical research, particularly in the areas of preventive cardiology and cardiac rehabilitation. I have published numerous papers in peer-reviewed journals and regularly speak at international medical conferences.`
  );

  const [tempAboutMe, setTempAboutMe] = useState(aboutMe);

  const handleSave = () => {
    setAboutMe(tempAboutMe);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempAboutMe(aboutMe);
    setIsEditing(false);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            About Me
          </CardTitle>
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
              <Textarea
                value={tempAboutMe}
                onChange={(e) => setTempAboutMe(e.target.value)}
                className="min-h-[200px]"
                placeholder="Tell us about yourself, your professional background, interests, and what drives your passion for medicine..."
              />
              <div className="text-sm text-gray-500 text-right">
                {tempAboutMe.length} / 1000 characters
              </div>
            </div>
            <div className="flex gap-2">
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
          <div className="prose dark:prose-invert max-w-none">
            <p className="whitespace-pre-line text-gray-700 dark:text-gray-300 leading-relaxed">
              {aboutMe}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
