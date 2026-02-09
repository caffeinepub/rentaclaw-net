import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Server } from 'lucide-react';
import RequireV0Auth from './components/RequireV0Auth';
import ChatTab from './tabs/ChatTab';
import ProvidersGatewaysTab from './tabs/ProvidersGatewaysTab';
import MemoryTab from './tabs/MemoryTab';
import LogsTab from './tabs/LogsTab';

export default function InstanceDetailPage() {
  const [activeTab, setActiveTab] = useState('chat');

  return (
    <RequireV0Auth>
      <div className="container py-8">
        <div className="max-w-7xl mx-auto">
          {/* Instance Header */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Server className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle>My Instance</CardTitle>
                  <CardDescription>Personal OpenClaw deployment</CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="chat">Chat</TabsTrigger>
              <TabsTrigger value="providers">Providers & Gateways</TabsTrigger>
              <TabsTrigger value="memory">Memory</TabsTrigger>
              <TabsTrigger value="logs">Logs</TabsTrigger>
            </TabsList>

            <TabsContent value="chat" className="space-y-4">
              <ChatTab />
            </TabsContent>

            <TabsContent value="providers" className="space-y-4">
              <ProvidersGatewaysTab />
            </TabsContent>

            <TabsContent value="memory" className="space-y-4">
              <MemoryTab />
            </TabsContent>

            <TabsContent value="logs" className="space-y-4">
              <LogsTab />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </RequireV0Auth>
  );
}
