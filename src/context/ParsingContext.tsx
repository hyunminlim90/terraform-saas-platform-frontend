import React from 'react';

import { ParsingProviderProps, ParsingContextType } from '../types/context/ParsingContext'

export const ParsingContext = React.createContext<ParsingContextType>({
    parseKeyValueParams: () => [],
    parseObjectToParams: () => [],
    serializeKeyValueParams: () => [],
    serializeKeyParams: () => [],
    serializeArrayToParams: () => ({})
});

export const ParsingProvider = ({ children }: ParsingProviderProps) => {

    const parseKeyValueParams = (params: any[] = [], mode: string = ''): { customId?: number; key: string; value: string }[] => {
        const arrayParams = Array.isArray(params) ? params : [];
        return arrayParams.flatMap((param, index) => {

            if (mode === 'keyToValues') {
                return String(param).split('{{__&__}}').map((item) => ({
                    key: String(index), value: item
                }))
            } else if (mode === 'count') {
                return [{ key: String(param), value: '' }];
            } else if (mode === 'customId') {
                return String(param).split('{{__,__}}').map((entry) => {
                    if (entry.includes('{{__:__}}')) {
                        const [key = '', value = ''] = entry.split('{{__:__}}');
                        return { customId: index, key, value };
                    } else {
                        return { customId: index, key: '', value: entry };
                    }
                });
            } else if (mode === 'customIdArrayObjects') {
                const entries = Object.entries(param || {});
                return entries.length > 0 ? 
                    entries.map(([key, value]) => ({
                        customId: index,
                        key,
                        value: String(value ?? '')
                    }))
                    :
                    [{ customId: index, key: '', value: '' }];
            } else if (mode === 'customIdArrayList') {
                const entries = param ?? [];
                return entries.length > 0 ? 
                    entries.map((key: any) => ({
                        customId: index,
                        key,
                        value: ''
                    }))
                    :
                    [{ customId: index, key: '', value: '' }];
            } else {
                const [key = '', value = ''] = String(param).split('{{__:__}}');
                return { key, value };
            }

        });
    };

    const parseObjectToParams = (params: { [key: string]: string } = {}): { key: string; value: string }[] => {
        return Object.entries(params).map(([key, value]) => ({ key, value }));
    };

    const serializeKeyValueParams = (params: { customId?: number; key: string; value: string }[] = [], mode: string = ''): any[] => {
        if (mode === 'keyToValues') {
            const grouped: Record<number, string[]> = {};

            for (const { key, value } of params) {
                const index = Number(key);
                if (!grouped[index]) { grouped[index] = []; }
                grouped[index].push(value);
            }

            const result: string[] = [];
            const maxIndex = Math.max(...Object.keys(grouped ?? {}).map(Number), 0);

            for (let i = 0; i <= maxIndex; i++) {
                result.push(grouped[i]?.join('{{__&__}}') || '');
            }

            return result;
        } else if (mode === 'customId') {
            const grouped: Record<number, { customId?: number; key: string; value: string }[]> = {};

            for (const param of params) {
                if (param.customId === undefined) { continue };
                const id = param.customId;
                if (!grouped[id]) { grouped[id] = [] };
                grouped[id].push(param);
            }

            const maxIndex = Math.max(...Object.keys(grouped ?? {}).map(Number), 0);
            const result: string[] = [];

            for (let i = 0; i <= maxIndex; i++) {
                if (!grouped[i]) {
                    result.push('');
                    continue;
                }

                const str = grouped[i].map(({ key, value }) => (key ? `${key}{{__:__}}${value}` : `${value}`)).join('{{__,__}}');
                result.push(str);
            }

            return result;
        } else if (mode === 'customIdArrayObjects') {
            const grouped: Record<number, { customId?: number; key: string; value: string }[]> = {};

            for (const param of params) {
                if (param.customId === undefined) { continue };
                const id = param.customId;
                if (!grouped[id]) { grouped[id] = [] };
                grouped[id].push(param);
            }

            const maxIndex = Math.max(...Object.keys(grouped ?? {}).map(Number), 0);
            const result: object[] = [];

            for (let i = 0; i <= maxIndex; i++) {
                if (!grouped[i]) {
                    result.push({});
                    continue;
                }

                const obj: { [key: string]: string } = {};
                grouped[i].forEach(({ key, value }) => {
                    if (key) obj[key] = value;
                });
                result.push(obj);
            }

            return result;
        } else if (mode === 'customIdArrayList') {
            const grouped: Record<number, { customId?: number; key: string; value: string }[]> = {};

            for (const param of params) {
                if (param.customId === undefined) { continue };
                const id = param.customId;
                if (!grouped[id]) { grouped[id] = [] };
                grouped[id].push(param);
            }

            const maxIndex = Math.max(...Object.keys(grouped ?? {}).map(Number), 0);
            const result: any[] = [];

            for (let i = 0; i <= maxIndex; i++) {
                if (!grouped[i]) {
                    result.push([]);
                    continue;
                }

                const list: any[] = [];
                grouped[i].forEach(({ key, value }) => {
                    if (key) list.push(key); // 빈 문자열을 유지하려면, if 조건을 제거할 것.
                });
                result.push(list);
            }

            return result;
        } else {
            return params.map(({ key, value }) => `${key}{{__:__}}${value}`);
        }
    };

    const serializeKeyParams = (params: { key: string; value: string }[] = []): string[] => {
        return params.map(({ key }) => `${key}`);
    };

    const serializeArrayToParams = (params: { key: string; value: string }[] = []): { [key: string]: string } => {
        const result: { [key: string]: string } = {};
        params.forEach(({ key, value }) => {
            if (key) { result[key] = value; }
        });

        return result;
    };

    // console.log("ParsingContext 렌더링됨");
    return (
        <ParsingContext.Provider value={{
            parseKeyValueParams,
            parseObjectToParams,
            serializeKeyValueParams,
            serializeKeyParams,
            serializeArrayToParams
        }}> 
            {children} 
        </ParsingContext.Provider>
    );
};

export default ParsingContext;
