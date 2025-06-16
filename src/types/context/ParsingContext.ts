export interface ParsingProviderProps {
    children: React.ReactNode;
}

export interface ParsingContextType {
    parseKeyValueParams: (params?: string[], mode?: string) => { customId?: number; key: string; value: string; }[];
    parseObjectToParams: (params?: { [key: string]: string }) => { key: string; value: string }[];
    serializeKeyValueParams: (params?: { customId?: number; key: string; value: string; }[], mode?: string) => string[];
    serializeKeyParams: (params?: { key: string; value: string; }[]) => string[];
    serializeArrayToParams: (params?: { key: string; value: string }[]) => { [key: string]: string };
}
