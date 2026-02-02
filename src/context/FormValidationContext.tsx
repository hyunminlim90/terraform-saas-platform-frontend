import React from 'react';
import { toast } from 'react-toastify';

import { FormValidationProviderProps, FormValidationContextType } from '../types/context/FormValidationContext';

import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';

export const FormValidationContext = React.createContext<FormValidationContextType>({
    xssSafeInput: (input: string) => '',
    isValidEmail: () => false,
    isValidLoginId: () => false,
    isValidPassword: () => false,
    isPasswordValid: false,
    isPasswordMatch: false,
    confirmPassword: '',
    setConfirmPassword: () => '',
    isEmailValid: false,
    setIsEmailValid: () => false,

    verificationCode: '',
    setVerificationCode: () => '',

    handleEmailChange: () => {},
    handlePasswordChange: () => {},
    handleVerificationCodeChange: () => {}
});

export const FormValidationProvider = ({ children }: FormValidationProviderProps) => {

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const {
        authSetEmail,

        authPassword
    } = React.useContext(GlobalContext);
    
    const [isEmailValid, setIsEmailValid]         = React.useState(false);
    const [isPasswordValid, setIsPasswordValid]   = React.useState(false);
    const [isPasswordMatch, setIsPasswordMatch]   = React.useState(false);
    const [confirmPassword, setConfirmPassword]   = React.useState<string>('');
    const [verificationCode, setVerificationCode] = React.useState('');

    const xssSafeInput = (input: string): string => {
        return input.replace(/<[^>]*>?|</gm, '');
    };

    const isValidEmail = (email: string) => {
        const regex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
        return regex.test(email);
    };

    const isValidLoginId = (id: string) => {
        const regex = /^[a-zA-Z0-9._-]{3,}$/;
        const forbiddenRegex = /[@\sㄱ-ㅎㅏ-ㅣ가-힣]/;
        return regex.test(id) && !forbiddenRegex.test(id);
    };    

    const isValidPassword = (password: string) => {
        const regex = /^(?=.*[A-Za-z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
        return regex.test(password);
    };

    const handleEmailChange = (value: string) => {
        const original = value;
        const safe = xssSafeInput(value);
    
        let filtered = safe;
    
        if (/[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(filtered)) {
            toast.error('Korean characters are not allowed in email addresses.', toastOptions.message);
        }
    
        if (/\s/.test(filtered)) {
            toast.error('Email addresses cannot contain spaces.', toastOptions.message);
        }
    
        filtered = filtered.replace(/[ㄱ-ㅎㅏ-ㅣ가-힣]/g, '').replace(/\s/g, '');
    
        const invalidChars = /[^a-zA-Z0-9@._%+-]/g;
        if (invalidChars.test(filtered)) {
            toast.error('Only letters, numbers, and special characters (@._%+-) are allowed in email addresses.', toastOptions.message);
        }
    
        filtered = filtered.replace(invalidChars, '');
    
        authSetEmail(filtered);
    
        const isValid = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(filtered);
        setIsEmailValid(isValid);
    };

    const handlePasswordChange = (
        setter: React.Dispatch<React.SetStateAction<string>>,
        value: string,
        type: 'password' | 'confirmPassword',
    ) => {
        const original = value;
        const safe = xssSafeInput(value);
        let filtered = safe;
    
        if (type === 'password' || type === 'confirmPassword') {
            filtered = filtered.replace(/[^a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g, '');
    
            if (filtered.length > 16) {
                toast.error('The password can be up to 16 characters long.', toastOptions.message);
                return;
            }
    
            if (type === 'password') {
                setIsPasswordValid(isValidPassword(filtered));
            
                if (!filtered || !confirmPassword) {
                    setIsPasswordMatch(false);
                } else {
                    setIsPasswordMatch(confirmPassword === filtered);
                }
            }
    
            if (original !== filtered) {
                toast.error('Only letters, numbers, and special characters are allowed in passwords.', toastOptions.message);
            }

            if (type === 'confirmPassword') {
                if (filtered && authPassword) {
                    const isMatch = filtered === authPassword;
                    if (isMatch && !isPasswordMatch) {
                        toast.success('Passwords match.', toastOptions.message);
                    } else if (!isMatch && isPasswordMatch) {
                        toast.error('Passwords do not match.', toastOptions.message);
                    }
                    setIsPasswordMatch(isMatch);
                } else {
                    setIsPasswordMatch(false);
                }
            }
        }
    
        setter(filtered);
    };

    const handleVerificationCodeChange = (value: string) => {
        const numericOnly = value.replace(/[^0-9]/g, '');
    
        if (value !== numericOnly) {
            toast.error('Only numbers are allowed for the verification code.', toastOptions.message);
            return;
        }
    
        if (numericOnly.length > 6) {
            toast.error('The verification code can be up to 6 digits long.', toastOptions.message);
            return;
        }
    
        setVerificationCode(numericOnly);
    };

    // console.log("FormValidationContext 렌더링됨");
    return (
        <FormValidationContext.Provider value={{
            xssSafeInput,
            isValidEmail,
            isValidLoginId,
            isValidPassword,
            isPasswordValid,
            isPasswordMatch,
            confirmPassword,
            setConfirmPassword,
            isEmailValid,
            setIsEmailValid,

            verificationCode,
            setVerificationCode,

            handleEmailChange,
            handlePasswordChange,
            handleVerificationCodeChange
        }}>
            {children}
        </FormValidationContext.Provider>
    );
};

export default FormValidationContext;
