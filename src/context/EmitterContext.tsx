import React from 'react';

import { EmitterProviderProps, EmitterContextType } from '../types/EmitterContext'

export const EmitterContext = React.createContext<EmitterContextType>({
    emitterUniqueIdRef: { current: null },

    emitterLogs: [],
    setEmitterLogs: () => {},

    connectStream: (fetchDomain: string, uniqueId: string) => {},
    stopStream: () => {},
});

export const EmitterProvider = ({ children }: EmitterProviderProps) => {

    const [emitterLogs, setEmitterLogs] = React.useState<string[]>([]);

    const retryCountRef      = React.useRef<number>(0);
    const evtSourceRef       = React.useRef<EventSource | null>(null);
    const emitterUniqueIdRef = React.useRef<string | null>(null);

    const MAX_RETRIES: number = 3

    const connectStream = (fetchDomain: string, uniqueId: string) => {

        console.log('connectStream 호출 성공');

        const evtSource = new EventSource(`https://${fetchDomain}/api/v1/request/aws-resources/stream-emitter?uniqueId=${uniqueId}`);

        evtSourceRef.current = evtSource;

        console.log(evtSourceRef.current);

        evtSourceRef.current.onopen = () => {
            console.log("스트림 연결에 성공했습니다.");
            retryCountRef.current = 0;
        };

        evtSourceRef.current.onmessage = (event) => {
            console.log(event.data);
            setEmitterLogs((prevLogs) => [...prevLogs, event.data])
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
                    console.log('스트림 연결에 실패했습니다.');
                    evtSourceRef.current?.close();
                }
            } else if (evtSourceRef.current?.readyState === EventSource.CLOSED) {
                console.log('스트림 연결이 닫혔습니다.');
            }
        };
    };

    /**
     * 
     * [must] 로그 중지 버튼
     * 
     * 클라이언트에서 stopStream() 호출 시, 서버 프로세스도 함께 종료되게 하려면:
     * 서버에서 클라이언트 연결 종료를 감지
     * 프로세스 수동 종료 로직을 구현해야 합니다.
     */
    const stopStream = () => {
        if (evtSourceRef.current) {
            evtSourceRef.current.close();
            evtSourceRef.current = null;
            console.log("스트림 수동 종료됐습니다.");
        }
    };

    return (
        <EmitterContext.Provider value={{
            emitterUniqueIdRef,

            emitterLogs,
            setEmitterLogs,

            connectStream,
            stopStream
        }}> 
            {children} 
        </EmitterContext.Provider>
    );
};

export default EmitterContext;
