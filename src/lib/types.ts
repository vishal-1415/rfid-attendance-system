
export interface Student {
  uid: string;
  name: string;
  department: string;
  year: number;
  lastScan: {
    location: "classroom" | "mess";
    timestamp: string;
  };
  scanHistory: {
    location: "classroom" | "mess";
    timestamp: string;
  }[];
}

export interface DuplicateScan {
  uid: string;
  name: string;
  department: string;
  year: number;
  timestamp: string;
  imageUrl?: string;
}

export interface ScanData {
  classroomScans: number;
  messScans: number;
  duplicateScansCount: number; // Renamed to avoid naming conflict
  uniqueStudents: number;
  scansOverTime: {
    time: string;
    classroom: number;
    mess: number;
  }[];
  departmentData: {
    department: string;
    count: number;
  }[];
  recentScans: {
    uid: string;
    name: string;
    department: string;
    location: "classroom" | "mess";
    timestamp: string;
    isDuplicate: boolean;
  }[];
  duplicateScans: DuplicateScan[]; // This is the array of duplicate scans
}

export type FilterOptions = {
  date: string;
  department: string;
  year: string;
  onlyDuplicates: boolean;
  searchQuery: string;
};
