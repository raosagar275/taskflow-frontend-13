import { useState } from "react";
import { Plus, Search, Filter, MoreHorizontal, ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CreateIssueModal from "@/components/modals/CreateIssueModal";

interface Issue {
  id: string;
  key: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high' | 'critical';
  type: 'bug' | 'task' | 'story' | 'epic';
  assignee?: {
    id: string;
    name: string;
    avatar?: string;
    initials: string;
  };
  reporter: {
    id: string;
    name: string;
    initials: string;
  };
  project: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

const issues: Issue[] = [
  {
    id: '1',
    key: 'PA-101',
    title: 'Login page redesign',
    description: 'Update the login page with new branding and improved UX',
    status: 'in-progress',
    priority: 'high',
    type: 'task',
    assignee: { id: '1', name: 'John Doe', initials: 'JD' },
    reporter: { id: '2', name: 'Sarah Chen', initials: 'SC' },
    project: 'Project Alpha',
    dueDate: '2024-01-25',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20'
  },
  {
    id: '2',
    key: 'BL-45',
    title: 'API authentication bug',
    description: 'Users unable to authenticate with OAuth providers',
    status: 'done',
    priority: 'critical',
    type: 'bug',
    assignee: { id: '3', name: 'Mike Johnson', initials: 'MJ' },
    reporter: { id: '4', name: 'Emily Davis', initials: 'ED' },
    project: 'Beta Launch',
    dueDate: '2024-01-18',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-18'
  },
  {
    id: '3',
    key: 'MA-23',
    title: 'Implement push notifications',
    description: 'Add push notification support for iOS and Android',
    status: 'review',
    priority: 'medium',
    type: 'story',
    assignee: { id: '5', name: 'Lisa Garcia', initials: 'LG' },
    reporter: { id: '6', name: 'Tom Brown', initials: 'TB' },
    project: 'Mobile App',
    dueDate: '2024-02-01',
    createdAt: '2024-01-12',
    updatedAt: '2024-01-19'
  },
  {
    id: '4',
    key: 'WR-12',
    title: 'Homepage hero section',
    description: 'Create new hero section with improved call-to-action',
    status: 'todo',
    priority: 'low',
    type: 'task',
    reporter: { id: '7', name: 'Chris Taylor', initials: 'CT' },
    project: 'Website Redesign',
    dueDate: '2024-02-15',
    createdAt: '2024-01-14',
    updatedAt: '2024-01-14'
  },
];

export default function Issues() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<keyof Issue>('updatedAt');
  const [showCreateIssue, setShowCreateIssue] = useState(false);

  const getStatusBadge = (status: Issue['status']) => {
    const variants = {
      todo: { variant: 'outline' as const, label: 'To Do', className: 'status-todo' },
      'in-progress': { variant: 'default' as const, label: 'In Progress', className: 'status-progress' },
      review: { variant: 'secondary' as const, label: 'Review', className: 'status-review' },
      done: { variant: 'outline' as const, label: 'Done', className: 'status-done' }
    };
    return variants[status];
  };

  const getPriorityBadge = (priority: Issue['priority']) => {
    const variants = {
      low: { variant: 'outline' as const, label: 'Low', className: 'priority-low' },
      medium: { variant: 'secondary' as const, label: 'Medium', className: 'priority-medium' },
      high: { variant: 'default' as const, label: 'High', className: 'priority-high' },
      critical: { variant: 'destructive' as const, label: 'Critical', className: 'priority-critical' }
    };
    return variants[priority];
  };

  const getTypeBadge = (type: Issue['type']) => {
    const variants = {
      bug: { variant: 'destructive' as const, label: '🐛 Bug' },
      task: { variant: 'default' as const, label: '✓ Task' },
      story: { variant: 'secondary' as const, label: '📖 Story' },
      epic: { variant: 'outline' as const, label: '🎯 Epic' }
    };
    return variants[type];
  };

  const filteredIssues = issues.filter(issue =>
    issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    issue.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
    issue.project.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Issues</h1>
          <p className="text-muted-foreground">
            Track and manage all issues across your projects.
          </p>
        </div>
        <Button className="gap-2" onClick={() => setShowCreateIssue(true)}>
          <Plus className="h-4 w-4" />
          Create Issue
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search issues..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Issue Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Issues</TabsTrigger>
          <TabsTrigger value="assigned">Assigned to Me</TabsTrigger>
          <TabsTrigger value="reported">Reported by Me</TabsTrigger>
          <TabsTrigger value="recent">Recently Updated</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-24">Key</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Assignee</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredIssues.map((issue) => {
                  const statusInfo = getStatusBadge(issue.status);
                  const priorityInfo = getPriorityBadge(issue.priority);
                  const typeInfo = getTypeBadge(issue.type);

                  return (
                    <TableRow key={issue.id} className="hover:bg-muted/50">
                      <TableCell className="font-mono text-sm">
                        {issue.key}
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <p className="font-medium">{issue.title}</p>
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {issue.description}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={typeInfo.variant} className="text-xs">
                          {typeInfo.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusInfo.variant} className={`text-xs ${statusInfo.className}`}>
                          {statusInfo.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={priorityInfo.variant} className={`text-xs ${priorityInfo.className}`}>
                          {priorityInfo.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {issue.assignee ? (
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={issue.assignee.avatar} alt={issue.assignee.name} />
                              <AvatarFallback className="text-xs">
                                {issue.assignee.initials}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{issue.assignee.name}</span>
                          </div>
                        ) : (
                          <span className="text-sm text-muted-foreground">Unassigned</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{issue.project}</span>
                      </TableCell>
                      <TableCell>
                        {issue.dueDate ? (
                          <span className="text-sm">{issue.dueDate}</span>
                        ) : (
                          <span className="text-sm text-muted-foreground">No due date</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Edit Issue</DropdownMenuItem>
                            <DropdownMenuItem>Assign</DropdownMenuItem>
                            <DropdownMenuItem>Add Comment</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>

      {filteredIssues.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No issues found matching your search.</p>
        </div>
      )}

      <CreateIssueModal 
        open={showCreateIssue} 
        onOpenChange={setShowCreateIssue} 
      />
    </div>
  );
}