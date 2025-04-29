import { ScanData } from "@/lib/types";
import { getRandomInt } from "@/lib/utils/date-utils";
import { names } from "@/lib/utils/constants";
import { generateStudent } from "@/lib/generators/student-generator";
import { 
  generateDuplicateScans, 
  generateDepartmentData,
  generateScansOverTime,
  generateRecentScans
} from "@/lib/generators/stats-generator";

// Generate the initial dataset
export const generateInitialData = (): ScanData => {
  const students = Array.from({ length: 50 }, (_, i) => generateStudent(i));
  const duplicateScansArray = generateDuplicateScans(students, 8);
  const departmentData = generateDepartmentData(students);
  const scansOverTime = generateScansOverTime();
  const recentScans = generateRecentScans(students, duplicateScansArray);
  
  // Calculate summary statistics
  const classroomScans = students.reduce((total, student) => 
    total + student.scanHistory.filter(scan => scan.location === "classroom").length, 0);
  
  const messScans = students.reduce((total, student) => 
    total + student.scanHistory.filter(scan => scan.location === "mess").length, 0);
  
  return {
    classroomScans,
    messScans,
    duplicateScansCount: duplicateScansArray.length,
    uniqueStudents: students.length,
    scansOverTime,
    departmentData,
    recentScans,
    duplicateScans: duplicateScansArray
  };
};

// Function to generate new scan data for updates
export const generateNewScan = (existingData: ScanData): ScanData => {
  const newData = {...existingData};
  const locations = ["classroom", "mess"] as const;
  const randomLocation = locations[getRandomInt(0, 1)];
  const isDuplicate = Math.random() > 0.85;
  
  // Update scan counts
  if (randomLocation === "classroom") {
    newData.classroomScans += 1;
  } else {
    newData.messScans += 1;
  }
  
  // Create a new scan record
  const departmentIndex = getRandomInt(0, newData.departmentData.length - 1);
  const department = newData.departmentData[departmentIndex].department;
  const uid = `ST${100 + getRandomInt(0, 100)}`;
  const name = names[getRandomInt(0, names.length - 1)];
  
  // Add to recent scans
  newData.recentScans.unshift({
    uid,
    name,
    department,
    location: randomLocation,
    timestamp: new Date().toISOString(),
    isDuplicate
  });
  
  // Keep only 20 most recent scans
  newData.recentScans = newData.recentScans.slice(0, 20);
  
  // Add to duplicate scans if it's a duplicate
  if (isDuplicate && randomLocation === "mess") {
    newData.duplicateScansCount += 1;
    
    newData.duplicateScans.unshift({
      uid,
      name,
      department,
      year: getRandomInt(1, 4),
      timestamp: new Date().toISOString(),
    });
  }
  
  // Update department counts occasionally
  if (Math.random() > 0.7) {
    newData.departmentData[departmentIndex].count += 1;
  }
  
  // Update scans over time
  const lastTimeIndex = newData.scansOverTime.length - 1;
  if (lastTimeIndex >= 0) {
    if (randomLocation === "classroom") {
      newData.scansOverTime[lastTimeIndex].classroom += 1;
    } else {
      newData.scansOverTime[lastTimeIndex].mess += 1;
    }
  }
  
  return newData;
};
