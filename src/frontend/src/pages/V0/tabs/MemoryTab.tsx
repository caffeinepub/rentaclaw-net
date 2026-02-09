import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Brain, Loader2, Trash2 } from 'lucide-react';
import { useGetMemory } from '@/hooks/v0/useV0Queries';

export default function MemoryTab() {
  const { data: memoryItems = [], isLoading, error } = useGetMemory();

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Memory Store</CardTitle>
              <CardDescription>
                Long-term memory items, facts, and preferences
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Brain className="h-4 w-4" />
              <span>{memoryItems.length} items</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertDescription>Failed to load memory items</AlertDescription>
            </Alert>
          )}

          {!isLoading && memoryItems.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Brain className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p className="text-sm">No memory items yet</p>
              <p className="text-xs">Memory items will appear here as you interact with the system</p>
            </div>
          )}

          {!isLoading && memoryItems.length > 0 && (
            <ScrollArea className="h-[500px]">
              <div className="space-y-3">
                {memoryItems.map((item) => (
                  <Card key={item.id.toString()} className="border-l-4 border-l-primary">
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm">{item.content}</p>
                          <p className="text-xs text-muted-foreground mt-2">
                            ID: {item.id.toString()}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
