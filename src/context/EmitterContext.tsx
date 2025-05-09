import React from 'react';

import { EmitterProviderProps, EmitterContextType } from '../types/EmitterContext'

import { LoadingContext } from './LoadingContext';

export const EmitterContext = React.createContext<EmitterContextType>({
    emitterUniqueIdRef: { current: null },

    emitterSubscribe: () => {},
    emitterUnsubscribe: () => {},

    logVisible: false,
    setLogVisible: () => {},

    connectStream: (fetchDomain: string, uniqueId: string) => {},
    stopStream: () => {},

    handleCloseLogViewer: () => {}
});

export const EmitterProvider = ({ children }: EmitterProviderProps) => {

    const { 
        setIsLoading
    } = React.useContext(LoadingContext);

    const [logVisible, setLogVisible]   = React.useState<boolean>(false);

    const emitterUniqueIdRef    = React.useRef<string | null>(null);
    const emitterSubscribersRef = React.useRef<Array<(log: string) => void>>([]);
    const evtSourceRef          = React.useRef<EventSource | null>(null);

    const emitterSubscribe = (callback: (log: string) => void) => {
        emitterSubscribersRef.current.push(callback);
    };

    const emitterUnsubscribe = (callback: (log: string) => void) => {
        emitterSubscribersRef.current = emitterSubscribersRef.current.filter((cb) => cb !== callback);
    };

    const MAX_RETRIES: number = 3
    const retryCountRef = React.useRef<number>(0);
    
    const connectStream = (fetchDomain: string, uniqueId: string) => {
        setIsLoading(false);
        setLogVisible(true);
        const evtSource = new EventSource(`https://${fetchDomain}/api/v1/request/aws-resources/stream-emitter?uniqueId=${uniqueId}`);
        evtSourceRef.current = evtSource;

        evtSourceRef.current.onopen = () => {
            retryCountRef.current = 0;
        };

        evtSourceRef.current.onmessage = (event) => {
            emitterSubscribersRef.current.forEach((cb) => cb(event.data));
        };

        evtSourceRef.current.onerror = () => {
            if (evtSourceRef.current?.readyState === EventSource.CONNECTING) {
                if (retryCountRef.current < MAX_RETRIES) {
                    retryCountRef.current++;
                    console.log(`재시도 #${retryCountRef.current}...`);
                    setTimeout(() => {
                        evtSourceRef.current?.close();
                        if (retryCountRef.current < MAX_RETRIES) {
                            connectStream(fetchDomain, uniqueId); 
                        }
                    }, 3000);
                } else {
                    evtSourceRef.current?.close();
                }
            } else if (evtSourceRef.current?.readyState === EventSource.CLOSED) {
                console.log('스트림 연결이 닫혔습니다.');
            }
        };
    };

    const stopStream = () => {
        if (evtSourceRef.current) {
            evtSourceRef.current.close();
            evtSourceRef.current = null;
        }
    };

    const handleCloseLogViewer = () => {
        stopStream();
        setLogVisible(false);
    };

    return (
        <EmitterContext.Provider value={{
            emitterUniqueIdRef,

            emitterSubscribe,
            emitterUnsubscribe,

            logVisible,
            setLogVisible,

            connectStream,
            stopStream,

            handleCloseLogViewer
        }}> 
            {children} 
        </EmitterContext.Provider>
    );
};

export default EmitterContext;
