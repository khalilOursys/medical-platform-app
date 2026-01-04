
import { useState } from 'react';
import { Edit2, Save, X, Briefcase, GraduationCap, Award, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function ProfessionalInfoSection() {
  const [isEditing, setIsEditing] = useState(false);
  const [professionalInfo, setProfessionalInfo] = useState({
    specialty: 'Cardiology',
    licenseNumber: 'MD-TN-2010-4567',
    affiliation: 'Tunis University Hospital',
    yearsOfExperience: '15',
    degrees: 'MD, PhD in Cardiovascular Medicine',
    certifications: 'Board Certified Cardiologist, European Society of Cardiology Member'
  });

  const [tempInfo, setTempInfo] = useState(professionalInfo);

  const handleSave = () => {
    setProfessionalInfo(tempInfo);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempInfo(professionalInfo);
    setIsEditing(false);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="w-5 h-5" />
            Professional Information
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
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="specialty">Primary Specialty</Label>
                <Input
                  id="specialty"
                  value={tempInfo.specialty}
                  onChange={(e) => setTempInfo(prev => ({ ...prev, specialty: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="yearsOfExperience">Years of Experience</Label>
                <Input
                  id="yearsOfExperience"
                  type="number"
                  value={tempInfo.yearsOfExperience}
                  onChange={(e) => setTempInfo(prev => ({ ...prev, yearsOfExperience: e.target.value }))}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="licenseNumber">Medical License Number</Label>
              <Input
                id="licenseNumber"
                value={tempInfo.licenseNumber}
                onChange={(e) => setTempInfo(prev => ({ ...prev, licenseNumber: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="affiliation">Hospital/Institution</Label>
              <Input
                id="affiliation"
                value={tempInfo.affiliation}
                onChange={(e) => setTempInfo(prev => ({ ...prev, affiliation: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="degrees">Academic Degrees</Label>
              <Input
                id="degrees"
                value={tempInfo.degrees}
                onChange={(e) => setTempInfo(prev => ({ ...prev, degrees: e.target.value }))}
                placeholder="e.g., MD, PhD, MS"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="certifications">Professional Certifications</Label>
              <textarea
                id="certifications"
                value={tempInfo.certifications}
                onChange={(e) => setTempInfo(prev => ({ ...prev, certifications: e.target.value }))}
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="List your professional certifications..."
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
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Briefcase className="w-4 h-4 text-gray-500 mt-1" />
                <div>
                  <div className="text-sm text-gray-500">Primary Specialty</div>
                  <div className="font-medium">{professionalInfo.specialty}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="w-4 h-4 text-gray-500 mt-1" />
                <div>
                  <div className="text-sm text-gray-500">Years of Experience</div>
                  <div className="font-medium">{professionalInfo.yearsOfExperience} years</div>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Building className="w-4 h-4 text-gray-500 mt-1" />
              <div>
                <div className="text-sm text-gray-500">Hospital/Institution</div>
                <div className="font-medium">{professionalInfo.affiliation}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <GraduationCap className="w-4 h-4 text-gray-500 mt-1" />
              <div>
                <div className="text-sm text-gray-500">Academic Degrees</div>
                <div className="font-medium">{professionalInfo.degrees}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Award className="w-4 h-4 text-gray-500 mt-1" />
              <div>
                <div className="text-sm text-gray-500">Professional Certifications</div>
                <div className="font-medium">{professionalInfo.certifications}</div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
