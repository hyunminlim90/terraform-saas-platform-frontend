import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

import { GlobalProviderProps, GlobalContextType, Token, ApiConfig } from '../types/GlobalContext';

export const GlobalContext = React.createContext<GlobalContextType>({
    emailCodeTimerActive: null,
    setEmailCodeTimerActive: () => {},

    initialLoad: true,
    setInitialLoad: () => {},
    
    authChecked: false,
    setAuthChecked: () => {},

    authEmail: '',
    authSetEmail: () => {},

    authSetIsAdmin: () => {},

    authIsEnabled: false,
    authSetIsEnabled: () => {},

    authPassword: '',
    authSetPassword: () => {},

    authDbTable: '',
    authSetDbTable: () => {},

    authUserIndex: '',
    authSetUserIndex: () => {},

    isLoggedIn: false,
    setLoggedIn: () => {},

    awsCloudStsCsrfToken: '',
    setAwsCloudStsCsrfToken: () => {},
    awsCloudLbListenerRuleCsrfToken: '',
    setAwsCloudLbListenerRuleCsrfToken: () => {},

    startTokenExpirationTimer: (expiresIn: number) => {},

    csrfTokenFetchApi: async (fetchDomain: string, fetchUrl: string) => {},

    tokens: [],
    setTokens: () => {},

    draftVersion: {},
    setDraftVersion: () => {},

    resource: null,
    setResource: () => {},

    selectedAccount: '----선택하세요----',
    setSelectedAccount: () => {},

    selectedRegion: '',
    setSelectedRegion: () => {},

    tab: '',
    setTab: () => {},

    resolveResourceApiConfig: () => { throw new Error("Context not initialized"); },

    regions: [],

    showSaveModal: false,
    setShowSaveModal: () => {},

    resourceSaveName: '',
    setResourceSaveName: () => {},

    toBoolean: () => false
});

