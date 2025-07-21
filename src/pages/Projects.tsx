import { useState } from "react";
import { Plus, Search, Filter, Grid, List, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CreateProjectModal from "@/components/modals/CreateProjectModal";

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'paused' | 'completed' | 'archived';
  progress: number;
  dueDate: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  team: Array<{
    id: string;
    name: string;
    avatar?: string;
    initials: string;
  }>;
  issuesCount: {
    total: number;
    completed: number;
    inProgress: number;
    todo: number;
  };
  lastUpdated: string;
}

const projects: Project[] = [
  {
    id: '1',
    name: 'Project Alpha',
    description: 'Main product development with advanced features and user interface improvements.',
    status: 'active',
    progress: 75,
    dueDate: '2024-02-15',
    priority: 'high',
    team: [
      { id: '1', name: 'John Doe', initials: 'JD' },
      { id: '2', name: 'Sarah Chen', initials: 'SC' },
      { id: '3', name: 'Mike Johnson', initials: 'MJ' },
    ],
    issuesCount: { total: 16, completed: 12, inProgress: 3, todo: 1 },
    lastUpdated: '2 hours ago'
  },
  {
    id: '2',
    name: 'Beta Launch',
    description: 'Product launch preparation and marketing campaign setup.',
    status: 'active',
    progress: 45,
    dueDate: '2024-01-30',
    priority: 'critical',
    team: [
      { id: '4', name: 'Emily Davis', initials: 'ED' },
      { id: '5', name: 'Robert Wilson', initials: 'RW' },
    ],
    issuesCount: { total: 20, completed: 9, inProgress: 7, todo: 4 },
    lastUpdated: '1 day ago'
  },
  {
    id: '3',
    name: 'Mobile App',
    description: 'Cross-platform mobile application development using React Native.',
    status: 'active',
    progress: 90,
    dueDate: '2024-01-20',
    priority: 'medium',
    team: [
      { id: '6', name: 'Lisa Garcia', initials: 'LG' },
      { id: '7', name: 'Tom Brown', initials: 'TB' },
      { id: '8', name: 'Anna Smith', initials: 'AS' },
      { id: '9', name: 'David Lee', initials: 'DL' },
    ],
    issuesCount: { total: 20, completed: 18, inProgress: 2, todo: 0 },
    lastUpdated: '3 hours ago'
  },
  {
    id: '4',
    name: 'Website Redesign',
    description: 'Complete overhaul of company website with modern design principles.',
    status: 'paused',
    progress: 30,
    dueDate: '2024-03-01',
    priority: 'low',
    team: [
      { id: '10', name: 'Chris Taylor', initials: 'CT' },
    ],
    issuesCount: { total: 12, completed: 4, inProgress: 1, todo: 7 },
    lastUpdated: '1 week ago'
  },
];

export default function Projects() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateProject, setShowCreateProject] = useState(false);

  const getStatusBadge = (status: Project['status']) => {
    const variants = {
      active: { variant: 'default' as const, label: 'Active' },
      paused: { variant: 'secondary' as const, label: 'Paused' },
      completed: { variant: 'outline' as const, label: 'Completed' },
      archived: { variant: 'destructive' as const, label: 'Archived' }
    };
    return variants[status];
  };

  const getPriorityBadge = (priority: Project['priority']) => {
    const variants = {
      low: { variant: 'outline' as const, label: 'Low', className: 'priority-low' },
      medium: { variant: 'secondary' as const, label: 'Medium', className: 'priority-medium' },
      high: { variant: 'default' as const, label: 'High', className: 'priority-high' },
      critical: { variant: 'destructive' as const, label: 'Critical', className: 'priority-critical' }
    };
    return variants[priority];
  };

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const ProjectCard = ({ project }: { project: Project }) => {
    const statusInfo = getStatusBadge(project.status);
    const priorityInfo = getPriorityBadge(project.priority);

    return (
      <Card className="hover:shadow-elevated transition-all duration-200 hover:border-primary/20">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <CardTitle className="text-lg">{project.name}</CardTitle>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {project.description}
              </p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>View Details</DropdownMenuItem>
                <DropdownMenuItem>Edit Project</DropdownMenuItem>
                <DropdownMenuItem>Share</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">Archive</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <Badge variant={statusInfo.variant} className="text-xs">
              {statusInfo.label}
            </Badge>
            <Badge variant={priorityInfo.variant} className={`text-xs ${priorityInfo.className}`}>
              {priorityInfo.label}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Due Date</span>
              <p className="font-medium">{project.dueDate}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Issues</span>
              <p className="font-medium">
                {project.issuesCount.completed}/{project.issuesCount.total}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex -space-x-2">
              {project.team.slice(0, 4).map((member) => (
                <Avatar key={member.id} className="h-8 w-8 border-2 border-background">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback className="text-xs">{member.initials}</AvatarFallback>
                </Avatar>
              ))}
              {project.team.length > 4 && (
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-muted text-xs">
                  +{project.team.length - 4}
                </div>
              )}
            </div>
            <span className="text-xs text-muted-foreground">{project.lastUpdated}</span>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground">
            Manage and track all your team projects in one place.
          </p>
        </div>
        <Button className="gap-2" onClick={() => setShowCreateProject(true)}>
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center border rounded-md">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="rounded-r-none"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Project Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Projects</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="paused">Paused</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className={viewMode === 'grid' 
            ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3" 
            : "space-y-4"
          }>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No projects found matching your search.</p>
        </div>
      )}

      <CreateProjectModal 
        open={showCreateProject} 
        onOpenChange={setShowCreateProject} 
      />
    </div>
  );
}