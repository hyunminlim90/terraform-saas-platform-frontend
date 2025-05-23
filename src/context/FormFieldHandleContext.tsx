import React from 'react';
import { UseFormSetValue, UseFormSetError, UseFormClearErrors } from 'react-hook-form';

import { FormFieldHandleProviderProps, FormFieldHandleContextType } from '../types/context/FormFieldHandleContext'

export const FormFieldHandleContext = React.createContext<FormFieldHandleContextType>({
    handleFieldCommit: (fieldObjects: any[], setValue: UseFormSetValue<any>) => {},
    handleFieldErrors: (fieldErrors: any[], fieldsToClear: string[], setError: UseFormSetError<any>, clearErrors: UseFormClearErrors<any>) => {}
});

export const FormFieldHandleProvider = ({ children }: FormFieldHandleProviderProps) => {

    const handleFieldCommit = (fieldObjects: any[], setValue: UseFormSetValue<any>) => {
        const calledSetters = new Set();

        fieldObjects.forEach(({ index, name, value, setter, ref }) => {
            setValue(name, value);

            if (typeof index === 'number') {
                ref.current[index].key = value;
            } else {
                ref.current = value;
            }

            if (setter && !calledSetters.has(setter)) {
                const currentValue = typeof index === 'number' ? [...ref.current] : ref.current;
                setter(currentValue);
                calledSetters.add(setter);
            }
        });
    };

    const handleFieldErrors = ( 
        fieldErrors: any[],
        fieldsToClear: string[],
        setError: UseFormSetError<any>,
        clearErrors: UseFormClearErrors<any>
    ) => {
        fieldErrors.forEach(({ name, type, message }) => { setError(name, { type, message }); });
        clearErrors(fieldsToClear);
    };

    // console.log("FormFieldHandleContext 렌더링됨");
    return (
        <FormFieldHandleContext.Provider value={{
            handleFieldCommit,
            handleFieldErrors
        }}> 
            {children} 
        </FormFieldHandleContext.Provider>
    );
};

export default FormFieldHandleContext;
