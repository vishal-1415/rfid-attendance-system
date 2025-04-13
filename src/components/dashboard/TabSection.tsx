
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RecentScansTable } from "@/components/dashboard/RecentScansTable";
import { DuplicateScansTable } from "@/components/dashboard/DuplicateScansTable";
import { ScanData } from "@/lib/types";

interface TabSectionProps {
  data: ScanData;
}

export function TabSection({ data }: TabSectionProps) {
  return (
    <Tabs defaultValue="recent" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="recent">Recent Scans</TabsTrigger>
        <TabsTrigger value="duplicates">Duplicate Scans</TabsTrigger>
      </TabsList>
      <TabsContent value="recent">
        <Card>
          <CardHeader>
            <CardTitle>Recent Scan Activity</CardTitle>
            <CardDescription>
              A list of the most recent student scan activities across all locations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentScansTable scans={data.recentScans} />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="duplicates">
        <Card>
          <CardHeader>
            <CardTitle>Duplicate Scan Alerts</CardTitle>
            <CardDescription>
              Students who attempted to scan more than once at the mess hall.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DuplicateScansTable scans={data.duplicateScans} />
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
