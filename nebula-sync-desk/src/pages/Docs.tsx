import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Search, 
  FileText, 
  Zap, 
  Code, 
  BookOpen, 
  ChevronRight,
  Copy,
  Check,
  ExternalLink
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Docs = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('getting-started');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const sidebarSections = [
    {
      title: 'Getting Started',
      items: [
        { id: 'getting-started', title: 'Quick Start', icon: Zap },
        { id: 'installation', title: 'Installation', icon: FileText },
        { id: 'authentication', title: 'Authentication', icon: Code }
      ]
    },
    {
      title: 'Agent Library',
      items: [
        { id: 'finance-agents', title: 'Finance Agents', icon: Zap },
        { id: 'research-agents', title: 'Research Agents', icon: BookOpen },
        { id: 'admin-agents', title: 'Admin Agents', icon: FileText }
      ]
    },
    {
      title: 'API Reference',
      items: [
        { id: 'rest-api', title: 'REST API', icon: Code },
        { id: 'webhooks', title: 'Webhooks', icon: ExternalLink },
        { id: 'sdks', title: 'SDKs', icon: BookOpen }
      ]
    }
  ];

  const docContent = {
    'getting-started': {
      title: 'Quick Start Guide',
      content: (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Welcome to Resworb</h2>
            <p className="text-muted-foreground mb-6">
              Get started with AI agents in minutes. No coding required - just pick, plug, and automate.
            </p>
          </div>
          
          <div className="bg-card p-6 rounded-lg border">
            <h3 className="text-lg font-medium mb-3">Three Simple Steps</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">1</div>
                <div>
                  <h4 className="font-medium">Choose an Agent</h4>
                  <p className="text-sm text-muted-foreground">Browse our library and select the perfect agent for your task</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">2</div>
                <div>
                  <h4 className="font-medium">Plug into Workflow</h4>
                  <p className="text-sm text-muted-foreground">Connect agents together to create powerful automation pipelines</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">3</div>
                <div>
                  <h4 className="font-medium">Automate & Track</h4>
                  <p className="text-sm text-muted-foreground">Let your agents work while you monitor results in real-time</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-3">Example: Finance Automation</h3>
            <div className="bg-card p-4 rounded-lg border">
              <code className="text-sm">
                Sheet Agent → Finance Agent → Report Agent → Email Agent
              </code>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Upload Excel data, analyze ROI, generate reports, and email to stakeholders automatically.
            </p>
          </div>
        </div>
      )
    },
    'finance-agents': {
      title: 'Finance Agents',
      content: (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Finance Agents</h2>
            <p className="text-muted-foreground mb-6">
              Automate financial analysis, reporting, and data processing with specialized agents.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="bg-card p-6 rounded-lg border">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Sheet Agent</h3>
                  <Badge variant="secondary" className="text-xs">15 tokens/run</Badge>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Analyze and transform Excel/PDF data into structured formats for financial analysis.
              </p>
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium mb-2">Inputs Accepted</h4>
                  <div className="flex gap-2">
                    <Badge variant="outline">Excel (.xlsx)</Badge>
                    <Badge variant="outline">CSV</Badge>
                    <Badge variant="outline">PDF</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Outputs Generated</h4>
                  <div className="flex gap-2">
                    <Badge variant="outline">JSON</Badge>
                    <Badge variant="outline">CSV</Badge>
                    <Badge variant="outline">Reports</Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Code className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">ROI Calculator Agent</h3>
                  <Badge variant="secondary" className="text-xs">25 tokens/run</Badge>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Calculate return on investment with advanced financial modeling and scenario analysis.
              </p>
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium mb-2">Key Features</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Multi-period ROI calculations</li>
                    <li>• Risk-adjusted returns</li>
                    <li>• Scenario modeling</li>
                    <li>• Visual chart generation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filteredSections = sidebarSections.map(section => ({
    ...section,
    items: section.items.filter(item =>
      !searchQuery || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(section => section.items.length > 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 border-r border-border bg-card/50 min-h-screen sticky top-0">
          <div className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search docs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <ScrollArea className="h-[calc(100vh-120px)]">
              <div className="space-y-4">
                {filteredSections.map((section, index) => (
                  <div key={index}>
                    <h3 className="px-2 py-1 text-sm font-medium text-muted-foreground">
                      {section.title}
                    </h3>
                    <div className="space-y-1">
                      {section.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Button
                            key={item.id}
                            variant="ghost"
                            className={cn(
                              "w-full justify-start gap-2 h-auto py-2",
                              activeSection === item.id && "bg-accent text-accent-foreground"
                            )}
                            onClick={() => setActiveSection(item.id)}
                          >
                            <Icon className="h-4 w-4" />
                            <span className="text-sm">{item.title}</span>
                            <ChevronRight className="h-3 w-3 ml-auto" />
                          </Button>
                        );
                      })}
                    </div>
                    {index < filteredSections.length - 1 && (
                      <Separator className="my-4" />
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="max-w-4xl mx-auto p-8">
            <div className="mb-8">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <span>Documentation</span>
                <ChevronRight className="h-3 w-3" />
                <span>{docContent[activeSection as keyof typeof docContent]?.title}</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight">
                {docContent[activeSection as keyof typeof docContent]?.title}
              </h1>
            </div>

            <div className="prose prose-gray max-w-none">
              {docContent[activeSection as keyof typeof docContent]?.content}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-12 pt-8 border-t border-border">
              <Button variant="outline" size="sm">
                ← Previous
              </Button>
              <Button variant="outline" size="sm">
                Next →
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Docs;