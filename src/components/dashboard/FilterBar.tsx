
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Download, RefreshCw, Search } from "lucide-react";
import { FilterOptions } from "@/lib/types";

interface FilterBarProps {
  onFilterChange: (filters: FilterOptions) => void;
  onDataExport: () => void;
  onRefresh: () => void;
  departments: string[];
}

export function FilterBar({ 
  onFilterChange, 
  onDataExport, 
  onRefresh,
  departments 
}: FilterBarProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    date: new Date().toISOString().split('T')[0],
    department: "",
    year: "",
    onlyDuplicates: false,
    searchQuery: "",
  });

  const handleFilterChange = (key: keyof FilterOptions, value: string | boolean) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const years = ["1", "2", "3", "4"];

  return (
    <div className="rounded-lg border bg-card p-4 shadow-sm">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <div>
          <Label htmlFor="date">Date</Label>
          <Input 
            id="date"
            type="date"
            value={filters.date}
            onChange={(e) => handleFilterChange("date", e.target.value)}
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="department">Department</Label>
          <Select 
            value={filters.department} 
            onValueChange={(value) => handleFilterChange("department", value)}
          >
            <SelectTrigger id="department" className="mt-1">
              <SelectValue placeholder="All Departments" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map(dept => (
                <SelectItem key={dept} value={dept}>{dept}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="year">Year</Label>
          <Select 
            value={filters.year} 
            onValueChange={(value) => handleFilterChange("year", value)}
          >
            <SelectTrigger id="year" className="mt-1">
              <SelectValue placeholder="All Years" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Years</SelectItem>
              {years.map(year => (
                <SelectItem key={year} value={year}>Year {year}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-end">
          <div className="w-full space-y-1">
            <div className="flex items-center justify-between">
              <Label htmlFor="duplicates" className="cursor-pointer">Only Duplicates</Label>
              <Switch
                id="duplicates"
                checked={filters.onlyDuplicates}
                onCheckedChange={(checked) => handleFilterChange("onlyDuplicates", checked)}
              />
            </div>
          </div>
        </div>

        <div className="md:col-span-2 lg:col-span-1">
          <Label htmlFor="search">Search</Label>
          <div className="mt-1 relative">
            <Search className="absolute left-2 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Search by name or UID..."
              className="pl-8"
              value={filters.searchQuery}
              onChange={(e) => handleFilterChange("searchQuery", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-end space-x-2">
        <Button onClick={onDataExport} variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          Export Data
        </Button>
        <Button onClick={onRefresh} variant="default" size="sm">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>
    </div>
  );
}
