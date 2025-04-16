export interface LoadingProviderProps {
    children: React.ReactNode;
}

export type LoadingContextType = {
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
};