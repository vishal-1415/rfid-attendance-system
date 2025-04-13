
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cva, type VariantProps } from "class-variance-authority";

const statCardVariants = cva("", {
  variants: {
    variant: {
      default: "bg-card text-card-foreground",
      success: "bg-success-50 border-success-200 text-success-900",
      warning: "bg-warning-50 border-warning-200 text-warning-900",
      danger: "bg-danger-50 border-danger-200 text-danger-900",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface StatCardProps extends VariantProps<typeof statCardVariants> {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  className?: string;
  isLoading?: boolean;
}

export function StatCard({ 
  title, 
  value, 
  icon, 
  variant, 
  className,
  isLoading = false 
}: StatCardProps) {
  return (
    <Card className={cn(statCardVariants({ variant }), "border", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={cn(
          "w-9 h-9 rounded-full flex items-center justify-center",
          variant === "success" ? "bg-success-100 text-success-700" : "",
          variant === "warning" ? "bg-warning-100 text-warning-700" : "",
          variant === "danger" ? "bg-danger-100 text-danger-700" : "",
          variant === "default" ? "bg-secondary text-foreground" : ""
        )}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className={cn(
          "text-2xl font-bold", 
          isLoading && "animate-pulse-subtle"
        )}>
          {value}
        </div>
      </CardContent>
    </Card>
  );
}
