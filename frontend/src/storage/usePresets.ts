import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useICStorageClient } from './icStorageClient';
import type { StoredRecord } from '@/backend';

export function usePresets() {
  const client = useICStorageClient();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['presets'],
    queryFn: async () => {
      const records = await client.listPresets();
      return records;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async (preset: { id: string; name: string; content: string }) => {
      await client.overwritePreset(preset.id, preset.name, preset.content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['presets'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await client.deletePreset(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['presets'] });
    },
  });

  return {
    data,
    isLoading,
    savePreset: saveMutation.mutateAsync,
    deletePreset: deleteMutation.mutateAsync,
  };
}
