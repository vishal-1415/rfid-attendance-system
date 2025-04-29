
import { Student } from "@/lib/types";
import { getRandomInt, getRandomTime } from "@/lib/utils/date-utils";
import { departments, names } from "@/lib/utils/constants";

// Generate a random student
export const generateStudent = (id: number): Student => {
  const department = departments[getRandomInt(0, departments.length - 1)];
  const year = getRandomInt(1, 4);
  const location = Math.random() > 0.5 ? "classroom" : "mess";
  const name = names[getRandomInt(0, names.length - 1)];
  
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
