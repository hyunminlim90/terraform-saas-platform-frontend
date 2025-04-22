import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

import { GlobalProviderProps, GlobalContextType, Token } from '../types/GlobalContext';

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

    isLoggedIn: false,
    setLoggedIn: () => {},

    awsCloudStsCsrfToken: '',

    setAwsCloudElbListenerRuleCsrfToken: () => {},

    startTokenExpirationTimer: (expiresIn: number) => {},

    csrfTokenFetchApi: async (fetchDomain: string, fetchUrl: string) => {},

    tokens: [],
    setTokens: () => {},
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

    const [tokens, setTokens] = React.useState<Token[]>([]);

    const [awsCloudStsCsrfToken, setAwsCloudStsCsrfToken]                         = React.useState<string>('');
    const [awsCloudElbListenerRuleCsrfToken, setAwsCloudElbListenerRuleCsrfToken] = React.useState<string>('');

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

            // csrfTokenFetchApi (
            //     'java-lb-listener-rule.opentofu.click:5443',
            //     '/api/v1/auth/csrf-token'
            // );
        } 
    }, [location]);

    React.useEffect(() => {
        csrfTokenFetchApi (
            'java-sts.opentofu.click:2443',
            '/api/v1/auth/csrf-token'
        );

        // csrfTokenFetchApi (
        //     'java-lb-listener-rule.opentofu.click:5443',
        //     '/api/v1/auth/csrf-token'
        // );

        loginStatusFetchApi();
    }, []);

    React.useEffect(() => {
        if (!isLoggedIn) {
            setAwsCloudElbListenerRuleCsrfToken('');
        }
    }, [isLoggedIn]);

    if (
        isLoggedIn &&
        (location.pathname === '/login' || location.pathname === '/signup')
    ) {
        // console.log('로그인 상태 + 로그인 페이지 = 이전 페이지 이동');
        navigate(-1);
        return null;
    }

    const startTokenExpirationTimer = (expiresIn: number) => {
        console.log("expiresIn: ", (expiresIn / (1000 * 60)).toFixed(2), "분");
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
                        // case 'java-elb-listener-rule.opentofu.click:5443':
                        //     setAwsCloudElbListenerRuleCsrfToken(csrfToken);
                        //     return;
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

            awsCloudStsCsrfToken,

            setAwsCloudElbListenerRuleCsrfToken,

            startTokenExpirationTimer,

            csrfTokenFetchApi,

            tokens,
            setTokens
        }}>
            {children}
        </GlobalContext.Provider>
    );
};

export default GlobalContext;
