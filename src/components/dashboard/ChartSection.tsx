
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

interface ChartSectionProps {
  classroomScans: number;
  messScans: number;
  departmentData: {
    department: string;
    count: number;
  }[];
  scansOverTime: {
    time: string;
    classroom: number;
    mess: number;
  }[];
}

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#0088fe"];

export function ChartSection({ 
  classroomScans, 
  messScans, 
  departmentData, 
  scansOverTime 
}: ChartSectionProps) {
  const comparativeData = [
    { name: "Classroom", value: classroomScans },
    { name: "Mess", value: messScans }
  ];

  // Format time for line chart
  const formattedTimeData = scansOverTime.map(data => {
    const date = new Date(data.time);
    return {
      ...data,
      time: `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`
    };
  });

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {/* Bar Chart */}
      <Card className="col-span-1">
        <CardHeader>
          <CardTitle>Scan Comparison</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={comparativeData}
              margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" name="Scans" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Pie Chart */}
      <Card className="col-span-1">
        <CardHeader>
          <CardTitle>Department Distribution</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
                nameKey="department"
                label={({ department, count }) => `${department}: ${count}`}
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Line Chart */}
      <Card className="col-span-1 md:col-span-2 lg:col-span-1">
        <CardHeader>
          <CardTitle>Scans Over Time</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={formattedTimeData.slice(-12)} // Show only last 12 time periods
              margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="classroom" 
                stroke="#8884d8" 
                name="Classroom"
                activeDot={{ r: 8 }} 
              />
              <Line 
                type="monotone" 
                dataKey="mess" 
                stroke="#82ca9d" 
                name="Mess" 
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
