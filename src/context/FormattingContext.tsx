import React from 'react';
import { camelCase, snakeCase, isPlainObject, mapKeys } from 'lodash';

import { FormattingProviderProps, FormattingContextType } from '../types/context/FormattingContext';

export const FormattingContext = React.createContext<FormattingContextType>({
    // convertTopLevelKeysToCamelCase: (obj: any) => obj,
    // convertTopLevelKeysToSnakeCase: (obj: any) => obj,
    normalizeFormData: (formData) => formData
});

export const FormattingProvider = ({ children }: FormattingProviderProps) => {

    // const convertTopLevelKeysToCamelCase = (obj: any): any => {
    //     if (isPlainObject(obj)) {
    //         return mapKeys(obj, (_value, key) => camelCase(key));
    //     }
    //     return obj;
    // };

    // const convertTopLevelKeysToSnakeCase = (obj: any): any => {
    //     if (isPlainObject(obj)) {
    //         return mapKeys(obj, (_value, key) => snakeCase(key));
    //     }
    //     return obj;
    // };

    const normalizeFormData = (formData: any) => {
        const result = { ...formData };

        for (const key in result) {

            if (key === 'tags' && Object.keys(result[key] ?? {}).length === 0) {
                result[key] = {'': ''};
            }
            
            if (Array.isArray(result[key]) && result[key].length === 0) {
                result[key] = [''];
            }
        }

        return result;
    };

    // console.log("FormattingContext 렌더링됨");
    return (
        <FormattingContext.Provider value={{
            // convertTopLevelKeysToCamelCase,
            // convertTopLevelKeysToSnakeCase,
            normalizeFormData
        }}> 
            {children} 
        </FormattingContext.Provider>
    );
};

export default FormattingContext;
