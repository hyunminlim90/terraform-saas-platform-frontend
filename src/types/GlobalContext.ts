export interface GlobalProviderProps {
    children: React.ReactNode;
}

export type GlobalContextType = {
    emailCodeTimerActive: boolean | null;
    setEmailCodeTimerActive: React.Dispatch<React.SetStateAction<boolean | null>>;
};