export const GlobalProvider = ({ children }: GlobalProviderProps) => {

    const navigate = useNavigate();
    const location = useLocation();

    const [authChecked, setAuthChecked] = React.useState(false);
    const [initialLoad, setInitialLoad] = React.useState(true);

    const [emailCodeTimerActive, setEmailCodeTimerActive] = React.useState<boolean | null>(false);
    const [timerId, setTimerId]                           = React.useState<number | null>(null);

    const [authEmail, authSetEmail]         = React.useState<string>('');
    const [authPassword, authSetPassword]   = React.useState<string>('');

    const [isLoggedIn, setLoggedIn]         = React.useState<boolean>(false);
    const [authIsAdmin, authSetIsAdmin]     = React.useState<boolean>(false);
    const [authIsEnabled, authSetIsEnabled] = React.useState<boolean>(false);
    const [authDbTable, authSetDbTable]     = React.useState<string>('');
    const [authUserIndex, authSetUserIndex] = React.useState<string>('');

    const [tokens, setTokens]             = React.useState<Token[]>([]);
    const [draftVersion, setDraftVersion] = React.useState<Record<string, any[]> | null>(null);

    const [awsCloudStsCsrfToken, setAwsCloudStsCsrfToken]                       = React.useState<string>('');
    const [awsCloudLbListenerRuleCsrfToken, setAwsCloudLbListenerRuleCsrfToken] = React.useState<string>('');

    const [resource, setResource] = React.useState<Record<string, any> | null>(null);

    const [selectedAccount, setSelectedAccount] = React.useState<string>('----선택하세요----');
    const [selectedRegion, setSelectedRegion]   = React.useState<string>('');
    const [tab, setTab]                         = React.useState<string>('');

    const [showSaveModal, setShowSaveModal]       = React.useState(false);
    const [resourceSaveName, setResourceSaveName] = React.useState('');

    React.useEffect(() => {
        if (
            !initialLoad &&
            location.pathname !== '/' &&
            location.pathname !== '/login' &&
            location.pathname !== '/signup'
        ) {
            
            loginStatusFetchApi();

            csrfTokenFetchApi (
                'java-sts.opentofu.click:2443',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-lb-listener-rule.opentofu.click:5443',
                '/api/v1/auth/csrf-token'
            );
        } 
    }, [location]);

    React.useEffect(() => {
        csrfTokenFetchApi (
            'java-sts.opentofu.click:2443',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-lb-listener-rule.opentofu.click:5443',
            '/api/v1/auth/csrf-token'
        );
        loginStatusFetchApi();
    }, []);

    React.useEffect(() => {
        if (!isLoggedIn) {
            setAwsCloudStsCsrfToken('');
            setAwsCloudLbListenerRuleCsrfToken('');
        }
    }, [isLoggedIn]); 

    React.useEffect(() => {
        setResource(null);
        setDraftVersion(null);
    }, [selectedAccount, selectedRegion, tab]);

    const startTokenExpirationTimer = (expiresIn: number) => {
        // console.log("expiresIn: ", (expiresIn / (1000 * 60)).toFixed(2), "분");
        if (timerId) {
            clearTimeout(timerId);
        }
        const newTimerId = window.setTimeout(
            () => {
                loginStatusFetchApi();
            },
            expiresIn
        );

        setTimerId(newTimerId);
    };

    const resolveResourceApiConfig = (resourceType: string): ApiConfig => {
        switch (resourceType) {
            case 'awsLbListenerRule':
                return {
                    fetchDomain: 'java-lb-listener-rule.opentofu.click:5443',
                    fetchUrl: 'aws_lb_listener_rule',
                    csrf: awsCloudLbListenerRuleCsrfToken
                };
            
            default:
                throw new Error(`지원하지 않는 리소스 타입: ${resourceType}`);
        }
    };

    const toBoolean = (value: string): boolean => {
        return value.toLowerCase() === 'true';
    };

    const regions = selectedAccount && selectedAccount !== '----선택하세요----' ? 
        [
            'us-east-1 (US East [N. Virginia])',
            'us-east-2 (US East [Ohio])',
            'us-west-1 (US West [N. California])',
            'us-west-2 (US West [Oregon])',
            'ap-south-1 (Asia Pacific [Mumbai])',
            'ap-northeast-3 (Asia Pacific [Osaka])',
            'ap-northeast-2 (Asia Pacific [Seoul])',
            'ap-southeast-1 (Asia Pacific [Singapore])',
            'ap-southeast-2 (Asia Pacific [Sydney])',
            'ap-northeast-1 (Asia Pacific [Tokyo])',
            'ca-central-1 (Canada [Central])',
            'eu-central-1 (Europe [Frankfurt])',
            'eu-west-1 (Europe [Ireland])',
            'eu-west-2 (Europe [London])',
            'eu-west-3 (Europe [Paris])',
            'eu-north-1 (Europe [Stockholm])',
            'sa-east-1 (South America [São Paulo])',
            // 'ap-east-1 (Asia Pacific (Hong Kong))',
            // 'ap-south-2 (Asia Pacific (Hyderabad))',
            // 'ap-southeast-3 (Asia Pacific (Jakarta))',
            // 'ap-southeast-4 (Asia Pacific (Melbourne))',
            // 'ap-southeast-5 (Asia Pacific (Malaysia))',
            // 'ca-west-1 (Canada West (Calgary))',
            // 'cn-north-1 (China (Beijing))',
            // 'cn-northwest-1 (China (Ningxia))',
            // 'eu-central-2 (Europe (Zurich))',
            // 'eu-south-1 (Europe (Milan))',
            // 'eu-south-2 (Europe (Spain))',
            // 'il-central-1 (Israel (Tel Aviv))',
            // 'me-south-1 (Middle East (Bahrain))',
            // 'me-central-1 (Middle East (UAE))',
            // 'af-south-1 (Africa (Cape Town))',
        ]
        : 
        [];

    /**
     * 
     * @param fetchDomain 
     * @param fetchUrl 
     * 
     * 로그인 상태 확인 및 토큰 만료 시간 갱신 API 호출 템플릿
     */
    const loginStatusFetchApi = () => {

        setAuthChecked(false);

        fetch("https://java-sso.opentofu.click:1443/api/v1/auth/login-check", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
            }),
            credentials: 'include'
        })
        .then((response) => {
            if (response.ok) {
                return response.json()
                .then((data) => {
                    setLoggedIn(true);
                    if (data.isEmail) {
                        authSetEmail(data.email);
                        authSetIsAdmin(data.isAdmin);
                        authSetIsEnabled(data.isEnabled);
                        authSetDbTable(data.dbTable);
                        authSetUserIndex(data.userIndex);
                    }
                    setInitialLoad(false);
                    if (data.remainingTimeInMillis) {
                        startTokenExpirationTimer(data.remainingTimeInMillis);
                    } else {
                        toast.error('토큰 만료 시간 정보를 불러오지 못했습니다. 관리자에게 문의해주세요.');
                    }
                    if (data.refreshTokenRemainingTime) {
                        // console.log("jwtRefreshToken: " + (data.refreshTokenRemainingTime / (1000 * 60)).toFixed(2) + "분");
                    } else {
                        toast.error('토큰 시간이 만료됐습니다. 다시 로그인 후 이용해주세요.');
                    }
                })
            } else if (response.status === 401) {
                return response.json()
                .then((data) => {
                    setLoggedIn(false);
                    if (isLoggedIn && data.message === 'jwtAccessTokenUserEmailDoesNotExist') {
                        toast.error('회원 정보를 확인할 수 없습니다. 다시 로그인해주세요.');
                    } else if (isLoggedIn && data.message === 'invalidJwtRefreshToken') {
                        toast.error('인증 정보가 유효하지 않습니다. 다시 로그인해주세요.');
                    } else if (isLoggedIn && data.message === 'expiredJwtRefreshToken') {
                        toast.error('세션이 만료되었습니다. 다시 로그인해주세요.');
                    } else if (isLoggedIn && data.message === 'jwtRefreshTokenUserEmailDoesNotExist') {
                        toast.error('세션 정보가 유효하지 않습니다. 다시 로그인해주세요.');
                    } else if (isLoggedIn && data.message === 'jwtTokenUserEmailNotMatching') {
                        toast.error('세션 정보가 올바르지 않습니다. 다시 로그인해주세요.');
                    } else if (isLoggedIn && data.message === 'jwtTokenUnknownError') {
                        toast.error('세션 오류가 발생했습니다. 다시 로그인해주세요.');
                    }
                    setInitialLoad(false);
                })
            }
        })
        .catch((error) => {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 로그인을 시도해 주세요.`);
            setInitialLoad(false);
        })
        .finally(() => {
            setAuthChecked(true);
        });
    };

    /**
     * 
     * @param fetchDomain 
     * @param fetchUrl 
     * 
     * @returns csrfToken
     * 
     * 각 백엔드 서버에서 csrf 토큰을 가져오는 API 호출 템플릿
     */
    const csrfTokenFetchApi = async (
        fetchDomain: string,
        fetchUrl: string
    ) => {
        fetch(`https://${fetchDomain}${fetchUrl}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
            }),
            credentials: 'include'
        })
        .then((response) => {
            if (response.ok) {
                const csrfToken = response.headers.get('X-CSRF-TOKEN');
                if (csrfToken) {
                    console.log(`The CSRF token has been successfully retrieved. (from ${fetchDomain}${fetchUrl})`);
                    switch (fetchDomain) {
                        case 'java-sts.opentofu.click:2443':
                            setAwsCloudStsCsrfToken(csrfToken);
                            return;
                        case 'java-lb-listener-rule.opentofu.click:5443':
                            setAwsCloudLbListenerRuleCsrfToken(csrfToken);
                            return;
                        default:
                            return;
                    };
                } else {
                    console.log(`CSRF token cannot be found in the response header. (from ${fetchDomain}${fetchUrl})`);
                }
            } else {
                console.log(`Failed to retrieve the CSRF token. (from ${fetchDomain}${fetchUrl})`);
            }
        })
        .catch((error) => {
        })
        .finally(() => {
        });
    };

    if (
        isLoggedIn &&
        (location.pathname === '/login' || location.pathname === '/signup')
    ) {
        navigate(-1);
        return null;
    }

    return (
        <GlobalContext.Provider value={{
            isLoggedIn,
            setLoggedIn,

            authChecked,
            setAuthChecked,

            initialLoad,
            setInitialLoad,

            emailCodeTimerActive,
            setEmailCodeTimerActive,

            authEmail,
            authSetEmail,

            authSetIsAdmin,

            authIsEnabled,
            authSetIsEnabled,

            authDbTable,
            authSetDbTable,

            authPassword,
            authSetPassword,

            authUserIndex,
            authSetUserIndex,

            awsCloudStsCsrfToken,
            setAwsCloudStsCsrfToken,
            awsCloudLbListenerRuleCsrfToken,
            setAwsCloudLbListenerRuleCsrfToken,

            startTokenExpirationTimer,

            csrfTokenFetchApi,

            tokens,
            setTokens,

            draftVersion,
            setDraftVersion,

            resource,
            setResource,

            selectedAccount,
            setSelectedAccount,

            selectedRegion,
            setSelectedRegion,

            tab,
            setTab,

            resolveResourceApiConfig,

            regions,

            showSaveModal,
            setShowSaveModal,

            resourceSaveName,
            setResourceSaveName,

            toBoolean
        }}>
            {children}
        </GlobalContext.Provider>
    );
};

export default GlobalContext;
