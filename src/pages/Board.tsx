import { useState } from "react";
import { Plus, MoreHorizontal, User } from "lucide-react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import CreateIssueModal from "@/components/modals/CreateIssueModal";

interface KanbanIssue {
  id: string;
  key: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  type: 'bug' | 'task' | 'story' | 'epic';
  assignee?: {
    id: string;
    name: string;
    avatar?: string;
    initials: string;
  };
  storyPoints?: number;
}

interface Column {
  id: string;
  title: string;
  issues: KanbanIssue[];
  limit?: number;
}

const initialColumns: Column[] = [
  {
    id: 'todo',
    title: 'To Do',
    issues: [
      {
        id: '4',
        key: 'WR-12',
        title: 'Homepage hero section',
        description: 'Create new hero section with improved call-to-action',
        priority: 'low',
        type: 'task',
        storyPoints: 3
      },
      {
        id: '5',
        key: 'PA-102',
        title: 'User dashboard wireframes',
        description: 'Design wireframes for the new user dashboard',
        priority: 'medium',
        type: 'task',
        assignee: { id: '1', name: 'John Doe', initials: 'JD' },
        storyPoints: 5
      }
    ]
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    issues: [
      {
        id: '1',
        key: 'PA-101',
        title: 'Login page redesign',
        description: 'Update the login page with new branding and improved UX',
        priority: 'high',
        type: 'task',
        assignee: { id: '1', name: 'John Doe', initials: 'JD' },
        storyPoints: 8
      },
      {
        id: '6',
        key: 'BL-46',
        title: 'Email notification system',
        description: 'Implement email notifications for important events',
        priority: 'medium',
        type: 'story',
        assignee: { id: '3', name: 'Mike Johnson', initials: 'MJ' },
        storyPoints: 13
      }
    ],
    limit: 3
  },
  {
    id: 'review',
    title: 'Review',
    issues: [
      {
        id: '3',
        key: 'MA-23',
        title: 'Implement push notifications',
        description: 'Add push notification support for iOS and Android',
        priority: 'medium',
        type: 'story',
        assignee: { id: '5', name: 'Lisa Garcia', initials: 'LG' },
        storyPoints: 21
      }
    ],
    limit: 2
  },
  {
    id: 'done',
    title: 'Done',
    issues: [
      {
        id: '2',
        key: 'BL-45',
        title: 'API authentication bug',
        description: 'Users unable to authenticate with OAuth providers',
        priority: 'critical',
        type: 'bug',
        assignee: { id: '3', name: 'Mike Johnson', initials: 'MJ' },
        storyPoints: 8
      }
    ]
  }
];

