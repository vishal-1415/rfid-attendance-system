
import { Users, BookOpen, Utensils, AlertCircle } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";

interface StatSectionProps {
  classroomScans: number;
  messScans: number;
  duplicateScans: number;
  uniqueStudents: number;
  isLoading?: boolean;
}

export function StatSection({ 
  classroomScans,
  messScans,
  duplicateScans,
  uniqueStudents,
  isLoading = false
}: StatSectionProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Classroom Scans"
        value={classroomScans}
        icon={<BookOpen className="h-5 w-5" />}
        variant="success"
        isLoading={isLoading}
      />
      <StatCard
        title="Mess Scans"
        value={messScans}
        icon={<Utensils className="h-5 w-5" />}
        variant="success"
        isLoading={isLoading}
      />
      <StatCard
        title="Duplicate Scans"
        value={duplicateScans}
        icon={<AlertCircle className="h-5 w-5" />}
        variant="danger"
        isLoading={isLoading}
      />
      <StatCard
        title="Unique Students"
        value={uniqueStudents}
        icon={<Users className="h-5 w-5" />}
        variant="default"
        isLoading={isLoading}
      />
    </div>
  );
}
