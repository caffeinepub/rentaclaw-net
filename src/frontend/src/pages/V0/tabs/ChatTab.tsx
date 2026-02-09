import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Plus, Send, MessageSquare, Loader2 } from 'lucide-react';
import { useListSessions, useGetSessionDetail, useCreateSession, useSendMessage } from '@/hooks/v0/useV0Queries';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function ChatTab() {
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [newSessionTitle, setNewSessionTitle] = useState('');
  const [showNewSessionInput, setShowNewSessionInput] = useState(false);
  const [messageInput, setMessageInput] = useState('');

  const { data: sessions = [], isLoading: sessionsLoading, error: sessionsError } = useListSessions();
  const { data: sessionDetail, isLoading: sessionLoading, error: sessionError } = useGetSessionDetail(selectedSessionId);
  const createSession = useCreateSession();
  const sendMessage = useSendMessage();

  const handleCreateSession = async () => {
    if (!newSessionTitle.trim()) return;
    try {
      const sessionId = await createSession.mutateAsync(newSessionTitle);
      setSelectedSessionId(sessionId);
      setNewSessionTitle('');
      setShowNewSessionInput(false);
    } catch (error) {
      console.error('Failed to create session:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!messageInput.trim() || !selectedSessionId) return;
    try {
      await sendMessage.mutateAsync({ sessionId: selectedSessionId, message: messageInput });
      setMessageInput('');
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Sessions List */}
      <Card className="lg:col-span-1">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Sessions</CardTitle>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowNewSessionInput(!showNewSessionInput)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <CardDescription>Your conversation threads</CardDescription>
        </CardHeader>
        <CardContent>
          {showNewSessionInput && (
            <div className="mb-4 space-y-2">
              <Input
                placeholder="Session title..."
                value={newSessionTitle}
                onChange={(e) => setNewSessionTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreateSession()}
              />
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  onClick={handleCreateSession}
                  disabled={createSession.isPending || !newSessionTitle.trim()}
                >
                  {createSession.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    'Create'
                  )}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setShowNewSessionInput(false);
                    setNewSessionTitle('');
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {sessionsLoading && (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          )}

          {sessionsError && (
            <Alert variant="destructive">
              <AlertDescription>Failed to load sessions</AlertDescription>
            </Alert>
          )}

          {!sessionsLoading && sessions.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No sessions yet</p>
              <p className="text-xs">Create one to get started</p>
            </div>
          )}

          <ScrollArea className="h-[400px]">
            <div className="space-y-2">
              {sessions.map((session) => (
                <Button
                  key={session.id}
                  variant={selectedSessionId === session.id ? 'secondary' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedSessionId(session.id)}
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  <span className="truncate">{session.title}</span>
                </Button>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Chat Area */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>
            {sessionDetail ? sessionDetail.title : 'Select a session'}
          </CardTitle>
          <CardDescription>
            {sessionDetail
              ? `${sessionDetail.turns.length} messages`
              : 'Choose a session from the list or create a new one'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!selectedSessionId && (
            <div className="flex items-center justify-center h-[400px] text-muted-foreground">
              <div className="text-center">
                <MessageSquare className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p>Select a session to start chatting</p>
              </div>
            </div>
          )}

          {selectedSessionId && sessionLoading && (
            <div className="flex items-center justify-center h-[400px]">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}

          {selectedSessionId && sessionError && (
            <Alert variant="destructive">
              <AlertDescription>Failed to load session details</AlertDescription>
            </Alert>
          )}

          {selectedSessionId && sessionDetail && (
            <div className="space-y-4">
              <ScrollArea className="h-[400px] pr-4">
                <div className="space-y-4">
                  {sessionDetail.turns.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <p className="text-sm">No messages yet</p>
                      <p className="text-xs">Send a message to start the conversation</p>
                    </div>
                  )}
                  {sessionDetail.turns.map((turn) => (
                    <div
                      key={turn.id.toString()}
                      className={`flex ${turn.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg px-4 py-2 ${
                          turn.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{turn.message}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {new Date(Number(turn.timestamp) / 1000000).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <Separator />

              <div className="flex space-x-2">
                <Textarea
                  placeholder="Type your message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  className="min-h-[80px]"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={sendMessage.isPending || !messageInput.trim()}
                  className="self-end"
                >
                  {sendMessage.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
