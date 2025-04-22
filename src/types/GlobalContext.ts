export interface GlobalProviderProps {
    children: React.ReactNode;
}

export type GlobalContextType = {
    isLoggedIn: boolean;
    setLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;

    initialLoad: boolean;
    setInitialLoad: React.Dispatch<React.SetStateAction<boolean>>;

    authChecked: boolean;
    setAuthChecked: React.Dispatch<React.SetStateAction<boolean>>;

    emailCodeTimerActive: boolean | null;
    setEmailCodeTimerActive: React.Dispatch<React.SetStateAction<boolean | null>>;

    authEmail: string;
    authSetEmail: React.Dispatch<React.SetStateAction<string>>;

    authSetIsAdmin: React.Dispatch<React.SetStateAction<boolean>>;

    authIsEnabled: boolean;
    authSetIsEnabled: React.Dispatch<React.SetStateAction<boolean>>;

    authDbTable: string;
    authSetDbTable: React.Dispatch<React.SetStateAction<string>>;

    authPassword: string;
    authSetPassword: React.Dispatch<React.SetStateAction<string>>;

    awsCloudStsCsrfToken: string;

    // awsCloudElbListenerRuleCsrfToken: string;
    setAwsCloudElbListenerRuleCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    startTokenExpirationTimer: (expiresIn: number) => void;

    csrfTokenFetchApi: (fetchDomain: string, fetchUrl: string) => Promise<void>;

    tokens: Token[];
    setTokens: React.Dispatch<React.SetStateAction<Token[]>>;
};

export interface Token {
    accountId: string;
    alias: string;
    authEmailId: string;
    awsAccessKey: string;
    awsSecretAccessKey: string;
    awsSessionToken: string;
    createdAt: string;
    roleName: string;
    updatedAt: string;
}
