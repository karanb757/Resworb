import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Search, ArrowRight, Home, User, MessageSquare, Mail, BookOpen, Code, DollarSign, HelpCircle, FileText, Settings, Users, Shield, Briefcase, Newspaper, Cookie } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: 'docs' | 'apis' | 'agents' | 'pages' | 'legal';
  icon: React.ComponentType<any>;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CommandPalette = ({ open, onOpenChange }: CommandPaletteProps) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  const allResults: SearchResult[] = [
    { id: 'home', title: 'Home', description: 'Go to homepage', category: 'pages', icon: Home, action: () => navigate('/') },
    { id: 'dashboard', title: 'Dashboard', description: 'Access your agent dashboard', category: 'pages', icon: Settings, action: () => navigate('/dashboard') },
    { id: 'chat', title: 'Chat', description: 'Start a conversation with AI', category: 'pages', icon: MessageSquare, action: () => navigate('/chat') },
    { id: 'docs', title: 'Documentation', description: 'Read the complete documentation', category: 'docs', icon: BookOpen, action: () => navigate('/docs') },
    { id: 'apis', title: 'API Reference', description: 'Complete API documentation', category: 'apis', icon: Code, action: () => navigate('/apis') },
    { id: 'pricing', title: 'Pricing Plans', description: 'View pricing and subscription options', category: 'pages', icon: DollarSign, action: () => navigate('/pricing') },
    { id: 'help', title: 'Help Center', description: 'Get support and find answers', category: 'pages', icon: HelpCircle, action: () => navigate('/help') },
    { id: 'blog', title: 'Blog', description: 'Read our latest articles and insights', category: 'pages', icon: BookOpen, action: () => navigate('/blog') },
    { id: 'community', title: 'Community', description: 'Connect with other users and developers', category: 'pages', icon: Users, action: () => navigate('/community') },
    { id: 'library', title: 'Agent Library', description: 'Browse and discover AI agents', category: 'pages', icon: BookOpen, action: () => navigate('/library') },
    { id: 'careers', title: 'Careers', description: 'Join our growing team', category: 'pages', icon: Briefcase, action: () => navigate('/careers') },
    { id: 'press', title: 'Press', description: 'Media resources and news', category: 'pages', icon: Newspaper, action: () => navigate('/press') },
    { id: 'contact', title: 'Contact Support', description: 'Get help from our team', category: 'pages', icon: Mail, action: () => navigate('/contact') },
    { id: 'about', title: 'About Us', description: 'Learn about our company', category: 'pages', icon: User, action: () => navigate('/about') },
    { id: 'privacy', title: 'Privacy Policy', description: 'Learn about our privacy practices', category: 'legal', icon: Shield, action: () => navigate('/privacy') },
    { id: 'terms', title: 'Terms of Service', description: 'Read our terms and conditions', category: 'legal', icon: FileText, action: () => navigate('/terms') },
    { id: 'cookies', title: 'Cookie Policy', description: 'Learn about our cookie usage', category: 'legal', icon: Cookie, action: () => navigate('/cookies') }
  ];

  const filteredResults = query
    ? allResults.filter(result =>
        result.title.toLowerCase().includes(query.toLowerCase()) ||
        result.description.toLowerCase().includes(query.toLowerCase())
      )
    : allResults;

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!open) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev => 
            prev < filteredResults.length - 1 ? prev + 1 : 0
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => 
            prev > 0 ? prev - 1 : filteredResults.length - 1
          );
          break;
        case 'Enter':
          e.preventDefault();
          if (filteredResults[selectedIndex]) {
            filteredResults[selectedIndex].action();
            onOpenChange(false);
            setQuery('');
          }
          break;
        case 'Escape':
          onOpenChange(false);
          setQuery('');
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, filteredResults, selectedIndex, onOpenChange]);

  const handleResultClick = (result: SearchResult) => {
    result.action();
    onOpenChange(false);
    setQuery('');
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'docs': return 'text-blue-500';
      case 'apis': return 'text-green-500';
      case 'agents': return 'text-purple-500';
      case 'pages': return 'text-orange-500';
      case 'legal': return 'text-red-500';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 overflow-hidden max-w-2xl cosmic-glass">
        <div className="flex items-center border-b border-border px-4 py-3">
          <Search className="mr-3 h-4 w-4 shrink-0 opacity-50" />
          <Input
            placeholder="Search documentation, APIs, and more..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
            autoFocus
          />
          <div className="ml-auto flex items-center gap-1">
            <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
              <span className="text-xs">ESC</span>
            </kbd>
          </div>
        </div>
        
        <div className="max-h-96 overflow-y-auto">
          {filteredResults.length === 0 ? (
            <div className="py-6 text-center text-sm text-muted-foreground">
              No results found for "{query}"
            </div>
          ) : (
            <div className="p-2">
              {filteredResults.map((result, index) => {
                const Icon = result.icon;
                return (
                  <div
                    key={result.id}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm cursor-pointer transition-colors",
                      index === selectedIndex
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-muted"
                    )}
                    onClick={() => handleResultClick(result)}
                  >
                    <Icon className={cn("h-4 w-4", getCategoryColor(result.category))} />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium">{result.title}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {result.description}
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">
                      {result.category}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        
        <div className="flex items-center justify-between border-t border-border px-4 py-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <kbd className="h-4 w-4 rounded border bg-muted px-1 font-mono">↑</kbd>
              <kbd className="h-4 w-4 rounded border bg-muted px-1 font-mono">↓</kbd>
              <span>navigate</span>
            </div>
            <div className="flex items-center gap-1">
              <kbd className="h-5 rounded border bg-muted px-1.5 font-mono">↵</kbd>
              <span>select</span>
            </div>
          </div>
          <span>Ctrl+K to search</span>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CommandPalette;