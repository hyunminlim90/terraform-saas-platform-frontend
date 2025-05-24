import { UseFormSetValue, UseFormSetError, UseFormClearErrors, UseFormSetFocus } from 'react-hook-form';

export interface FormFieldHandleProviderProps {
    children: React.ReactNode;
}

export interface FormFieldHandleContextType {
    handleFieldCommit: (fieldObjects: any[], setValue: UseFormSetValue<any>) => void;
    handleFieldErrors: (fieldErrors: any[], fieldsToClear: string[], setError: UseFormSetError<any>, clearErrors: UseFormClearErrors<any>) => void;
    validateFormErrors: (mode: string, object: any[], setError: UseFormSetError<any>, clearErrors: UseFormClearErrors<any>, setFocus: UseFormSetFocus<any>) => boolean;
}
