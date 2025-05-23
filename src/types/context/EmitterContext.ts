export interface EmitterProviderProps {
    children: React.ReactNode;
}

export interface EmitterContextType {
    emitterUniqueIdRef: React.RefObject<string | null>;

    emitterSubscribe: (callback: (log: string) => void) => void;
    emitterUnsubscribe: (callback: (log: string) => void) => void;

    logVisible: boolean;
    setLogVisible: React.Dispatch<React.SetStateAction<boolean>>;

    connectStream: (fetchDomain: string, uniqueId: string) => void;
    stopStream: () => void;

    handleCloseLogViewer: () => void;
}
