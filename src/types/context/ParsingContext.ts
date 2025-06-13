export interface ParsingProviderProps {
    children: React.ReactNode;
}

export interface ParsingContextType {
    parseKeyValueParams: (params?: string[], mode?: string) => { key: string; value: string; }[];
    serializeKeyValueParams: (params?: { key: string; value: string; }[], mode?: string) => string[];
    serializeKeyParams: (params?: { key: string; value: string; }[]) => string[];
}
