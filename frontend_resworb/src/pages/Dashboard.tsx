import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { 
  MessageCircle, 
  Calendar, 
  FileText, 
  Bell, 
  Search, 
  Settings, 
  User, 
  LogOut,
  Brain,
  Zap,
  Clock,
  TrendingUp
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const quickActions = [
    {
      title: 'New Chat',
      description: 'Start conversation with AI',
      icon: MessageCircle,
      action: () => console.log('New chat'),
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      title: 'Schedule Task',
      description: 'Create automated task',
      icon: Calendar,
      action: () => console.log('Schedule task'),
      gradient: 'from-green-500 to-teal-500'
    },
    {
      title: 'View Files',
      description: 'Access connected services',
      icon: FileText,
      action: () => console.log('View files'),
      gradient: 'from-orange-500 to-red-500'
    },
    {
      title: 'Notifications',
      description: 'Check activity feed',
      icon: Bell,
      action: () => console.log('Notifications'),
      gradient: 'from-purple-500 to-pink-500'
    }
  ];

  const recentActivities = [
    {
      title: 'Email automation completed',
      description: 'Processed 15 emails from Gmail',
      time: '2 minutes ago',
      progress: 100,
      status: 'completed'
    },
    {
      title: 'Document analysis in progress',
      description: 'Analyzing quarterly report.pdf',
      time: '5 minutes ago',
      progress: 65,
      status: 'in-progress'
    },
    {
      title: 'Calendar sync updated',
      description: 'Added 3 new meetings to schedule',
      time: '10 minutes ago',
      progress: 100,
      status: 'completed'
    },
    {
      title: 'Task reminder sent',
      description: 'Reminded about project deadline',
      time: '15 minutes ago',
      progress: 100,
      status: 'completed'
    }
  ];

  const toolGroups = [
    {
      name: 'Google Workspace',
      tools: ['Gmail', 'Drive', 'Docs', 'Calendar', 'Sheets']
    },
    {
      name: 'Microsoft 365',
      tools: ['Outlook', 'OneDrive', 'Word', 'Excel', 'Teams']
    },
    {
      name: 'Industry Tools',
      tools: ['Salesforce', 'HubSpot', 'Slack', 'Trello', 'Notion']
    }
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background cosmic-grid">
        <AppSidebar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          toolGroups={toolGroups}
        />
        
        <main className="flex-1 overflow-auto">
          <header className="h-16 border-b border-border cosmic-glass flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-semibold">Dashboard</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs bg-red-500">
                  3
                </Badge>
              </Button>
              <Avatar>
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </div>
          </header>

          <div className="p-6 space-y-8">
            {/* Welcome Section */}
            <div className="cosmic-glass rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold mb-2">
                    Welcome back, John! 👋
                  </h2>
                  <p className="text-muted-foreground">
                    Your AI assistant is ready to help you be more productive.
                  </p>
                </div>
                <div className="flex items-center gap-2 cosmic-glow">
                  <Brain className="h-5 w-5 text-green-400" />
                  <span className="text-sm text-green-400 font-medium">AI Active</span>
                  <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24</div>
                  <div className="text-sm text-muted-foreground">Tasks Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">3.2h</div>
                  <div className="text-sm text-muted-foreground">Time Saved</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">98%</div>
                  <div className="text-sm text-muted-foreground">Automation Success</div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickActions.map((action, index) => (
                  <Card 
                    key={index} 
                    className="cosmic-card hover:scale-105 transition-all duration-300 cursor-pointer group"
                    onClick={action.action}
                  >
                    <CardHeader className="pb-3">
                      <div className={`h-12 w-12 rounded-lg bg-gradient-to-r ${action.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                        <action.icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-base">{action.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {action.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
              <Card className="cosmic-card">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-center gap-4 p-4 rounded-lg cosmic-glass border border-border/50">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">{activity.title}</h4>
                            <span className="text-xs text-muted-foreground">{activity.time}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {activity.description}
                          </p>
                          <div className="flex items-center gap-2">
                            <Progress value={activity.progress} className="h-2 flex-1" />
                            <span className="text-xs text-muted-foreground">
                              {activity.progress}%
                            </span>
                          </div>
                        </div>
                        <Badge 
                          variant={activity.status === 'completed' ? 'default' : 'secondary'}
                          className="capitalize"
                        >
                          {activity.status === 'in-progress' ? (
                            <Clock className="h-3 w-3 mr-1" />
                          ) : (
                            <TrendingUp className="h-3 w-3 mr-1" />
                          )}
                          {activity.status.replace('-', ' ')}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

function AppSidebar({ searchQuery, setSearchQuery, toolGroups }: any) {
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  return (
    <Sidebar className={collapsed ? "w-14" : "w-64"} collapsible="icon">
      <SidebarContent className="cosmic-glass border-r border-border">
        <div className="p-4">
          <Button 
            className="w-full justify-start cosmic-glow bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600" 
            size={collapsed ? "icon" : "default"}
          >
            <MessageCircle className="h-4 w-4" />
            {!collapsed && <span className="ml-2">New Chat</span>}
          </Button>
        </div>

        {!collapsed && (
          <div className="px-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 cosmic-glass"
              />
            </div>
          </div>
        )}

        <div className="flex-1 space-y-2 px-2">
          {toolGroups.map((group: any, index: number) => (
            <SidebarGroup key={index}>
              <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-2">
                {!collapsed && group.name}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.tools.map((tool: string, toolIndex: number) => (
                    <SidebarMenuItem key={toolIndex}>
                      <SidebarMenuButton className="hover:bg-accent hover:text-accent-foreground">
                        <Zap className="h-4 w-4" />
                        {!collapsed && <span>{tool}</span>}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </div>

        <div className="border-t border-border p-2 space-y-1">
          <SidebarMenuButton className="hover:bg-accent hover:text-accent-foreground">
            <Settings className="h-4 w-4" />
            {!collapsed && <span>Settings</span>}
          </SidebarMenuButton>
          <SidebarMenuButton className="hover:bg-accent hover:text-accent-foreground">
            <User className="h-4 w-4" />
            {!collapsed && <span>Profile</span>}
          </SidebarMenuButton>
          <SidebarMenuButton className="hover:bg-accent hover:text-accent-foreground text-destructive">
            <LogOut className="h-4 w-4" />
            {!collapsed && <span>Logout</span>}
          </SidebarMenuButton>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}

export default Dashboard;