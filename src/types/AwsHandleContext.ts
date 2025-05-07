export interface AwsHandleProviderProps {
    children: React.ReactNode;
}

export interface AwsHandleContextType {
    handleLoadResource: () => void;
    accounts: { label: string, value: string }[];
    handleColumnCopy: (rows: NodeListOf<HTMLTableRowElement>, columnIndex: number) => void;
    handleChangeTab: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    toggleSidebar: () => void;
    isSidebarOpen: boolean;
    setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
    hasClickedLoadDraft: boolean;
    setHasClickedLoadDraft: React.Dispatch<React.SetStateAction<boolean>>;
    handleLoadDraftVersion: () => void;
}
