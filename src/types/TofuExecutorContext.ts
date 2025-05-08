export interface TofuExecutorProviderProps {
    children: React.ReactNode;
}

export interface TofuExecutorContextType {
    handleTofuCmd: (items: any[], cmd: string) => Promise<void>;
}
