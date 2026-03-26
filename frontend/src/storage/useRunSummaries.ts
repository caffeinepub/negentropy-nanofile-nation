import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useICStorageClient } from './icStorageClient';
import type { StoredRecord } from '@/backend';

export function useRunSummaries() {
  const client = useICStorageClient();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['runSummaries'],
    queryFn: async () => {
      const records = await client.listRunSummaries();
      return records;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async (summary: { id: string; name: string; content: string }) => {
      await client.overwriteRunSummary(summary.id, summary.name, summary.content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['runSummaries'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await client.deleteRunSummary(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['runSummaries'] });
    },
  });

  return {
    data,
    isLoading,
    saveSummary: saveMutation.mutateAsync,
    deleteSummary: deleteMutation.mutateAsync,
  };
}
