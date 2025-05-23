import { UseFormSetValue, UseFormSetError, UseFormClearErrors } from 'react-hook-form';

export interface FormFieldHandleProviderProps {
    children: React.ReactNode;
}

export interface FormFieldHandleContextType {
    handleFieldCommit: (fieldObjects: any[], setValue: UseFormSetValue<any>) => void;
    handleFieldErrors: (fieldErrors: any[], fieldsToClear: string[], setError: UseFormSetError<any>, clearErrors: UseFormClearErrors<any>) => void;
}
