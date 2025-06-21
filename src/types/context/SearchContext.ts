export interface SearchProviderProps {
    children: React.ReactNode;
}

export interface SearchContextType {
    searchTerm: string;
    setSearchTerm: React.Dispatch<React.SetStateAction<string>>;

    filteredResourceItems: any[];
    filteredDraftItems: [string, any[]][];
    filteredResourceFormItems: any[];

    handleFormSearch: () => void;
}
