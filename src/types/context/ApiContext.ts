import { Token } from './GlobalContext';

export interface ApiProviderProps {
    children: React.ReactNode;
}

export type ApiContextType = {
    signupFetchApi: (
        fetchDomain: string,
        fetchUrl: string,
        email: string,
        password: string
    ) => Promise<void>;

    validationCodeFetchApi: (
        fetchDomain: string,
        fetchUrl: string,
        email: string
    ) => Promise<void>;

    loginFetchApi: (
        fetchDomain: string,
        fetchUrl: string,
        email: string,
        password: string
    ) => Promise<void>;

    addStsTokenFetchApi: (
        fetchDomain: string,
        fetchUrl: string,
        email: string,
        accessKey: string,
        secretKey: string,
        sessionToken: string
    ) => Promise<void>;

    loadStsTokensFetchApi: (
        fetchDomain: string,
        fetchUrl: string,
        email: string
    ) => Promise<void>;

    autoClearFetchApi: (
        fetchDomain: string,
        fetchUrl: string,
        tokens: Token[]
    ) => Promise<void>;

    deleteTokenFetchApi: (
        fetchDomain: string,
        fetchUrl: string,
        accountId: string
    ) => Promise<void>;

    loadResourceFetchApi: (
        matchedToken: Token,
        regionCode: string,
        authUserIndex: string,
        tab: string,
        isManualRefresh: boolean
    ) => Promise<void>;

    saveResourceFetchApi: (
        matchedToken: Token,
        regionCode: string,
        authUserIndex: string,
        tab: string,
        resourceSaveName: string,
        resource: Record<string, any> | null
    ) => Promise<void>;

    loadDraftVersionFetchApi: (
        matchedToken: Token,
        regionCode: string,
        authUserIndex: string,
        tab: string
    ) => Promise<void>;

    execTofuCmdFetchApi: (
        matchedToken: Token,
        regionCode: string,
        authUserIndex: string,
        tab: string,
        items: any[],
        cmd: string
    ) => Promise<void>;

    draftDeleteFetchApi: (
        matchedToken: Token,
        regionCode: string,
        authUserIndex: string,
        tab: string,
        resourceSaveName: string
    ) => Promise<void>;

    duplicateDraftFetchApi: (
        matchedToken: Token,
        duplicateRegionCode: string,
        authUserIndex: string,
        tab: string,
        duplicateDraftRecords: Array<Array<Record<string, any>>>
    ) => Promise<void>;

    emailVerificationCode: string | null;
    setEmailVerificationCode: React.Dispatch<React.SetStateAction<string | null>>;
};
