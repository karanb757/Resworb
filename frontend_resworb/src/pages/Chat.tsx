import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Send, 
  Mic, 
  Paperclip, 
  MoreHorizontal, 
  Heart, 
  ThumbsUp, 
  Copy,
  Search,
  Star,
  Clock,
  Brain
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

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  reactions?: string[];
}

interface ChatSession {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  isPinned?: boolean;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hello! I\'m your AI assistant. How can I help you boost your productivity today?',
      sender: 'ai',
      timestamp: new Date(Date.now() - 60000),
    },
    {
      id: '2',
      content: 'Can you help me organize my tasks for this week?',
      sender: 'user',
      timestamp: new Date(Date.now() - 30000),
    },
    {
      id: '3',
      content: 'Absolutely! I\'d be happy to help you organize your tasks. Let me analyze your calendar and current commitments to create an optimized schedule. I can also help you prioritize tasks based on deadlines and importance.',
      sender: 'ai',
      timestamp: new Date(),
    }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chatSessions: ChatSession[] = [
    {
      id: '1',
      title: 'Weekly Task Organization',
      lastMessage: 'Absolutely! I\'d be happy to help...',
      timestamp: new Date(),
      isPinned: true
    },
    {
      id: '2',
      title: 'Email Automation Setup',
      lastMessage: 'Your email filters have been configured',
      timestamp: new Date(Date.now() - 3600000),
    },
    {
      id: '3',
      title: 'Project Planning Discussion',
      lastMessage: 'Here\'s the project timeline breakdown',
      timestamp: new Date(Date.now() - 7200000),
    }
  ];

  const taskQueue = [
    { title: 'Review quarterly report', status: 'pending' },
    { title: 'Schedule team meeting', status: 'in-progress' },
    { title: 'Update project documentation', status: 'completed' }
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'I understand. Let me help you with that. I\'ll analyze the information and provide you with the best solution.',
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const handleVoiceToggle = () => {
    setIsRecording(!isRecording);
  };

  const addReaction = (messageId: string, reaction: string) => {
    setMessages(prev => 
      prev.map(msg => 
        msg.id === messageId 
          ? { ...msg, reactions: [...(msg.reactions || []), reaction] }
          : msg
      )
    );
  };

  return (
    <SidebarProvider>
      <div className="h-screen flex w-full bg-background cosmic-grid">
        <ChatSidebar 
          chatSessions={chatSessions}
          taskQueue={taskQueue}
        />
        
        <main className="flex-1 flex flex-col">
          <header className="h-16 border-b border-border cosmic-glass flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                    AI
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="font-semibold">AI Assistant</h1>
                  <div className="flex items-center gap-1 text-xs text-green-400">
                    <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span>Active</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </header>

          <ScrollArea className="flex-1 p-6">
            <div className="space-y-6 max-w-4xl mx-auto">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-4 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.sender === 'ai' && (
                    <Avatar className="h-8 w-8 mt-1">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                        AI
                      </AvatarFallback>
                    </Avatar>
                  )}
                  
                  <div className={`group max-w-md ${message.sender === 'user' ? 'order-first' : ''}`}>
                    <div
                      className={`p-4 rounded-2xl transition-all duration-300 ${
                        message.sender === 'ai'
                          ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 cosmic-glow'
                          : 'cosmic-glass border border-border'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.content}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-muted-foreground">
                          {message.timestamp.toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                        
                        {message.sender === 'ai' && (
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => addReaction(message.id, '👍')}
                            >
                              <ThumbsUp className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => addReaction(message.id, '❤️')}
                            >
                              <Heart className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                            >
                              <Copy className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                      
                      {message.reactions && message.reactions.length > 0 && (
                        <div className="flex gap-1 mt-2">
                          {message.reactions.map((reaction, index) => (
                            <span key={index} className="text-xs bg-background/50 rounded px-1">
                              {reaction}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {message.sender === 'user' && (
                    <Avatar className="h-8 w-8 mt-1">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-4">
                  <Avatar className="h-8 w-8 mt-1">
                    <AvatarImage src="/placeholder.svg" />
                    <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                      AI
                    </AvatarFallback>
                  </Avatar>
                  <div className="cosmic-glass p-4 rounded-2xl border border-border">
                    <div className="flex gap-1">
                      <div className="h-2 w-2 rounded-full bg-primary animate-bounce"></div>
                      <div className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          <div className="border-t border-border cosmic-glass p-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-end gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 text-xs text-muted-foreground">
                    <Brain className="h-3 w-3" />
                    <span>AI is ready to help with tasks, scheduling, and automation</span>
                  </div>
                  <div className="relative">
                    <Input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type your message..."
                      className="pr-20 cosmic-glass min-h-[48px] py-3"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                    <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                      >
                        <Paperclip className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className={`h-8 w-8 ${isRecording ? 'text-red-500' : ''}`}
                        onClick={handleVoiceToggle}
                      >
                        <Mic className={`h-4 w-4 ${isRecording ? 'animate-pulse' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </div>
                <Button 
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="h-12 w-12 cosmic-glow"
                  size="icon"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

function ChatSidebar({ chatSessions, taskQueue }: any) {
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  return (
    <Sidebar className={collapsed ? "w-14" : "w-80"} collapsible="icon">
      <SidebarContent className="cosmic-glass border-r border-border">
        {!collapsed && (
          <>
            <div className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  className="pl-9 cosmic-glass"
                />
              </div>
            </div>

            <SidebarGroup>
              <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-4">
                Chat History
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {chatSessions.map((session: ChatSession) => (
                    <SidebarMenuItem key={session.id}>
                      <SidebarMenuButton className="flex-col items-start h-auto p-3 hover:bg-accent hover:text-accent-foreground">
                        <div className="flex items-center justify-between w-full mb-1">
                          <span className="font-medium text-sm truncate">{session.title}</span>
                          {session.isPinned && <Star className="h-3 w-3 text-yellow-500" />}
                        </div>
                        <span className="text-xs text-muted-foreground truncate w-full text-left">
                          {session.lastMessage}
                        </span>
                        <span className="text-xs text-muted-foreground mt-1">
                          {session.timestamp.toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-4">
                Task Queue
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {taskQueue.map((task: any, index: number) => (
                    <SidebarMenuItem key={index}>
                      <SidebarMenuButton className="flex-col items-start h-auto p-3">
                        <div className="flex items-center justify-between w-full">
                          <span className="text-sm truncate">{task.title}</span>
                          <Badge 
                            variant={task.status === 'completed' ? 'default' : 'secondary'}
                            className="text-xs"
                          >
                            {task.status === 'in-progress' && <Clock className="h-2 w-2 mr-1" />}
                            {task.status}
                          </Badge>
                        </div>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        )}
      </SidebarContent>
    </Sidebar>
  );
}

export default Chat;