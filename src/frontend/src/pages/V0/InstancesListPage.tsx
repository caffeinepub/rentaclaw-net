import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Server, ArrowRight } from 'lucide-react';
import RequireV0Auth from './components/RequireV0Auth';

export default function InstancesListPage() {
  const navigate = useNavigate();

  return (
    <RequireV0Auth>
      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">System Instances</h1>
            <p className="text-muted-foreground">
              Manage your OpenClaw instance and configuration
            </p>
          </div>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Server className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>My Instance</CardTitle>
                    <CardDescription>Personal OpenClaw deployment</CardDescription>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm text-muted-foreground">Active</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    Last activity: {new Date().toLocaleDateString()}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Status: Ready for configuration
                  </p>
                </div>
                <Button
                  onClick={() => navigate({ to: '/system/instance' })}
                  className="flex items-center space-x-2"
                >
                  <span>Open Instance</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </RequireV0Auth>
  );
}
