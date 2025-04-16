export interface AuthProviderProps {
    children: React.ReactNode;
}

export interface AuthContextType {
    isLoggedIn: boolean;
    setLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;

    authIsAdmin: boolean;
    authSetIsAdmin: React.Dispatch<React.SetStateAction<boolean>>;

    authIsEnabled: boolean;
    authSetIsEnabled: React.Dispatch<React.SetStateAction<boolean>>;

    authDbTable: string;
    authSetDbTable: React.Dispatch<React.SetStateAction<string>>;

    authEmail: string;
    authSetEmail: React.Dispatch<React.SetStateAction<string>>;

    initialLoad: boolean;
    setInitialLoad: React.Dispatch<React.SetStateAction<boolean>>;

    awsCloudElbListenerRuleCsrfToken: string;
    setAwsCloudElbListenerRuleCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    handleLoginSuccess: (expiresIn: number) => void;
}