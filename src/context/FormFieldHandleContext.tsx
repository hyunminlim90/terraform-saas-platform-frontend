import React from 'react';
import { toast } from 'react-toastify';
import { UseFormSetValue, UseFormSetError, UseFormClearErrors, UseFormSetFocus } from 'react-hook-form';

import { FormFieldHandleProviderProps, FormFieldHandleContextType } from '../types/context/FormFieldHandleContext'

import { ToastContext } from '../context/ToastContext';

export const FormFieldHandleContext = React.createContext<FormFieldHandleContextType>({
    handleFieldCommit: (fieldObjects: any[], setValue: UseFormSetValue<any>) => {},
    handleFieldErrors: (fieldErrors: any[], fieldsToClear: string[], setError: UseFormSetError<any>, clearErrors: UseFormClearErrors<any>) => {},
    validateFormErrors: (mode: string, object: any[], setError: UseFormSetError<any>, clearErrors: UseFormClearErrors<any>, setFocus: UseFormSetFocus<any>) => false
});

export const FormFieldHandleProvider = ({ children }: FormFieldHandleProviderProps) => {

    const { 
        toastOptions
    } = React.useContext(ToastContext);

    const isEmptyField = (field: any) => {
        if (Array.isArray(field)) {
            return field.length === 0 || field.every(v => v === '');
        }
        return !field;
    };

    const handleFieldCommit = (fieldObjects: any[], setValue: UseFormSetValue<any>) => {
        const calledSetters = new Set();

        fieldObjects.forEach(({ index, name, value, setter, ref, targetField }) => {
            setValue(name, value);

            if (ref) {
                if (typeof index === 'number') {

                    if (targetField === 'value') {
                        ref.current[index].value = value;
                    } else {
                        ref.current[index].key = value;
                    }
                    
                } else {
                    ref.current = value;
                }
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

    const validateFormErrors = (mode: string, object: any[], setError: UseFormSetError<any>, clearErrors: UseFormClearErrors<any>, setFocus: UseFormSetFocus<any>) => {
        let isValid = true;
        let toastShown = false;

        for (const item of object) {
            const { field, name, type, message, accoSetter } = item;

            const triggerFieldError = () => {
                accoSetter(true);
                handleFieldErrors(
                    [{ name, type, message }],
                    [],
                    setError, clearErrors
                );
                if (!toastShown) { toast.error('Please verify the input values again.', toastOptions.message); toastShown = true; }
            };

            if (mode === 'required' && isEmptyField(field)) { triggerFieldError(); return false; }
            if (mode === 'conditional') { triggerFieldError(); isValid = false;  }
        }

        return isValid;
    };

    // console.log("FormFieldHandleContext 렌더링됨");
    return (
        <FormFieldHandleContext.Provider value={{
            handleFieldCommit,
            handleFieldErrors,
            validateFormErrors
        }}> 
            {children} 
        </FormFieldHandleContext.Provider>
    );
};

export default FormFieldHandleContext;
