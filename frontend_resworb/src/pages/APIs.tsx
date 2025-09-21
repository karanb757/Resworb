import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Code, 
  Play, 
  Copy, 
  Check, 
  Key, 
  Zap, 
  Database, 
  Webhook,
  Shield,
  Clock,
  BarChart3
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const APIs = () => {
  const [activeEndpoint, setActiveEndpoint] = useState('agents');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [testResponse, setTestResponse] = useState<string>('');

  const endpoints = [
    {
      id: 'agents',
      method: 'GET',
      path: '/api/v1/agents',
      title: 'List Agents',
      description: 'Retrieve all available agents in your library',
      category: 'Agent Management'
    },
    {
      id: 'create-pipeline',
      method: 'POST',
      path: '/api/v1/pipelines',
      title: 'Create Pipeline',
      description: 'Create a new automation pipeline',
      category: 'Pipeline Management'
    },
    {
      id: 'execute-pipeline',
      method: 'POST',
      path: '/api/v1/pipelines/{id}/execute',
      title: 'Execute Pipeline',
      description: 'Execute a pipeline and track results',
      category: 'Pipeline Execution'
    },
    {
      id: 'webhooks',
      method: 'POST',
      path: '/api/v1/webhooks',
      title: 'Create Webhook',
      description: 'Set up webhooks for pipeline events',
      category: 'Webhooks'
    }
  ];

  const codeExamples = {
    javascript: `
// Initialize the API client
const ResworAPI = require('@resworb/api');
const client = new ResworAPI('your-api-key');

// List all agents
const agents = await client.agents.list();
console.log(agents);

// Create a pipeline
const pipeline = await client.pipelines.create({
  name: "Finance Automation",
  agents: [
    { type: "sheet-agent", config: { source: "excel" } },
    { type: "finance-agent", config: { analysis: "roi" } }
  ]
});

// Execute pipeline
const result = await client.pipelines.execute(pipeline.id, {
  input: { file_url: "https://example.com/data.xlsx" }
});
    `,
    python: `
# Install: pip install resworb-api
from resworb import ResworAPI

# Initialize client
client = ResworAPI(api_key="your-api-key")

# List all agents
agents = client.agents.list()
print(agents)

# Create a pipeline
pipeline = client.pipelines.create({
    "name": "Finance Automation",
    "agents": [
        {"type": "sheet-agent", "config": {"source": "excel"}},
        {"type": "finance-agent", "config": {"analysis": "roi"}}
    ]
})

# Execute pipeline
result = client.pipelines.execute(
    pipeline["id"], 
    input={"file_url": "https://example.com/data.xlsx"}
)
print(result)
    `,
    curl: `
# List agents
curl -X GET "https://api.resworb.com/v1/agents" \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json"

# Create pipeline
curl -X POST "https://api.resworb.com/v1/pipelines" \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Finance Automation",
    "agents": [
      {"type": "sheet-agent", "config": {"source": "excel"}},
      {"type": "finance-agent", "config": {"analysis": "roi"}}
    ]
  }'

# Execute pipeline
curl -X POST "https://api.resworb.com/v1/pipelines/{pipeline_id}/execute" \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{"input": {"file_url": "https://example.com/data.xlsx"}}'
    `
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleTestAPI = () => {
    // Simulate API response
    setTestResponse(JSON.stringify({
      "status": "success",
      "data": {
        "agents": [
          {
            "id": "sheet-agent",
            "name": "Sheet Agent",
            "description": "Analyze Excel and CSV data",
            "tokens_per_run": 15
          },
          {
            "id": "finance-agent", 
            "name": "Finance Agent",
            "description": "Financial analysis and ROI calculations",
            "tokens_per_run": 25
          }
        ]
      }
    }, null, 2));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Code className="w-4 h-4" />
            Developer APIs
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Build with Resworb APIs
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Integrate AI agents into your applications with our RESTful APIs. 
            Simple, powerful, and built for scale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2">
              <Key className="w-4 h-4" />
              Get API Key
            </Button>
            <Button variant="outline" size="lg" className="gap-2">
              <Play className="w-4 h-4" />
              Try in Sandbox
            </Button>
          </div>
        </div>

        {/* API Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardContent className="p-6 text-center">
              <Zap className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold mb-1">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold mb-1">&lt;200ms</div>
              <div className="text-sm text-muted-foreground">Response Time</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Shield className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold mb-1">SOC 2</div>
              <div className="text-sm text-muted-foreground">Compliant</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <BarChart3 className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold mb-1">10M+</div>
              <div className="text-sm text-muted-foreground">API Calls/Month</div>
            </CardContent>
          </Card>
        </div>

        {/* API Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Endpoint List */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-semibold mb-6">API Endpoints</h2>
            <div className="space-y-2">
              {endpoints.map((endpoint) => (
                <Button
                  key={endpoint.id}
                  variant={activeEndpoint === endpoint.id ? "default" : "ghost"}
                  className="w-full justify-start h-auto p-4"
                  onClick={() => setActiveEndpoint(endpoint.id)}
                >
                  <div className="text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge 
                        variant={endpoint.method === 'GET' ? 'secondary' : 'default'}
                        className="text-xs"
                      >
                        {endpoint.method}
                      </Badge>
                      <span className="font-medium">{endpoint.title}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {endpoint.path}
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {/* API Details */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="secondary">
                        {endpoints.find(e => e.id === activeEndpoint)?.method}
                      </Badge>
                      {endpoints.find(e => e.id === activeEndpoint)?.title}
                    </CardTitle>
                    <p className="text-muted-foreground mt-2">
                      {endpoints.find(e => e.id === activeEndpoint)?.description}
                    </p>
                  </div>
                  <Button size="sm" onClick={handleTestAPI} className="gap-2">
                    <Play className="w-4 h-4" />
                    Test
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="javascript" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                    <TabsTrigger value="python">Python</TabsTrigger>
                    <TabsTrigger value="curl">cURL</TabsTrigger>
                  </TabsList>
                  
                  {Object.entries(codeExamples).map(([lang, code]) => (
                    <TabsContent key={lang} value={lang} className="mt-4">
                      <div className="relative">
                        <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                          <code>{code.trim()}</code>
                        </pre>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="absolute top-2 right-2"
                          onClick={() => copyToClipboard(code, lang)}
                        >
                          {copiedCode === lang ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>

                {/* Response */}
                {testResponse && (
                  <div className="mt-6">
                    <h4 className="font-medium mb-2">Response</h4>
                    <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                      <code>{testResponse}</code>
                    </pre>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Authentication Section */}
        <div className="mt-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="w-5 h-5" />
                Authentication
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                All API requests require authentication using your API key. Include it in the Authorization header:
              </p>
              <div className="bg-muted p-4 rounded-lg">
                <code>Authorization: Bearer your_api_key_here</code>
              </div>
              <div className="mt-4">
                <Button className="gap-2">
                  <Key className="w-4 h-4" />
                  Generate API Key
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Rate Limits */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Rate Limits & Pricing</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Free Tier</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 1,000 requests/month</li>
                    <li>• Basic agents only</li>
                    <li>• Community support</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Pro Tier</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 100,000 requests/month</li>
                    <li>• All agents available</li>
                    <li>• Priority support</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Enterprise</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Unlimited requests</li>
                    <li>• Custom agents</li>
                    <li>• Dedicated support</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default APIs;