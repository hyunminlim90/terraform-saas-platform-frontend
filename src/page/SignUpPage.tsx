import React, { useState } from 'react';
import { toast } from 'react-toastify';

import { ApiContext } from '../context/ApiContext';

import '../css/signup-page.css';

const SignUpPage: React.FC = () => {

    const {
        validationCodeFetchApi
    } = React.useContext(ApiContext);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [isEmailValid, setIsEmailValid] = useState(false);
    const [isPasswordValid, setIsPasswordValid] = useState(false);

    const [showVerificationInput, setShowVerificationInput] = useState(false);
    const [verificationCode, setVerificationCode] = useState('');

    const [isEmailLocked, setIsEmailLocked] = useState(false);
    const [isVerified, setIsVerified] = useState(false);
    const [isPasswordMatch, setIsPasswordMatch] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
    
        if (!email || !password || !confirmPassword) {
            toast.error('모든 항목을 입력해주세요.');
            return;
        }
    
        if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) {
            toast.error('올바른 이메일 형식을 입력해주세요.');
            return;
        }
    
        if (!isValidPassword(password)) {
            toast.error('비밀번호는 최소 8자 이상이며, 영문자와 특수문자를 포함해야 합니다.');
            return;
        }
    
        if (password !== confirmPassword) {
            toast.error('비밀번호가 일치하지 않습니다.');
            return;
        }
    
        toast.success('회원가입 요청이 완료되었습니다!');
        console.log('회원가입 요청:', { email, password });
    };

    const isValidPassword = (password: string) => {
        const regex = /^(?=.*[A-Za-z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
        return regex.test(password);
    };

    const xssSafeInput = (input: string): string => {
        return input.replace(/<[^>]*>?|</gm, '');
    };

    const handleEmailChange = (value: string) => {
        const original = value;
        const safe = xssSafeInput(value);
    
        let filtered = safe;
    
        if (/[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(filtered)) {
            toast.error('이메일에는 한글을 입력할 수 없습니다.');
        }
    
        if (/\s/.test(filtered)) {
            toast.error('이메일에는 공백을 입력할 수 없습니다.');
        }
    
        filtered = filtered.replace(/[ㄱ-ㅎㅏ-ㅣ가-힣]/g, '').replace(/\s/g, '');
    
        const invalidChars = /[^a-zA-Z0-9@._%+-]/g;
        if (invalidChars.test(filtered)) {
            toast.error('이메일에는 영문, 숫자, 특수문자(@._%+-)만 입력 가능합니다.');
        }
    
        filtered = filtered.replace(invalidChars, '');
    
        setEmail(filtered);
    
        const isValid = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(filtered);
        setIsEmailValid(isValid);
    };
    

    const handleInputChange = (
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
                toast.error('비밀번호는 최대 16자까지 입력할 수 있습니다.');
                return;
            }
    
            if (type === 'password') {
                setIsPasswordValid(isValidPassword(filtered));
                setIsPasswordMatch(confirmPassword === filtered);
            }
    
            if (original !== filtered) {
                toast.error('비밀번호에는 영문자, 숫자, 특수문자만 사용할 수 있습니다.');
            }

            if (type === 'confirmPassword') {
                const isMatch = filtered === password;
            
                if (isMatch && !isPasswordMatch) {
                    toast.success('비밀번호가 일치합니다.');
                } else if (!isMatch && isPasswordMatch) {
                    toast.error('비밀번호가 일치하지 않습니다.');
                }
            
                setIsPasswordMatch(isMatch);
            }
        }
    
        setter(filtered);
    };

    const handleSendVerification = () => {
        setShowVerificationInput(true);
        setIsEmailLocked(true);
        console.log('[debug] validationCodeFetchApi 호출됨!');
        validationCodeFetchApi(
            'java-sso.opentofu.click:1443',
            '/api/v1/auth/email/send-validation-code',
            email
        );
    };
    
    const handleResetEmail = () => {
        setEmail('');
        setIsEmailValid(false);
        setVerificationCode('');
        setIsVerified(false);
        setShowVerificationInput(false);
        setIsEmailLocked(false);
    };
    
    const handleVerificationCodeChange = (value: string) => {
        const numericOnly = value.replace(/[^0-9]/g, '');
    
        if (value !== numericOnly) {
            toast.error('인증 코드는 숫자만 입력할 수 있습니다.');
            return;
        }
    
        if (numericOnly.length > 6) {
            toast.error('인증 코드는 최대 6자리까지 입력할 수 있습니다.');
            return;
        }
    
        setVerificationCode(numericOnly);
    
        if (numericOnly === '123456') {
            toast.success('이메일 인증이 완료되었습니다!');
            setIsVerified(true);
        }
    };
    
    return (
        <div className="signup-page-group">
            <div className="signup-page-content">
                <h1>📝 회원가입</h1>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="이메일 주소"
                        value={email}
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
                            <input
                                type="text"
                                placeholder="인증 코드 입력"
                                value={verificationCode}
                                onChange={(e) => handleVerificationCodeChange(e.target.value)}
                                required
                            />
                        )
                    }
                    {
                        showVerificationInput && (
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
                    <input
                        type="password"
                        placeholder="비밀번호 (숫자, 특수문자 포함)"
                        value={password}
                        onChange={(e) => handleInputChange(setPassword, e.target.value, 'password')}
                        className={isPasswordValid ? 'valid-password' : ''}
                        required
                    />
                    <input
                        type="password"
                        placeholder="비밀번호 확인"
                        value={confirmPassword}
                        onChange={(e) => handleInputChange(setConfirmPassword, e.target.value, 'confirmPassword')}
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
