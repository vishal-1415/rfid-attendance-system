
import { useState } from "react";
import { Camera, Download, User } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { DuplicateScan } from "@/lib/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CameraDialog } from "./CameraDialog";

interface DuplicateScansTableProps {
  scans: DuplicateScan[];
}

export function DuplicateScansTable({ scans }: DuplicateScansTableProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState("");

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  };

  const handleCameraClick = (name: string) => {
    setSelectedStudent(name);
    setDialogOpen(true);
  };

  return (
    <div className="rounded-md border">
      <CameraDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen} 
        studentName={selectedStudent} 
      />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>UID</TableHead>
            <TableHead className="hidden md:table-cell">Department</TableHead>
            <TableHead className="hidden md:table-cell">Year</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {scans.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-4 text-muted-foreground">
                No duplicate scans detected
              </TableCell>
            </TableRow>
          ) : (
            scans.map((scan) => (
              <TableRow key={`${scan.uid}-${scan.timestamp}`} className="bg-danger-50">
                <TableCell>
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-danger-100 text-danger-700">
                      <User className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                </TableCell>
                <TableCell>{scan.name}</TableCell>
                <TableCell className="font-medium">{scan.uid}</TableCell>
                <TableCell className="hidden md:table-cell">{scan.department}</TableCell>
                <TableCell className="hidden md:table-cell">{scan.year}</TableCell>
                <TableCell>{formatTime(scan.timestamp)}</TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="h-8 w-8 p-0"
                      onClick={() => handleCameraClick(scan.name)}
                    >
                      <Camera className="h-4 w-4" />
                      <span className="sr-only">View Camera</span>
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                      <Download className="h-4 w-4" />
                      <span className="sr-only">Download</span>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
