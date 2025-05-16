export interface JsonProviderProps {
    children: React.ReactNode;
}

export interface JsonContextType {
    showJson: boolean | null;
    setShowJson: React.Dispatch<React.SetStateAction<boolean | null>>;

    draftVersionJson: Record<string, any>[] | null;
    setDraftVersionJson: React.Dispatch<React.SetStateAction<Record<string, any>[] | null>>;
}
