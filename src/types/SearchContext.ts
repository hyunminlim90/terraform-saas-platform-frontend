export interface SearchProviderProps {
    children: React.ReactNode;
}

export interface SearchContextType {
    resourceSearchTerm: string;
    setResourceSearchTerm: React.Dispatch<React.SetStateAction<string>>;

    filteredResourceItems: any[];
}
