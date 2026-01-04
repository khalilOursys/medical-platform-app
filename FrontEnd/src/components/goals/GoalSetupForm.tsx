
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, Target, BookOpen, MessageSquare, Upload } from 'lucide-react';

type GoalType = "courses" | "cme" | "hours" | "topic" | "discussions" | "content";

interface GoalFormData {
  type: GoalType;
  title: string;
  description: string;
  target: number;
  deadline: string;
  topic?: string;
}

const goalTypes = [
  { 
    value: "courses" as const, 
    label: "Complete X Courses", 
    icon: BookOpen,
    placeholder: "Number of courses to complete"
  },
  { 
    value: "cme" as const, 
    label: "Earn X CME Credits", 
    icon: Target,
    placeholder: "Number of CME credits to earn"
  },
  { 
    value: "hours" as const, 
    label: "Study X Hours Per Week", 
    icon: Clock,
    placeholder: "Hours per week"
  },
  { 
    value: "topic" as const, 
    label: "Master a Specific Topic", 
    icon: BookOpen,
    placeholder: "Proficiency level (1-10)"
  },
  { 
    value: "discussions" as const, 
    label: "Participate in X Discussions", 
    icon: MessageSquare,
    placeholder: "Number of discussions"
  },
  { 
    value: "content" as const, 
    label: "Contribute X Content Pieces", 
    icon: Upload,
    placeholder: "Number of content pieces"
  }
];

interface GoalSetupFormProps {
  onSubmit: (goal: GoalFormData) => void;
  onCancel: () => void;
}

export function GoalSetupForm({ onSubmit, onCancel }: GoalSetupFormProps) {
  const [formData, setFormData] = useState<GoalFormData>({
    type: "courses",
    title: "",
    description: "",
    target: 1,
    deadline: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate a title based on the goal type if not provided
    let title = formData.title;
    if (!title) {
      const goalType = goalTypes.find(gt => gt.value === formData.type);
      title = goalType?.label.replace('X', formData.target.toString()) || 'New Goal';
    }

    onSubmit({
      ...formData,
      title
    });
  };

  const handleTypeChange = (value: string) => {
    const goalType = value as GoalType;
    setFormData(prev => ({ 
      ...prev, 
      type: goalType,
      title: "",
      target: 1
    }));
  };

  const selectedGoalType = goalTypes.find(gt => gt.value === formData.type);

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="w-6 h-6 text-blue-600" />
          Set a New Learning Goal
        </CardTitle>
        <CardDescription>
          Define your learning objective and let our AI create a personalized roadmap for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Goal Type Selection */}
          <div className="space-y-2">
            <Label htmlFor="goalType">Goal Type</Label>
            <Select value={formData.type} onValueChange={handleTypeChange}>
              <SelectTrigger>
                <SelectValue placeholder="Choose your goal type" />
              </SelectTrigger>
              <SelectContent>
                {goalTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {/* Target Number */}
          <div className="space-y-2">
            <Label htmlFor="target">Target</Label>
            <Input
              id="target"
              type="number"
              min="1"
              value={formData.target}
              onChange={(e) => setFormData(prev => ({ ...prev, target: parseInt(e.target.value) || 1 }))}
              placeholder={selectedGoalType?.placeholder}
            />
          </div>

          {/* Topic Field (only for topic mastery goals) */}
          {formData.type === "topic" && (
            <div className="space-y-2">
              <Label htmlFor="topic">Specific Topic</Label>
              <Input
                id="topic"
                value={formData.topic || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, topic: e.target.value }))}
                placeholder="e.g., Cardiology, Emergency Medicine, Medical Ethics"
              />
            </div>
          )}

          {/* Custom Title (Optional) */}
          <div className="space-y-2">
            <Label htmlFor="title">Custom Title (Optional)</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Give your goal a personalized name"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Why is this goal important to you? Any specific focus areas?"
              rows={3}
            />
          </div>

          {/* Deadline */}
          <div className="space-y-2">
            <Label htmlFor="deadline">Target Completion Date</Label>
            <Input
              id="deadline"
              type="date"
              value={formData.deadline}
              onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              <Target className="w-4 h-4 mr-2" />
              Create Goal
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
