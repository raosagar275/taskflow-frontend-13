import { 
  BarChart3, 
  CheckSquare, 
  Clock, 
  TrendingUp, 
  Users, 
  AlertTriangle,
  Bug,
  Target
} from "lucide-react";
import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { ProjectOverview } from "@/components/dashboard/ProjectOverview";

export default function Dashboard() {
  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with your projects.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Total Issues"
          value={156}
          description="Active across all projects"
          icon={Bug}
          trend={{ value: 12, isPositive: true }}
        />
        <DashboardCard
          title="Completed Tasks"
          value={89}
          description="This month"
          icon={CheckSquare}
          trend={{ value: 8, isPositive: true }}
        />
        <DashboardCard
          title="Team Members"
          value={24}
          description="Active contributors"
          icon={Users}
          trend={{ value: 15, isPositive: true }}
        />
        <DashboardCard
          title="Overdue Items"
          value={7}
          description="Requires attention"
          icon={AlertTriangle}
          trend={{ value: -25, isPositive: false }}
        />
      </div>

      {/* Quick Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Avg. Resolution Time"
          value="2.4 days"
          description="For critical issues"
          icon={Clock}
        />
        <DashboardCard
          title="Sprint Progress"
          value="78%"
          description="Current sprint completion"
          icon={Target}
        />
        <DashboardCard
          title="Team Velocity"
          value="42 pts"
          description="Story points per sprint"
          icon={TrendingUp}
        />
        <DashboardCard
          title="Code Reviews"
          value={23}
          description="Pending reviews"
          icon={BarChart3}
        />
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ProjectOverview />
        <RecentActivity />
      </div>
    </div>
  );
}