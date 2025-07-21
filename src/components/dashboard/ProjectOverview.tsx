import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Users, Calendar } from "lucide-react";

interface Project {
  id: string;
  name: string;
  progress: number;
  dueDate: string;
  status: 'on-track' | 'at-risk' | 'delayed';
  teamSize: number;
  tasksCompleted: number;
  totalTasks: number;
}

const projects: Project[] = [
  {
    id: '1',
    name: 'Project Alpha',
    progress: 75,
    dueDate: '2024-02-15',
    status: 'on-track',
    teamSize: 5,
    tasksCompleted: 12,
    totalTasks: 16
  },
  {
    id: '2',
    name: 'Beta Launch',
    progress: 45,
    dueDate: '2024-01-30',
    status: 'at-risk',
    teamSize: 8,
    tasksCompleted: 9,
    totalTasks: 20
  },
  {
    id: '3',
    name: 'Mobile App',
    progress: 90,
    dueDate: '2024-01-20',
    status: 'on-track',
    teamSize: 6,
    tasksCompleted: 18,
    totalTasks: 20
  },
];

export function ProjectOverview() {
  const getStatusBadge = (status: Project['status']) => {
    const variants = {
      'on-track': { variant: 'default' as const, label: 'On Track' },
      'at-risk': { variant: 'secondary' as const, label: 'At Risk' },
      'delayed': { variant: 'destructive' as const, label: 'Delayed' }
    };
    
    return variants[status];
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Active Projects</CardTitle>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {projects.map((project) => {
            const statusInfo = getStatusBadge(project.status);
            
            return (
              <div key={project.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h4 className="font-medium">{project.name}</h4>
                    <Badge variant={statusInfo.variant} className="text-xs">
                      {statusInfo.label}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{project.teamSize}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{project.dueDate}</span>
                    </div>
                  </div>
                  <span>
                    {project.tasksCompleted}/{project.totalTasks} tasks
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}