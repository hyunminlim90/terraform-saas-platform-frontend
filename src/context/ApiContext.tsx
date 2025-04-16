import React from 'react';
import { toast } from 'react-toastify';

import { ApiProviderProps, ApiContextType } from '../types/ApiContext';

import { LoadingContext } from './LoadingContext';
import { AuthContext } from './AuthContext';
import { TimerContext } from './TimerContext';

export const ApiContext = React.createContext<ApiContextType>({
    signupFetchApi: async (fetchDomain: string, fetchUrl: string, email: string, password: string) => {},
    loginStatusFetchApi: async (fetchDomain: string, fetchUrl: string) => {},
    csrfTokenFetchApi: async (fetchDomain: string, fetchUrl: string) => {},
});

export const ApiProvider = ({ children }: ApiProviderProps) => {

    const { 
        setIsLoading
    } = React.useContext(LoadingContext);

    const {
        isLoggedIn,
        setLoggedIn,

        authSetIsAdmin,

        authSetIsEnabled,

        authSetDbTable,

        authSetEmail,

        setInitialLoad,

        setAwsCloudElbListenerRuleCsrfToken
    } = React.useContext(AuthContext);

    const { 
        startTokenExpirationTimer
    } = React.useContext(TimerContext);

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
        try {
            await csrfTokenTask1 (
                fetchDomain,
                fetchUrl
            );
        } catch (error) {
            console.log(`에러 발생: ${error || '알 수 없는 오류'}`);
        } finally {
        }
    };

        const csrfTokenTask1 = async (
            fetchDomain: string,
            fetchUrl: string
        ) => {
            try {
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${fetchDomain}${fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                        }),
                        credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    const csrfToken = response1.headers.get('X-CSRF-TOKEN');
                    if (csrfToken) {
                        console.log(`The CSRF token has been successfully retrieved. (from ${fetchDomain}${fetchUrl})`);
                        switch (fetchDomain) {
                            case 'java-elb-listener-rule.opentofu.click:5443':
                                setAwsCloudElbListenerRuleCsrfToken(csrfToken);
                                return;
                            default:
                                return;
                        }
                    } else {
                        console.log(`CSRF token cannot be found in the response header. (from ${fetchDomain}${fetchUrl})`);
                    }
                } else {
                    console.log(`Failed to retrieve the CSRF token. (from ${fetchDomain}${fetchUrl})`);
                }
            } catch (error) {
                console.log(`에러 발생: ${error || '알 수 없는 오류'}`);
            } finally {
            }
        };

    /**
     * 
     * @param fetchDomain 
     * @param fetchUrl 
     * 
     * 로그인 상태 확인 및 토큰 만료 시간 갱신 API 호출 템플릿
     */

    const loginStatusFetchApi = async (
        fetchDomain: string,
        fetchUrl: string
    ) => {
        try {
            await loginStatusTask1 (
                fetchDomain,
                fetchUrl
            );
        } catch (error) {
            toast.error(`에러 발생: ${error || '알 수 없는 오류'}`);
        } finally {
        }
    };

        const loginStatusTask1 = async (
            fetchDomain: string,
            fetchUrl: string
        ) => {
            setIsLoading(true);
            try {
                const [
                    response1
                ] = await Promise.all([
                    fetch(`https://${fetchDomain}${fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                        }),
                        credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    const data = await response1.json();
                    setLoggedIn(false);
                    if (data.isEmail) {
                        setLoggedIn(true);
                        authSetEmail(data.email);
                        authSetIsAdmin(data.isAdmin);
                        authSetIsEnabled(data.isEnabled);
                        authSetDbTable(data.organization);
                    }
                    setIsLoading(false);
                    setInitialLoad(false);
                    if (data.remainingTimeInMillis) {
                        startTokenExpirationTimer(data.remainingTimeInMillis);
                    } else {
                        toast.error('토큰 만료 시간 정보를 불러오지 못했습니다. 관리자에게 문의해주세요.');
                    }
                    if (data.refreshTokenRemainingTime) {
                        console.log("jwtRefreshToken: " + (data.refreshTokenRemainingTime / (1000 * 60)).toFixed(2) + "분");
                    } else {
                        toast.error('인증 정보가 누락되었습니다. 다시 로그인 후 이용해주세요.');
                    }
                } else if (response1.status === 401) {
                    const data = await response1.json();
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
                    setIsLoading(false);
                    setInitialLoad(false);
                }
            } catch (error) {
                toast.error(`에러 발생: ${error || '알 수 없는 오류'}`);
                setIsLoading(false);
                setInitialLoad(false);
            } finally {
                setIsLoading(false);
            }
        };

    /**
     * 
     * @param csrfToken 
     * @param fetchDomain 
     * @param fetchUrl 
     * @param email 
     * @param password 
     * 
     * 회원 가입 API 호출 템플릿
     */
    const signupFetchApi = async (
        fetchDomain: string,
        fetchUrl: string,
        email: string,
        password: string
    ) => {
        try {
            await signupTask1 (
                fetchDomain,
                fetchUrl,
                email,
                password
            );
        } catch (error) {
            toast.error(`에러 발생: ${error || '알 수 없는 오류'}`);
        } finally {
        }
    };

        const signupTask1 = async (
            fetchDomain: string,
            fetchUrl: string,
            email: string,
            password: string
        ) => {
            setIsLoading(true);
            try {
                const [
                    response1
                ] = await Promise.all([
                    // response1
                    fetch(`https://${fetchDomain}${fetchUrl}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            "email": email,
                            "password": password
                        }),
                        // credentials: 'include'
                    })
                ]);
                if (response1.ok) {
                    const data = await response1.json();
                    toast.success(`${data}, 🎉 회원가입이 완료되었습니다!`);
                } else {
                    const data = await response1.json();
                    toast.error(`${data}, 🎉 회원가입이 실패했습니다.`);
                }
            } catch (error) {
                toast.error(`에러 발생: ${error || '알 수 없는 오류'}`);
            } finally {
                setIsLoading(false);
            }
        };

    return (
        <ApiContext.Provider value={{
            signupFetchApi,
            loginStatusFetchApi,
            csrfTokenFetchApi
        }}>
            {children}
        </ApiContext.Provider>
    );
};

export default ApiContext;