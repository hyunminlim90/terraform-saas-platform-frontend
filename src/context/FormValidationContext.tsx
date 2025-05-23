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
            toast.error('이메일에는 한글을 입력할 수 없습니다.', toastOptions.message);
        }
    
        if (/\s/.test(filtered)) {
            toast.error('이메일에는 공백을 입력할 수 없습니다.', toastOptions.message);
        }
    
        filtered = filtered.replace(/[ㄱ-ㅎㅏ-ㅣ가-힣]/g, '').replace(/\s/g, '');
    
        const invalidChars = /[^a-zA-Z0-9@._%+-]/g;
        if (invalidChars.test(filtered)) {
            toast.error('이메일에는 영문, 숫자, 특수문자(@._%+-)만 입력 가능합니다.', toastOptions.message);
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
                toast.error('비밀번호는 최대 16자까지 입력할 수 있습니다.', toastOptions.message);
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
                toast.error('비밀번호에는 영문자, 숫자, 특수문자만 사용할 수 있습니다.', toastOptions.message);
            }

            if (type === 'confirmPassword') {
                if (filtered && authPassword) {
                    const isMatch = filtered === authPassword;
                    if (isMatch && !isPasswordMatch) {
                        toast.success('비밀번호가 일치합니다.', toastOptions.message);
                    } else if (!isMatch && isPasswordMatch) {
                        toast.error('비밀번호가 일치하지 않습니다.', toastOptions.message);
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
            toast.error('인증 코드는 숫자만 입력할 수 있습니다.', toastOptions.message);
            return;
        }
    
        if (numericOnly.length > 6) {
            toast.error('인증 코드는 최대 6자리까지 입력할 수 있습니다.', toastOptions.message);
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
