import { ScanData, Student, DuplicateScan } from "@/lib/types";

// Helper to get a random integer in a range
const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Generate random time in the past few hours
const getRandomTime = (hoursAgo = 8) => {
  const date = new Date();
  date.setHours(date.getHours() - getRandomInt(0, hoursAgo));
  date.setMinutes(getRandomInt(0, 59));
  return date.toISOString();
};

// Generate scan time increments for the past few hours
const generateTimeIncrements = (count = 24) => {
  const times = [];
  const now = new Date();
  
  for (let i = count - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setHours(date.getHours() - i);
    times.push(date.toISOString());
  }
  
  return times;
};

// Departments
const departments = ["Computer Science", "Electronics", "Mechanical", "Civil", "Electrical"];

// Names pool
const firstNames = ["Rahul", "Priya", "Amit", "Sneha", "Vikram", "Neha", "Raj", "Ananya", "Arjun", "Divya"];
const lastNames = ["Sharma", "Patel", "Kumar", "Singh", "Gupta", "Verma", "Joshi", "Reddy", "Iyer", "Kapoor"];

// Generate a random student
const generateStudent = (id: number): Student => {
  const department = departments[getRandomInt(0, departments.length - 1)];
  const year = getRandomInt(1, 4);
  const location = Math.random() > 0.5 ? "classroom" : "mess";
  const name = `${firstNames[getRandomInt(0, firstNames.length - 1)]} ${lastNames[getRandomInt(0, lastNames.length - 1)]}`;
  
  const scanHistory = [];
  const scanCount = getRandomInt(1, 5);
  for (let i = 0; i < scanCount; i++) {
    scanHistory.push({
      location: Math.random() > 0.5 ? "classroom" : "mess",
      timestamp: getRandomTime(getRandomInt(0, 8))
    });
  }
  
  return {
    uid: `ST${100 + id}`,
    name,
    department,
    year,
    lastScan: {
      location,
      timestamp: getRandomTime(1)
    },
    scanHistory
  };
};

// Generate duplicate scan entries
const generateDuplicateScans = (students: Student[], count: number): DuplicateScan[] => {
  const duplicateScans: DuplicateScan[] = [];
  
  for (let i = 0; i < count; i++) {
    const student = students[getRandomInt(0, students.length - 1)];
    duplicateScans.push({
      uid: student.uid,
      name: student.name,
      department: student.department,
      year: student.year,
      timestamp: getRandomTime(4),
      imageUrl: `https://randomuser.me/api/portraits/${getRandomInt(0, 1) ? 'men' : 'women'}/${getRandomInt(1, 70)}.jpg`
    });
  }
  
  // Sort by timestamp, most recent first
  duplicateScans.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  
  return duplicateScans;
};

// Generate department data
const generateDepartmentData = (students: Student[]) => {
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
const generateScansOverTime = () => {
  const timePoints = generateTimeIncrements();
  
  return timePoints.map(time => ({
    time,
    classroom: getRandomInt(5, 30),
    mess: getRandomInt(5, 25)
  }));
};

// Generate recent scans
const generateRecentScans = (students: Student[], duplicateScansArray: DuplicateScan[]) => {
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

// Generate the initial dataset
export const generateInitialData = (): ScanData => {
  const students: Student[] = Array.from({ length: 50 }, (_, i) => generateStudent(i));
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
  const name = `${firstNames[getRandomInt(0, firstNames.length - 1)]} ${lastNames[getRandomInt(0, lastNames.length - 1)]}`;
  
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
      imageUrl: `https://randomuser.me/api/portraits/${getRandomInt(0, 1) ? 'men' : 'women'}/${getRandomInt(1, 70)}.jpg`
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
