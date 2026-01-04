
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface CourseTabsProps {
  tabs: string[];
  activeTab: string;
  onTabClick: (tabName: string) => void;
}

export function CourseTabs({ tabs, activeTab, onTabClick }: CourseTabsProps) {
  return (
    <Tabs value={activeTab} onValueChange={onTabClick}>
      <TabsList className="grid w-full grid-cols-4">
        {tabs.map((tab) => (
          <TabsTrigger key={tab} value={tab}>
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
