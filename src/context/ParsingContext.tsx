import React from 'react';

import { ParsingProviderProps, ParsingContextType } from '../types/context/ParsingContext'

export const ParsingContext = React.createContext<ParsingContextType>({
    parseKeyValueParams: () => [],
    serializeKeyValueParams: () => [],
    serializeKeyParams: () => []
});

export const ParsingProvider = ({ children }: ParsingProviderProps) => {

    const parseKeyValueParams = (params: string[] = [], mode: string = ''): { key: string; value: string }[] => {
        return params.flatMap((param, index) => {

            if (mode === 'keyToValues') {
                return param.split('&').map((item) => ({
                    key: String(index), value: item
                }))
            } else if (mode === 'count') {
                return [{ key: param, value: '' }];
            } else {
                const [key = '', value = ''] = param.split('{{__:__}}');
                return { key, value };
            }

        });
    };

    const serializeKeyValueParams = (params: { key: string; value: string }[] = [], mode: string = ''): string[] => {
        if (mode === 'keyToValues') {
            const grouped: Record<number, string[]> = {};

            for (const { key, value } of params) {
                const index = Number(key);
                if (!grouped[index]) { grouped[index] = []; }
                grouped[index].push(value);
            }

            const result: string[] = [];
            const maxIndex = Math.max(...Object.keys(grouped).map(Number), 0);

            for (let i = 0; i <= maxIndex; i++) {
                result.push(grouped[i]?.join('&') || '');
            }

            return result;
        } else {
            return params.map(({ key, value }) => `${key}{{__:__}}${value}`);
        }
    };

    const serializeKeyParams = (params: { key: string; value: string }[] = []): string[] => {
        return params.map(({ key }) => `${key}`);
    };

    // console.log("ParsingContext 렌더링됨");
    return (
        <ParsingContext.Provider value={{
            parseKeyValueParams,
            serializeKeyValueParams,
            serializeKeyParams
        }}> 
            {children} 
        </ParsingContext.Provider>
    );
};

export default ParsingContext;
