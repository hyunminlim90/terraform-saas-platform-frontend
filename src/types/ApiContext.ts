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
    
    loginStatusFetchApi: (
        fetchDomain: string,
        fetchUrl: string
    ) => Promise<void>;

    csrfTokenFetchApi: (
        fetchDomain: string,
        fetchUrl: string
    ) => Promise<void>;

    validationCodeFetchApi: (
        fetchDomain: string,
        fetchUrl: string,
        email: string
    ) => Promise<void>;

    startTokenExpirationTimer: (expiresIn: number) => void;

    emailVerificationCode: string | null;
    setEmailVerificationCode: React.Dispatch<React.SetStateAction<string | null>>;
};
