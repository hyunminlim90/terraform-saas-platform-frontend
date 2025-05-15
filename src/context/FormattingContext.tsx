import React from 'react';
import { camelCase, snakeCase, isPlainObject, mapKeys } from 'lodash';

import { FormattingProviderProps, FormattingContextType } from '../types/FormattingContext';

export const FormattingContext = React.createContext<FormattingContextType>({
    convertTopLevelKeysToCamelCase: (obj: any) => obj,
    convertTopLevelKeysToSnakeCase: (obj: any) => obj
});

export const FormattingProvider = ({ children }: FormattingProviderProps) => {

    const convertTopLevelKeysToCamelCase = (obj: any): any => {
        if (isPlainObject(obj)) {
            return mapKeys(obj, (_value, key) => camelCase(key));
        }
        return obj;
    };

    const convertTopLevelKeysToSnakeCase = (obj: any): any => {
        if (isPlainObject(obj)) {
            return mapKeys(obj, (_value, key) => snakeCase(key));
        }
        return obj;
    };

    // console.log("FormattingContext 렌더링됨");
    return (
        <FormattingContext.Provider value={{
            convertTopLevelKeysToCamelCase,
            convertTopLevelKeysToSnakeCase
        }}> 
            {children} 
        </FormattingContext.Provider>
    );
};

export default FormattingContext;
