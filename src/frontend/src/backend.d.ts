import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Session {
    id: string;
    title: string;
    turns: Array<Turn>;
    owner: Principal;
}
export interface LogEntry {
    message: string;
    timestamp: bigint;
}
export interface InstanceConfig {
    model: string;
    provider: string;
    temperature: number;
}
export interface MemoryItem {
    id: bigint;
    content: string;
}
export interface Turn {
    id: bigint;
    role: string;
    message: string;
    timestamp: bigint;
}
export interface Section {
    title: string;
    content: string;
}
export interface Subsection {
    title: string;
    content: string;
    sections: Array<Section>;
}
export interface ProductSpecification {
    title: string;
    subsections: Array<Subsection>;
    lastUpdated: bigint;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createSession(title: string): Promise<string>;
    getAllSpecifications(): Promise<Array<ProductSpecification>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getLogs(offset: bigint, limit: bigint): Promise<Array<LogEntry>>;
    getMemory(): Promise<Array<MemoryItem>>;
    getSessionDetail(sessionId: string): Promise<Session | null>;
    getSpecification(title: string): Promise<ProductSpecification | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initInstanceConfig(config: InstanceConfig): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    listSessions(): Promise<Array<Session>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    sendMessage(sessionId: string, message: string): Promise<void>;
    testProviderConnection(): Promise<boolean>;
    updateProviderConfig(config: InstanceConfig): Promise<void>;
    upsertSpecification(spec: ProductSpecification): Promise<void>;
}
