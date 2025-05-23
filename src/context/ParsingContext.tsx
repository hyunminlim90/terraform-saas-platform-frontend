import React from 'react';

import { ParsingProviderProps, ParsingContextType } from '../types/context/ParsingContext'

export const ParsingContext = React.createContext<ParsingContextType>({
    parseKeyValueParams: () => [],
    serializeKeyValueParams: () => [],
    serializeKeyParams: () => []
});

export const ParsingProvider = ({ children }: ParsingProviderProps) => {

    const parseKeyValueParams = (params: string[] = []): { key: string; value: string }[] => {
        return params.map((param) => {
            const [key = '', value = ''] = param.split('{{__:__}}');
            return { key, value };
        });
    };

    const serializeKeyValueParams = (params: { key: string; value: string }[] = []): string[] => {
        return params.map(({ key, value }) => `${key}{{__:__}}${value}`);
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
