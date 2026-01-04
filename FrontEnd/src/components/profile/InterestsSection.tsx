
import { useState } from 'react';
import { Edit2, Save, X, Heart, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

export function InterestsSection() {
  const [isEditing, setIsEditing] = useState(false);
  const [interests, setInterests] = useState({
    medicalAreas: ['Cardiology', 'Emergency Medicine', 'Medical Ethics', 'Interventional Procedures', 'Preventive Medicine'],
    contentStyles: ['Video Lectures', 'Case Studies', 'Interactive Quizzes', 'Research Papers']
  });

  const [tempInterests, setTempInterests] = useState(interests);
  const [newInterest, setNewInterest] = useState('');

  const handleSave = () => {
    setInterests(tempInterests);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempInterests(interests);
    setIsEditing(false);
  };

  const addInterest = (type: 'medicalAreas' | 'contentStyles') => {
    if (newInterest.trim() && !tempInterests[type].includes(newInterest.trim())) {
      setTempInterests(prev => ({
        ...prev,
        [type]: [...prev[type], newInterest.trim()]
      }));
      setNewInterest('');
    }
  };

  const removeInterest = (type: 'medicalAreas' | 'contentStyles', index: number) => {
    setTempInterests(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const toggleContentStyle = (style: string) => {
    setTempInterests(prev => ({
      ...prev,
      contentStyles: prev.contentStyles.includes(style)
        ? prev.contentStyles.filter(s => s !== style)
        : [...prev.contentStyles, style]
    }));
  };

  const availableContentStyles = [
    'Video Lectures',
    'Case Studies', 
    'Interactive Quizzes',
    'Research Papers',
    'Webinars',
    'Simulations',
    'Podcasts',
    'Infographics'
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5" />
              Interests & Preferences
            </CardTitle>
            <CardDescription>
              Help us personalize your learning experience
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
      <CardContent className="space-y-6">
        {/* Medical Areas of Interest */}
        <div>
          <h4 className="font-medium text-gray-900 dark:text-white mb-3">
            Areas of Medical Interest
          </h4>
          {isEditing ? (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {tempInterests.medicalAreas.map((area, index) => (
                  <Badge key={index} variant="secondary" className="flex items-center gap-1">
                    {area}
                    <button
                      onClick={() => removeInterest('medicalAreas', index)}
                      className="ml-1 hover:text-red-600"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Add new medical interest..."
                  value={newInterest}
                  onChange={(e) => setNewInterest(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addInterest('medicalAreas')}
                />
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => addInterest('medicalAreas')}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {interests.medicalAreas.map((area, index) => (
                <Badge key={index} variant="secondary">
                  {area}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Content Preferences */}
        <div>
          <h4 className="font-medium text-gray-900 dark:text-white mb-3">
            Preferred Content Formats
          </h4>
          {isEditing ? (
            <div className="grid grid-cols-2 gap-2">
              {availableContentStyles.map((style) => (
                <label key={style} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tempInterests.contentStyles.includes(style)}
                    onChange={() => toggleContentStyle(style)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm">{style}</span>
                </label>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {interests.contentStyles.map((style, index) => (
                <Badge key={index} variant="outline">
                  {style}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {isEditing && (
          <div className="flex gap-2 pt-4 border-t">
            <Button size="sm" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
            <Button size="sm" variant="outline" onClick={handleCancel}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
