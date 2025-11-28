import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  color?: "calories" | "steps" | "workout" | "streak";
}

const StatCard = ({ icon: Icon, label, value, color = "calories" }: StatCardProps) => {
  return (
    <Card className="p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className={`p-3 rounded-full bg-stat-${color}/10`}>
          <Icon className={`w-5 h-5 text-stat-${color}`} />
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </div>
    </Card>
  );
};

export default StatCard;
