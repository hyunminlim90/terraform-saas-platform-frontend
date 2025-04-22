export interface FormValidationProviderProps {
    children: React.ReactNode;
}

export type FormValidationContextType = {
    xssSafeInput: (input: string) => string;
    isValidEmail: (email: string) => boolean;
    isValidLoginId: (email: string) => boolean;
    isValidPassword: (password: string) => boolean;
    isPasswordValid: boolean;
    isPasswordMatch: boolean;
    confirmPassword: string;
    setConfirmPassword: React.Dispatch<React.SetStateAction<string>>;
    isEmailValid: boolean;
    setIsEmailValid: React.Dispatch<React.SetStateAction<boolean>>;

    verificationCode: string;
    setVerificationCode: React.Dispatch<React.SetStateAction<string>>;

    handleEmailChange: (value: string) => void;
    handlePasswordChange: (
        setter: React.Dispatch<React.SetStateAction<string>>,
        value: string,
        type: 'password' | 'confirmPassword'
    ) => void;
    handleVerificationCodeChange: (value: string) => void;
};
