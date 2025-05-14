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
                toast.error('인증 시간이 만료되었습니다. 다시 시도해주세요.', toastOptions.message);
            }
        }
    
        return () => clearInterval(interval);
    }, [emailCodeTimerActive, timer]);    

    const handleSubmit = async (e: React.FormEvent) => {

        setIsLoading(true);

        e.preventDefault();
    
        if (!authEmail || !authPassword || !confirmPassword) {
            toast.error('모든 항목을 입력해주세요.', toastOptions.message);
            return;
        }

        if (!isValidEmail(authEmail)) {
            toast.error('올바른 이메일 형식을 입력해주세요.', toastOptions.message);
            return;
        }
    
        if (!isValidPassword(authPassword)) {
            toast.error('비밀번호는 최소 8자 이상이며, 영문자와 특수문자를 포함해야 합니다.', toastOptions.message);
            return;
        }
    
        if (authPassword !== confirmPassword) {
            toast.error('비밀번호가 일치하지 않습니다.', toastOptions.message);
            return;
        }

        await signupFetchApi(
            'java-sso.opentofu.click:1443',
            '/api/v1/auth/sign-up',
            authEmail,
            authPassword
        );

        setIsLoading(false);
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
            toast.error('인증 메일 전송에 실패했습니다. 다시 시도해주세요.', toastOptions.message);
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
                <h1>📝 회원가입</h1>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="이메일 주소"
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
                                인증 메일 보내기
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
                                            ? `남은 시간: ${Math.floor(timer / 60)}:${(timer % 60).toString().padStart(2, '0')}`
                                            : '인증 코드 입력'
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
                                                    toast.success('이메일 인증이 완료되었습니다!', toastOptions.message);
                                                    setIsVerified(true);
                                                    setEmailCodeTimerActive(false);
                                                } else {
                                                    toast.error('인증 코드가 올바르지 않습니다.', toastOptions.message);
                                                }
                                            }}
                                            className="verify-button"
                                        >
                                            인증하기
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={handleResetEmail}
                                            className="verify-button"
                                            style={{ backgroundColor: '#999' }}
                                        >
                                            이메일 다시 입력하기
                                        </button>
                                    )
                                }
                            </>
                        )
                    }
                    <input
                        type="password"
                        placeholder="비밀번호 (숫자, 특수문자 포함)"
                        value={authPassword}
                        onChange={(e) => handlePasswordChange(authSetPassword, e.target.value, 'password')}
                        className={isPasswordValid ? 'valid-password' : ''}
                        required
                    />
                    <input
                        type="password"
                        placeholder="비밀번호 확인"
                        value={confirmPassword}
                        onChange={(e) => handlePasswordChange(setConfirmPassword, e.target.value, 'confirmPassword')}
                        className={isPasswordMatch ? 'valid-password' : ''}
                        required
                    />
                    <button type="submit">가입하기</button>
                </form>
                <a href="/" className="signup-page-link">홈으로 돌아가기</a>
            </div>
        </div>
    );
};

export default SignUpPage;
