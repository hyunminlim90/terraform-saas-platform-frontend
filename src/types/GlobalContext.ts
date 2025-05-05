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

    authUserIndex: string;
    authSetUserIndex: React.Dispatch<React.SetStateAction<string>>;

    awsCloudStsCsrfToken: string;
    setAwsCloudStsCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudLbListenerRuleCsrfToken: string;
    setAwsCloudLbListenerRuleCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    startTokenExpirationTimer: (expiresIn: number) => void;

    csrfTokenFetchApi: (fetchDomain: string, fetchUrl: string) => Promise<void>;

    tokens: Token[];
    setTokens: React.Dispatch<React.SetStateAction<Token[]>>;

    draftVersion: DraftVersion[];
    setDraftVersion: React.Dispatch<React.SetStateAction<DraftVersion[]>>;

    resource: Record<string, any> | null;
    setResource: React.Dispatch<React.SetStateAction<Record<string, any> | null>>;

    selectedAccount: string;
    setSelectedAccount: React.Dispatch<React.SetStateAction<string>>;

    selectedRegion: string;
    setSelectedRegion: React.Dispatch<React.SetStateAction<string>>;

    tab: string;
    setTab: React.Dispatch<React.SetStateAction<string | ''>>;

    resolveResourceApiConfig: (resourceType: string) => ApiConfig;

    regions: string[];

    showSaveModal: boolean;
    setShowSaveModal: React.Dispatch<React.SetStateAction<boolean>>;

    resourceSaveName: string;
    setResourceSaveName: React.Dispatch<React.SetStateAction<string>>;

    toBoolean: (value: string) => boolean;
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

export interface DraftVersion {
    accountId: string;
    alias: string;
    resourceSaveName: string;
    createdAt: string;
}

export type ApiConfig = {
    fetchDomain: string;
    fetchUrl: string;
    csrf: string;
};
