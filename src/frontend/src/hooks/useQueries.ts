import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ProductSpecification, UserProfile } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Product Specification Queries
export function useGetAllSpecifications() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ProductSpecification[]>({
    queryKey: ['specifications'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSpecifications();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetSpecification(title: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ProductSpecification | null>({
    queryKey: ['specification', title],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSpecification(title);
    },
    enabled: !!actor && !actorFetching && !!title,
  });
}

export function useUpsertSpecification() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (spec: ProductSpecification) => {
      if (!actor) throw new Error('Actor not available');
      return actor.upsertSpecification(spec);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['specifications'] });
    },
  });
}
