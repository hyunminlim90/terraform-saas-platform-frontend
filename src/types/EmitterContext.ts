export interface EmitterProviderProps {
    children: React.ReactNode;
}

export interface EmitterContextType {
    emitterUniqueIdRef: React.RefObject<string | null>;

    emitterLogs: string[];
    setEmitterLogs: React.Dispatch<React.SetStateAction<string[]>>;

    connectStream: (fetchDomain: string, uniqueId: string) => void;
    stopStream: () => void;
}
