export interface TimerProviderProps {
    children: React.ReactNode;
}

export type TimerContextType = {
    startTokenExpirationTimer: (expiresIn: number) => void;
};