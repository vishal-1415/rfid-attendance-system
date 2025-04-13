
import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { StatSection } from "@/components/dashboard/StatSection";
import { ChartSection } from "@/components/dashboard/ChartSection";
import { FilterBar } from "@/components/dashboard/FilterBar";
import { TabSection } from "@/components/dashboard/TabSection";
import { generateInitialData, generateNewScan } from "@/lib/mock-data";
import { ScanData, FilterOptions } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

interface DashboardProps {
  className?: string;
}

export function Dashboard({ className }: DashboardProps) {
  const [data, setData] = useState<ScanData>(generateInitialData());
  const [filteredData, setFilteredData] = useState<ScanData>(data);
  const [isLoading, setIsLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  
  // Extract unique departments for filter options
  const departments = Array.from(
    new Set(data.departmentData.map(dept => dept.department))
  );

  // Apply filters to the data
  const applyFilters = useCallback((data: ScanData, filters: FilterOptions): ScanData => {
    let filteredRecentScans = [...data.recentScans];
    let filteredDuplicateScans = [...data.duplicateScans];
    
    // Filter by department
    if (filters.department && filters.department !== "all") {
      filteredRecentScans = filteredRecentScans.filter(
        scan => scan.department === filters.department
      );
      filteredDuplicateScans = filteredDuplicateScans.filter(
        scan => scan.department === filters.department
      );
    }
    
    // Filter by duplicate status
    if (filters.onlyDuplicates) {
      filteredRecentScans = filteredRecentScans.filter(scan => scan.isDuplicate);
    }
    
    // Filter by year 
    if (filters.year && filters.year !== "all") {
      // In real app, this would filter by student year
      // For our mock data, we'll simulate this for duplicate scans only
      filteredDuplicateScans = filteredDuplicateScans.filter(
        scan => scan.year.toString() === filters.year
      );
    }
    
    // Search by name or UID
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filteredRecentScans = filteredRecentScans.filter(
        scan => scan.name.toLowerCase().includes(query) || 
               scan.uid.toLowerCase().includes(query)
      );
      filteredDuplicateScans = filteredDuplicateScans.filter(
        scan => scan.name.toLowerCase().includes(query) || 
               scan.uid.toLowerCase().includes(query)
      );
    }
    
    return {
      ...data,
      recentScans: filteredRecentScans,
      duplicateScans: filteredDuplicateScans
    };
  }, []);

  // Handle filter changes
  const handleFilterChange = useCallback((filters: FilterOptions) => {
    setFilteredData(applyFilters(data, filters));
  }, [data, applyFilters]);

  // Handle data export
  const handleDataExport = () => {
    // In a real application, this would generate and download a CSV/Excel file
    toast.success("Data export started", {
      description: "Your data will be downloaded as a CSV file shortly."
    });
    
    // Simulate download delay
    setTimeout(() => {
      toast.success("Data exported successfully");
    }, 1500);
  };

  // Handle manual refresh
  const handleRefresh = useCallback(() => {
    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const newData = { ...data };
      
      // Add 1-3 new scans
      const scanCount = Math.floor(Math.random() * 3) + 1;
      for (let i = 0; i < scanCount; i++) {
        Object.assign(newData, generateNewScan(newData));
      }
      
      setData(newData);
      setFilteredData(newData);
      setIsLoading(false);
      
      toast.success("Dashboard refreshed", {
        description: `${scanCount} new scan${scanCount !== 1 ? 's' : ''} detected.`
      });
    }, 800);
  }, [data]);

  // Setup auto-refresh interval
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    
    if (autoRefresh) {
      intervalId = setInterval(() => {
        handleRefresh();
      }, 30000); // 30 seconds
    }
    
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [autoRefresh, handleRefresh]);

  // Handle auto-refresh toggle
  const toggleAutoRefresh = () => {
    setAutoRefresh(!autoRefresh);
    toast(autoRefresh ? "Auto-refresh disabled" : "Auto-refresh enabled", {
      description: autoRefresh 
        ? "You will need to refresh manually." 
        : "Dashboard will refresh every 30 seconds."
    });
  };

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <div className="flex space-x-2 items-center">
          <Button 
            variant={autoRefresh ? "default" : "outline"} 
            onClick={toggleAutoRefresh}
            size="sm"
          >
            {autoRefresh ? "Auto-Refresh On" : "Auto-Refresh Off"}
          </Button>
          <span className="text-sm text-muted-foreground hidden md:inline">
            {autoRefresh ? "Refreshes every 30s" : ""}
          </span>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={handleRefresh}
            disabled={isLoading}
            className={cn(isLoading && "animate-spin")}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <StatSection 
        classroomScans={data.classroomScans}
        messScans={data.messScans}
        duplicateScans={data.duplicateScansCount}
        uniqueStudents={data.uniqueStudents}
        isLoading={isLoading}
      />

      <FilterBar 
        onFilterChange={handleFilterChange}
        onDataExport={handleDataExport}
        onRefresh={handleRefresh}
        departments={departments}
      />

      <ChartSection 
        classroomScans={data.classroomScans}
        messScans={data.messScans}
        departmentData={data.departmentData}
        scansOverTime={data.scansOverTime}
      />

      <TabSection data={filteredData} />
    </div>
  );
}
