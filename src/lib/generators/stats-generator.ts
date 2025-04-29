
import { DuplicateScan, Student } from "@/lib/types";
import { getRandomInt, getRandomTime, generateTimeIncrements } from "@/lib/utils/date-utils";

// Generate duplicate scan entries
export const generateDuplicateScans = (students: Student[], count: number): DuplicateScan[] => {
  const duplicateScans: DuplicateScan[] = [];
  
  for (let i = 0; i < count; i++) {
    const student = students[getRandomInt(0, students.length - 1)];
    duplicateScans.push({
      uid: student.uid,
      name: student.name,
      department: student.department,
      year: student.year,
      timestamp: getRandomTime(4),
    });
  }
  
  // Sort by timestamp, most recent first
  duplicateScans.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  
  return duplicateScans;
};

// Generate department data
export const generateDepartmentData = (students: Student[]) => {
  const departmentCounts: Record<string, number> = {};
  
  students.forEach(student => {
    if (departmentCounts[student.department]) {
      departmentCounts[student.department] += 1;
    } else {
      departmentCounts[student.department] = 1;
    }
  });
  
  return Object.keys(departmentCounts).map(department => ({
    department,
    count: departmentCounts[department]
  }));
};

// Generate scans over time data
export const generateScansOverTime = () => {
  const timePoints = generateTimeIncrements();
  
  return timePoints.map(time => ({
    time,
    classroom: getRandomInt(5, 30),
    mess: getRandomInt(5, 25)
  }));
};

// Generate recent scans
export const generateRecentScans = (students: Student[], duplicateScansArray: DuplicateScan[]) => {
  const recentScans = students.slice(0, 15).map(student => {
    const isDuplicate = duplicateScansArray.some(ds => ds.uid === student.uid);
    return {
      uid: student.uid,
      name: student.name,
      department: student.department,
      location: student.lastScan.location,
      timestamp: student.lastScan.timestamp,
      isDuplicate
    };
  });
  
  // Sort by timestamp, most recent first
  recentScans.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  
  return recentScans;
};
