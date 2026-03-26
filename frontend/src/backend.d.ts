import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface StoredRecord {
    content: string;
    metadata: string;
    shardId?: string;
    timestamp: bigint;
    clusterId?: string;
    networkId?: string;
}
export interface backendInterface {
    deleteRunSummary(id: string): Promise<void>;
    deleteUserPreset(id: string): Promise<void>;
    getAllRunSummaries(): Promise<Array<StoredRecord>>;
    getAllUserPresets(): Promise<Array<StoredRecord>>;
    overwriteRunSummary(id: string, metadata: string, content: string, clusterId: string | null, networkId: string | null, shardId: string | null): Promise<void>;
    overwriteUserPreset(id: string, metadata: string, content: string, clusterId: string | null, networkId: string | null, shardId: string | null): Promise<void>;
    saveRunSummary(id: string, metadata: string, content: string, clusterId: string | null, networkId: string | null, shardId: string | null): Promise<void>;
    saveUserPreset(id: string, metadata: string, content: string, clusterId: string | null, networkId: string | null, shardId: string | null): Promise<void>;
}
