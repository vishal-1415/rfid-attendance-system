
// Helper to get a random integer in a range
export const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Generate random time in the past few hours
export const getRandomTime = (hoursAgo = 8) => {
  const date = new Date();
  date.setHours(date.getHours() - getRandomInt(0, hoursAgo));
  date.setMinutes(getRandomInt(0, 59));
  return date.toISOString();
};

// Generate scan time increments for the past few hours
export const generateTimeIncrements = (count = 24) => {
  const times = [];
  const now = new Date();
  
  for (let i = count - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setHours(date.getHours() - i);
    times.push(date.toISOString());
  }
  
  return times;
};
