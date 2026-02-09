import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { Session, MemoryItem, InstanceConfig, LogEntry } from '../../backend';

// Instance Queries
export function useListSessions() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Session[]>({
    queryKey: ['v0-sessions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSessions();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetSessionDetail(sessionId: string | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Session | null>({
    queryKey: ['v0-session', sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return null;
      return actor.getSessionDetail(sessionId);
    },
    enabled: !!actor && !actorFetching && !!sessionId,
  });
}

export function useCreateSession() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (title: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createSession(title);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['v0-sessions'] });
    },
  });
}

export function useSendMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ sessionId, message }: { sessionId: string; message: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.sendMessage(sessionId, message);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['v0-session', variables.sessionId] });
      queryClient.invalidateQueries({ queryKey: ['v0-sessions'] });
    },
  });
}

// Memory Queries
export function useGetMemory() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<MemoryItem[]>({
    queryKey: ['v0-memory'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMemory();
    },
    enabled: !!actor && !actorFetching,
  });
}

// Config Queries
export function useUpdateProviderConfig() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: InstanceConfig) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateProviderConfig(config);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['v0-provider-config'] });
      queryClient.invalidateQueries({ queryKey: ['v0-test-connection'] });
    },
  });
}

export function useTestProviderConnection() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.testProviderConnection();
    },
  });
}

// Logs Queries
export function useGetLogs(offset: number, limit: number) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<LogEntry[]>({
    queryKey: ['v0-logs', offset, limit],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLogs(BigInt(offset), BigInt(limit));
    },
    enabled: !!actor && !actorFetching,
  });
}
