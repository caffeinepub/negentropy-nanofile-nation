import { useActor } from '@/hooks/useActor';

export function useICStorageClient() {
  const { actor } = useActor();

  const savePreset = async (id: string, metadata: string, content: string) => {
    if (!actor) throw new Error('Actor not initialized');
    await actor.saveUserPreset(id, metadata, content, null, null, null);
  };

  const overwritePreset = async (id: string, metadata: string, content: string) => {
    if (!actor) throw new Error('Actor not initialized');
    await actor.overwriteUserPreset(id, metadata, content, null, null, null);
  };

  const listPresets = async () => {
    if (!actor) throw new Error('Actor not initialized');
    return await actor.getAllUserPresets();
  };

  const deletePreset = async (id: string) => {
    if (!actor) throw new Error('Actor not initialized');
    await actor.deleteUserPreset(id);
  };

  const saveRunSummary = async (id: string, metadata: string, content: string) => {
    if (!actor) throw new Error('Actor not initialized');
    await actor.saveRunSummary(id, metadata, content, null, null, null);
  };

  const overwriteRunSummary = async (id: string, metadata: string, content: string) => {
    if (!actor) throw new Error('Actor not initialized');
    await actor.overwriteRunSummary(id, metadata, content, null, null, null);
  };

  const listRunSummaries = async () => {
    if (!actor) throw new Error('Actor not initialized');
    return await actor.getAllRunSummaries();
  };

  const deleteRunSummary = async (id: string) => {
    if (!actor) throw new Error('Actor not initialized');
    await actor.deleteRunSummary(id);
  };

  return {
    savePreset,
    overwritePreset,
    listPresets,
    deletePreset,
    saveRunSummary,
    overwriteRunSummary,
    listRunSummaries,
    deleteRunSummary,
  };
}
