import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  variant?: "default" | "profit" | "loss";
}

export function StatCard({ title, value, icon: Icon, trend, trendUp, variant = "default" }: StatCardProps) {
  return (
    <Card className="animate-fade-in">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className={cn(
              "text-2xl font-heading font-bold",
              variant === "profit" && "text-profit",
              variant === "loss" && "text-loss",
            )}>
              {value}
            </p>
            {trend && (
              <p className={cn(
                "text-xs font-medium",
                trendUp ? "text-profit" : "text-loss"
              )}>
                {trendUp ? "↑" : "↓"} {trend}
              </p>
            )}
          </div>
          <div className={cn(
            "p-2.5 rounded-lg",
            variant === "profit" ? "bg-profit/10" : variant === "loss" ? "bg-loss/10" : "bg-primary/10"
          )}>
            <Icon className={cn(
              "h-5 w-5",
              variant === "profit" ? "text-profit" : variant === "loss" ? "text-loss" : "text-primary"
            )} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
