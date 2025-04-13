
import { BookOpen, Utensils, AlertCircle } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface RecentScan {
  uid: string;
  name: string;
  department: string;
  location: "classroom" | "mess";
  timestamp: string;
  isDuplicate: boolean;
}

interface RecentScansTableProps {
  scans: RecentScan[];
}

export function RecentScansTable({ scans }: RecentScansTableProps) {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>UID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead className="hidden md:table-cell">Department</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {scans.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-4 text-muted-foreground">
                No recent scans
              </TableCell>
            </TableRow>
          ) : (
            scans.map((scan) => (
              <TableRow 
                key={`${scan.uid}-${scan.timestamp}`}
                className={cn(
                  scan.isDuplicate && "bg-danger-50"
                )}
              >
                <TableCell className="font-medium">{scan.uid}</TableCell>
                <TableCell>{scan.name}</TableCell>
                <TableCell className="hidden md:table-cell">{scan.department}</TableCell>
                <TableCell>
                  <div className="flex items-center">
                    {scan.location === "classroom" ? (
                      <BookOpen className="h-4 w-4 mr-1 text-success-600" />
                    ) : (
                      <Utensils className="h-4 w-4 mr-1 text-warning-600" />
                    )}
                    {scan.location}
                  </div>
                </TableCell>
                <TableCell>{formatTime(scan.timestamp)}</TableCell>
                <TableCell>
                  {scan.isDuplicate ? (
                    <div className="flex items-center text-danger-600">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      Duplicate
                    </div>
                  ) : (
                    <span className="text-success-600">Valid</span>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
