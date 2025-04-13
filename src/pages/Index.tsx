
import { Dashboard } from "@/components/dashboard/Dashboard";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-6 px-4 md:px-6">
        <div className="flex flex-col">
          <div className="flex-1 space-y-4">
            <div className="border-b pb-4">
              <h1 className="text-2xl md:text-4xl font-bold tracking-tight">
                RFID Student Attendance & Mess Management
              </h1>
              <p className="text-muted-foreground mt-1">
                Real-time monitoring system for student attendance and mess food management
              </p>
            </div>
            <Dashboard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
