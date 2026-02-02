import React from 'react';
import { toast } from 'react-toastify';

import { ToastContext } from '../context/ToastContext';
import { GlobalContext } from '../context/GlobalContext';
import { FormValidationContext } from '../context/FormValidationContext';
import { ApiContext } from '../context/ApiContext';
import { LoadingContext } from '../context/LoadingContext';

import '../css/signup-page.css';

const SignUpPage: React.FC = () => {

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const {
        emailCodeTimerActive,
        setEmailCodeTimerActive,

        authEmail,
        authSetEmail,

        authPassword,
        authSetPassword,
    } = React.useContext(GlobalContext);

    const {
        isValidEmail,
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
    } = React.useContext(FormValidationContext);

    const {
        validationCodeFetchApi,
        signupFetchApi,

        emailVerificationCode,
        setEmailVerificationCode
    } = React.useContext(ApiContext);

    const {
        setIsLoading
    } = React.useContext(LoadingContext);

    const [showVerificationInput, setShowVerificationInput] = React.useState(false);
    const [isEmailLocked, setIsEmailLocked]                 = React.useState(false);
    const [isVerified, setIsVerified]                       = React.useState(false);
    const [timer, setTimer]                                 = React.useState<number>(180);

    React.useEffect(() => {
        let interval: NodeJS.Timeout;
    
        if (emailCodeTimerActive && timer > 0) {
            interval = setInterval(() => {
                setTimer(prev => prev - 1);
            }, 1000);
        } else if (timer === 0) {
            setEmailCodeTimerActive(false);
            setEmailVerificationCode('');
            if (emailCodeTimerActive) {
                toast.error('Your verification has expired. Please try again.', toastOptions.message);
            }
        }
    
        return () => clearInterval(interval);
    }, [emailCodeTimerActive, timer]);    

    const handleSubmit = async (e: React.FormEvent) => {

        e.preventDefault();
    
        if (!authEmail || !authPassword || !confirmPassword) {
            toast.error('Please fill in all required fields.', toastOptions.message);
            return;
        }

        if (!isValidEmail(authEmail)) {
            toast.error('Please enter a valid email address.', toastOptions.message);
            return;
        }
    
        if (!isValidPassword(authPassword)) {
            toast.error('The password must be at least 8 characters long and include letters and special characters.', toastOptions.message);
            return;
        }
    
        if (authPassword !== confirmPassword) {
            toast.error('Passwords do not match.', toastOptions.message);
            return;
        }

        setIsLoading(true);

        await signupFetchApi(
            'java-sso.opentofu.click:1443',
            '/api/v1/auth/sign-up',
            authEmail,
            authPassword
        );
    };

    const handleSendVerification = async () => {

        setIsLoading(true);

        setShowVerificationInput(true);
        setIsEmailLocked(true);
        setTimer(180);
        try {
            await validationCodeFetchApi(
                'java-sso.opentofu.click:1443',
                '/api/v1/auth/email/send-validation-code',
                authEmail
            );
        } catch (error) {
            toast.error('Failed to send the verification email. Please try again.', toastOptions.message);
            setShowVerificationInput(false);
            setIsEmailLocked(false);
            setEmailCodeTimerActive(false);
        }

        setIsLoading(false);
    };
    
    const handleResetEmail = () => {
        authSetEmail('');
        setIsEmailValid(false);
        setVerificationCode('');
        setIsVerified(false);
        setShowVerificationInput(false);
        setIsEmailLocked(false);
    };
    
    // console.log("SignUpPage 렌더링됨");
    return (
        <div className="signup-page-group">
            <div className="signup-page-content">
                <h1>Register</h1>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Email Address"
                        value={authEmail}
                        onChange={(e) => handleEmailChange(e.target.value)}
                        required
                        className={isVerified ? 'valid-email' : ''}
                        disabled={isEmailLocked}
                    />
                    {
                        isEmailValid && !isEmailLocked && (
                            <button
                                type="button"
                                onClick={handleSendVerification}
                                className="verify-button"
                            >
                                Send Verification Email
                            </button>
                        )
                    }
                    {
                        showVerificationInput && !isVerified && (
                            <>
                                <input
                                    type="text"
                                    placeholder={
                                        emailCodeTimerActive
                                            ? `Remaining Time: ${Math.floor(timer / 60)}:${(timer % 60).toString().padStart(2, '0')}`
                                            : 'Enter Verification Code'
                                    }
                                    value={verificationCode}
                                    onChange={(e) => handleVerificationCodeChange(e.target.value)}
                                    disabled={!emailCodeTimerActive || isVerified}
                                />
                                {
                                    verificationCode.length === 6 ? (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (verificationCode === emailVerificationCode) {
                                                    toast.success('Your email has been successfully verified!', toastOptions.message);
                                                    setIsVerified(true);
                                                    setEmailCodeTimerActive(false);
                                                } else {
                                                    toast.error('The verification code is invalid.', toastOptions.message);
                                                }
                                            }}
                                            className="verify-button"
                                        >
                                            Verify
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={handleResetEmail}
                                            className="verify-button"
                                            style={{ backgroundColor: '#999' }}
                                        >
                                            Re-enter Email Address
                                        </button>
                                    )
                                }
                            </>
                        )
                    }
                    <input
                        type="password"
                        placeholder="Password"
                        value={authPassword}
                        onChange={(e) => handlePasswordChange(authSetPassword, e.target.value, 'password')}
                        className={isPasswordValid ? 'valid-password' : ''}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => handlePasswordChange(setConfirmPassword, e.target.value, 'confirmPassword')}
                        className={isPasswordMatch ? 'valid-password' : ''}
                        required
                    />
                    <button type="submit">Sign Up</button>
                </form>
                <a href="/" className="signup-page-link">Return to Home</a>
            </div>
        </div>
    );
};

export default SignUpPage;