export default function Board() {
  const [columns, setColumns] = useState(initialColumns);
  const [showCreateIssue, setShowCreateIssue] = useState(false);
  
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the source and destination columns
    const sourceColumn = columns.find(col => 
      col.issues.some(issue => issue.id === activeId)
    );
    const destColumn = columns.find(col => 
      col.id === overId || col.issues.some(issue => issue.id === overId)
    );

    if (!sourceColumn || !destColumn) return;

    // If dropping on a column (not an issue), move to that column
    const finalDestColumn = col => col.id === overId ? col : destColumn;
    const targetColumn = columns.find(finalDestColumn) || destColumn;

    if (sourceColumn.id === targetColumn.id) {
      // Reordering within same column
      const sourceIndex = sourceColumn.issues.findIndex(issue => issue.id === activeId);
      const destIndex = overId === targetColumn.id ? 
        sourceColumn.issues.length : 
        sourceColumn.issues.findIndex(issue => issue.id === overId);

      if (sourceIndex !== destIndex) {
        setColumns(prevColumns => 
          prevColumns.map(col => {
            if (col.id === sourceColumn.id) {
              const newIssues = arrayMove(col.issues, sourceIndex, destIndex);
              return { ...col, issues: newIssues };
            }
            return col;
          })
        );
      }
    } else {
      // Moving between columns
      const issue = sourceColumn.issues.find(issue => issue.id === activeId);
      if (!issue) return;

      setColumns(prevColumns => 
        prevColumns.map(col => {
          if (col.id === sourceColumn.id) {
            return {
              ...col,
              issues: col.issues.filter(issue => issue.id !== activeId)
            };
          }
          if (col.id === targetColumn.id) {
            return {
              ...col,
              issues: [...col.issues, issue]
            };
          }
          return col;
        })
      );
    }
  };

  const getPriorityColor = (priority: KanbanIssue['priority']) => {
    const colors = {
      low: 'border-l-green-500',
      medium: 'border-l-yellow-500',
      high: 'border-l-orange-500',
      critical: 'border-l-red-500'
    };
    return colors[priority];
  };

  const getTypeIcon = (type: KanbanIssue['type']) => {
    const icons = {
      bug: '🐛',
      task: '✓',
      story: '📖',
      epic: '🎯'
    };
    return icons[type];
  };

  const SortableIssueCard = ({ issue }: { issue: KanbanIssue }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({ id: issue.id });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.5 : 1,
    };

    return (
      <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
        <Card className={`hover:shadow-md transition-shadow cursor-pointer border-l-4 ${getPriorityColor(issue.priority)} ${isDragging ? 'shadow-lg' : ''}`}>
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-muted-foreground">
                    {issue.key}
                  </span>
                  <span className="text-sm">{getTypeIcon(issue.type)}</span>
                </div>
                <h4 className="text-sm font-medium leading-tight">
                  {issue.title}
                </h4>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem>Assign</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
              {issue.description}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {issue.assignee ? (
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={issue.assignee.avatar} alt={issue.assignee.name} />
                    <AvatarFallback className="text-xs">
                      {issue.assignee.initials}
                    </AvatarFallback>
                  </Avatar>
                ) : (
                  <div className="h-6 w-6 rounded-full border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
                    <User className="h-3 w-3 text-muted-foreground" />
                  </div>
                )}
              </div>
              
              {issue.storyPoints && (
                <Badge variant="outline" className="text-xs">
                  {issue.storyPoints} pts
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const SortableColumn = ({ column }: { column: Column }) => {
    const isOverLimit = column.limit && column.issues.length > column.limit;
    const {
      setNodeRef,
    } = useSortable({ id: column.id });
    
    return (
      <div ref={setNodeRef} className="flex flex-col min-h-0">
        <div className="flex items-center justify-between p-3 border-b">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-sm">{column.title}</h3>
            <Badge variant="secondary" className="text-xs">
              {column.issues.length}
            </Badge>
            {column.limit && (
              <Badge 
                variant={isOverLimit ? "destructive" : "outline"} 
                className="text-xs"
              >
                Max {column.limit}
              </Badge>
            )}
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-6 w-6 p-0"
            onClick={() => setShowCreateIssue(true)}
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
        
        <SortableContext items={column.issues.map(issue => issue.id)} strategy={verticalListSortingStrategy}>
          <div className="flex-1 p-3 space-y-3 overflow-auto min-h-32">
            {column.issues.map((issue) => (
              <SortableIssueCard key={issue.id} issue={issue} />
            ))}
            
            {column.issues.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <p className="text-sm">Drop issues here</p>
              </div>
            )}
          </div>
        </SortableContext>
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Project Board</h1>
          <p className="text-muted-foreground">
            Drag and drop issues to update their status.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            Filter
          </Button>
          <Button className="gap-2" onClick={() => setShowCreateIssue(true)}>
            <Plus className="h-4 w-4" />
            Create Issue
          </Button>
        </div>
      </div>

      {/* Board */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 grid grid-cols-4 gap-4 min-h-0">
          <SortableContext items={columns.map(col => col.id)} strategy={verticalListSortingStrategy}>
            {columns.map((column) => (
              <div key={column.id} className="bg-background-secondary rounded-lg border min-h-0">
                <SortableColumn column={column} />
              </div>
            ))}
          </SortableContext>
        </div>
      </DndContext>

      <CreateIssueModal 
        open={showCreateIssue} 
        onOpenChange={setShowCreateIssue} 
      />
    </div>
  );
}