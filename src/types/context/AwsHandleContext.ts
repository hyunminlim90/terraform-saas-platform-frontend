export interface AwsHandleProviderProps {
    children: React.ReactNode;
}

export interface AwsHandleContextType {
    handleLoadResource: (overrideTab?: string) => Promise<void>;
    accounts: { label: string, value: string }[];
    handleColumnCopy: (rows: NodeListOf<HTMLTableRowElement>, columnIndex: number) => void;
    handleChangeTab: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    toggleSidebar: () => void;
    isSidebarOpen: boolean;
    setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
    handleLoadDraftVersion: () => Promise<void>;
    handlePageRefresh: (page: string) => void;
}
