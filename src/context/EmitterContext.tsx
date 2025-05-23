import React from 'react';

import { EmitterProviderProps, EmitterContextType } from '../types/context/EmitterContext'

import { GlobalContext } from '../context/GlobalContext';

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
        setResourcesToDelete,

        tofuCmdRef
    } = React.useContext(GlobalContext);

    const [logVisible, setLogVisible] = React.useState<boolean>(false);

    const emitterUniqueIdRef    = React.useRef<string | null>(null);
    const emitterSubscribersRef = React.useRef<Array<(log: string) => void>>([]);
    const evtSourceRef          = React.useRef<EventSource | null>(null);

    const emitterSubscribe = (callback: (log: string) => void) => {
        emitterSubscribersRef.current.push(callback);
    };

    const emitterUnsubscribe = (callback: (log: string) => void) => {
        emitterSubscribersRef.current = emitterSubscribersRef.current.filter((cb) => cb !== callback);
    };
    
    const connectStream = (fetchDomain: string, uniqueId: string) => {
        if (evtSourceRef.current && evtSourceRef.current.readyState === EventSource.OPEN) { console.log('이미 연결된 스트림이 존재합니다.'); return; }
        
        setLogVisible(true);
        const evtSource = new EventSource(`https://${fetchDomain}/api/v1/request/aws-resources/stream-emitter?uniqueId=${uniqueId}`);
        evtSourceRef.current = evtSource;

        evtSourceRef.current.onopen = () => {
            console.log('스트림이 연결됐습니다.');
        };

        evtSourceRef.current.onmessage = (event) => {
            emitterSubscribersRef.current.forEach((cb) => cb(event.data));
        };

        evtSourceRef.current.onerror = () => {
            if (evtSourceRef.current?.readyState !== EventSource.CLOSED) { evtSourceRef.current?.close(); evtSourceRef.current = null; }
            console.log('스트림 연결이 닫혔습니다.');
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
        if (tofuCmdRef.current === 'destroy') {
            setResourcesToDelete(null);
        }
        setLogVisible(false);
    };

    // console.log("EmitterContext 렌더링됨");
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
