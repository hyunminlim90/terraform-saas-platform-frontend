import React from 'react';

import { TimerProviderProps, TimerContextType } from '../types/TimerContext';

import { ApiContext } from './ApiContext';

export const TimerContext = React.createContext<TimerContextType>({
    startTokenExpirationTimer: () => {},
});

export const TimerProvider = ({ children }: TimerProviderProps) => {

    const { 
        loginStatusFetchApi
    } = React.useContext(ApiContext);

    const [timerId, setTimerId] = React.useState<number | null>(null);

    const startTokenExpirationTimer = (expiresIn: number) => {
        console.log("expiresIn: ", (expiresIn / (1000 * 60)).toFixed(2), "분");
        if (timerId) {
            clearTimeout(timerId);
        }
        const newTimerId = window.setTimeout(
            () => {
                loginStatusFetchApi(
                    'java-sso.opentofu.click:1443',
                    '/api/v1/auth/login-check'
                );
            },
            expiresIn
        );

        setTimerId(newTimerId);
    };

    return (
        <TimerContext.Provider value={{
            startTokenExpirationTimer
        }}>
            {children}
        </TimerContext.Provider>
    );
};

export default TimerContext;
