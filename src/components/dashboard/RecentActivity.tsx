import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";

interface Activity {
  id: string;
  user: {
    name: string;
    avatar?: string;
    initials: string;
  };
  action: string;
  target: string;
  type: 'issue' | 'project' | 'comment';
  timestamp: Date;
}

const activities: Activity[] = [
  {
    id: '1',
    user: { name: 'John Doe', initials: 'JD' },
    action: 'created',
    target: 'Login page redesign',
    type: 'issue',
    timestamp: new Date(Date.now() - 1000 * 60 * 30) // 30 minutes ago
  },
  {
    id: '2',
    user: { name: 'Sarah Chen', initials: 'SC' },
    action: 'completed',
    target: 'API authentication bug',
    type: 'issue',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2) // 2 hours ago
  },
  {
    id: '3',
    user: { name: 'Mike Johnson', initials: 'MJ' },
    action: 'commented on',
    target: 'Database optimization',
    type: 'comment',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4) // 4 hours ago
  },
  {
    id: '4',
    user: { name: 'Emily Davis', initials: 'ED' },
    action: 'created project',
    target: 'Mobile App v2.0',
    type: 'project',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24) // 1 day ago
  },
];

export function RecentActivity() {
  const getTypeBadge = (type: Activity['type']) => {
    const variants = {
      issue: 'default',
      project: 'secondary',
      comment: 'outline'
    } as const;
    
    return variants[type] || 'default';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={activity.user.avatar} alt={activity.user.name} />
                <AvatarFallback className="text-xs">
                  {activity.user.initials}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{activity.user.name}</span>
                  <span className="text-sm text-muted-foreground">{activity.action}</span>
                  <Badge variant={getTypeBadge(activity.type)} className="text-xs">
                    {activity.type}
                  </Badge>
                </div>
                
                <p className="text-sm text-foreground font-medium">
                  {activity.target}
                </p>
                
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}