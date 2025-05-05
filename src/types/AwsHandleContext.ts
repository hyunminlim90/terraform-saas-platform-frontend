export interface AwsHandleProviderProps {
    children: React.ReactNode;
}

export interface AwsHandleContextType {
    handleLoadResource: () => void;
    accounts: { label: string, value: string }[];
    filteredResourceItems: any[];
    handleColumnCopy: (rows: NodeListOf<HTMLTableRowElement>, columnIndex: number) => void;
    handleChangeTab: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    toggleSidebar: () => void;
    isSidebarOpen: boolean;
    setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
    resourceSearchTerm: string;
    setResourceSearchTerm: React.Dispatch<React.SetStateAction<string>>;
    handleLoadDraftVersion: () => void;
}
