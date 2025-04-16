import React from 'react';

import { Link, useNavigate, useLocation } from 'react-router-dom';

import { ApiContext } from './ApiContext';
import { TimerContext } from './TimerContext';

import { AuthProviderProps, AuthContextType } from '../types/AuthContext'

export const AuthContext = React.createContext<AuthContextType>({
    isLoggedIn: false,
    setLoggedIn: () => {},

    authIsAdmin: false,
    authSetIsAdmin: () => {},

    authIsEnabled: false,
    authSetIsEnabled: () => {},
    
    authDbTable: '',
    authSetDbTable: () => {},

    authEmail: '',
    authSetEmail: () => {},

    initialLoad: true,
    setInitialLoad: () => {},

    awsCloudElbListenerRuleCsrfToken: '',
    setAwsCloudElbListenerRuleCsrfToken: () => {},

    handleLoginSuccess: (expiresIn: number) => {},
});

export const AuthProvider = ({ children }: AuthProviderProps) => {

    const navigate         = useNavigate();
    const location         = useLocation();
    const previousLocation = React.useRef(location.pathname);

    const { 
        loginStatusFetchApi,
        csrfTokenFetchApi
    } = React.useContext(ApiContext);

    const { 
        startTokenExpirationTimer
    } = React.useContext(TimerContext);

    const [isLoggedIn, setLoggedIn]         = React.useState<boolean>(false);
    const [authIsAdmin, authSetIsAdmin]     = React.useState<boolean>(false);
    const [authIsEnabled, authSetIsEnabled] = React.useState<boolean>(false);
    const [authDbTable, authSetDbTable]     = React.useState<string>('');
    const [authEmail, authSetEmail]         = React.useState<string>('');
    
    const [initialLoad, setInitialLoad]     = React.useState<boolean>(true);

    const [awsCloudElbListenerRuleCsrfToken, setAwsCloudElbListenerRuleCsrfToken] = React.useState<string>('');

    React.useEffect(() => {
        if (
            !initialLoad &&
            location.pathname !== '/' &&
            location.pathname !== '/login' &&
            location.pathname !== '/signup'
        ) {
            loginStatusFetchApi(
                'java-sso.opentofu.click:1443',
                '/api/v1/auth/login-check'
            );

            csrfTokenFetchApi (
                'java-elb-listener-rule.opentofu.click:5443',
                '/api/v1/auth/csrf-token'
            );
        } 
    }, [location]);

    React.useEffect(() => {
        csrfTokenFetchApi (
            'java-elb-listener-rule.opentofu.click:5443',
            '/api/v1/auth/csrf-token'
        );

        loginStatusFetchApi(
            'java-sso.opentofu.click:1443',
            '/api/v1/auth/login-check'
        );
    }, []);

    React.useEffect(() => {
        if (!isLoggedIn) {
            setAwsCloudElbListenerRuleCsrfToken('');
        }
    }, [isLoggedIn]);

    const handleLoginSuccess = (expiresIn: number) => {
        console.log("called 'handleLoginSuccess()' ");
        console.log("expiresIn: ", expiresIn);

        startTokenExpirationTimer(expiresIn);
    };

    if (
        isLoggedIn &&
        (location.pathname === '/login' || location.pathname === '/signup')
    ) {
        console.log('로그인 상태 + 로그인 페이지 = 이전 페이지 이동');
        navigate(-1);
        return null;
    }

    return (
        <AuthContext.Provider value={{
            isLoggedIn,
            setLoggedIn,

            authIsAdmin,
            authSetIsAdmin,

            authIsEnabled,
            authSetIsEnabled,
            
            authDbTable,
            authSetDbTable,

            authEmail,
            authSetEmail,

            initialLoad,
            setInitialLoad,

            awsCloudElbListenerRuleCsrfToken,
            setAwsCloudElbListenerRuleCsrfToken,

            handleLoginSuccess,
        }}> 
            {children} 
        </AuthContext.Provider>
    );
};

export default AuthContext;
