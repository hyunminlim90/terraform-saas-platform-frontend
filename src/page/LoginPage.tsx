import React from 'react';
import { toast } from 'react-toastify';

import { ToastContext } from '../context/ToastContext';
import { GlobalContext } from '../context/GlobalContext';
import { FormValidationContext } from '../context/FormValidationContext';
import { ApiContext } from '../context/ApiContext';
import { LoadingContext } from '../context/LoadingContext';

import '../css/login-page.css';

const LoginPage: React.FC = () => {

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const {
        loginFetchApi
    } = React.useContext(ApiContext);

    const {
        setIsLoading
    } = React.useContext(LoadingContext);

    const {
        xssSafeInput,
        isValidLoginId,
        isValidPassword,

        handlePasswordChange
    } = React.useContext(FormValidationContext);

    const {
        authEmail,
        authSetEmail,

        authPassword,
        authSetPassword,

        setSelectedAccount,
        setSelectedRegion,
        setTab,

        setResource,

        setResourcesToDelete
    } = React.useContext(GlobalContext);

    const handleLoginIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const original = e.target.value;
        const safe = xssSafeInput(original);
    
        let filtered = safe;
    
        if (/[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(filtered)) {
            toast.error('이메일에는 한글을 입력할 수 없습니다.', toastOptions.message);
        }
            
        if (/\s/.test(filtered)) {
            toast.error('이메일에는 공백을 입력할 수 없습니다.', toastOptions.message);
        }
    
        filtered = filtered.replace(/[ㄱ-ㅎㅏ-ㅣ가-힣]/g, '').replace(/\s/g, '');
    
        if (/@/.test(filtered)) {
            toast.error('아이디에는 @를 입력할 수 없습니다.', toastOptions.message);
            filtered = filtered.replace(/@/g, '');
        }
    
        const invalidChars = /[^a-zA-Z0-9._-]/g;
        if (invalidChars.test(filtered)) {
            toast.error('아이디에는 영문, 숫자, 특수문자(._-)만 입력 가능합니다.', toastOptions.message);
        }
    
        filtered = filtered.replace(invalidChars, '');

        authSetEmail(filtered);
    };

    const handleSubmit = async (e: React.FormEvent) => {

        setIsLoading(true);

        e.preventDefault();
        
        if (!authEmail || !authPassword) {
            toast.error('아이디와 비밀번호를 모두 입력해주세요.', toastOptions.message);
            return;
        }
    
        if (!isValidLoginId(authEmail)) {
            toast.error('아이디 형식이 올바르지 않습니다.', toastOptions.message);
            return;
        }
    
        if (!isValidPassword(authPassword)) {
            toast.error('비밀번호는 최소 8자 이상이며, 영문자와 특수문자를 포함해야 합니다.', toastOptions.message);
            return;
        }
    
        setResource(null);
        setResourcesToDelete(null);
        setSelectedAccount('');
        setSelectedRegion('');
        setTab('');
        
        await loginFetchApi(
            'java-sso.opentofu.click:1443',
            '/api/v1/auth/login',
            authEmail,
            authPassword
        );

        setIsLoading(false);
    };

    // console.log("LoginPage 렌더링됨");
    return (
        <div className="login-page-group">
            <div className="login-page-content">
                <h1>🔐 로그인</h1>
                <form onSubmit={handleSubmit}>
                    <input
                        id='login-page-content-email-id'
                        type="text"
                        className={isValidLoginId(authEmail) ? 'valid-id' : ''}
                        placeholder="이메일 앞부분만 적어주세요 :)"
                        value={authEmail}
                        onChange={handleLoginIdChange}
                        required
                    />
                    <input
                        id='login-page-content-password-id'
                        type="password"
                        className={isValidPassword(authPassword) ? 'valid-password' : ''}
                        placeholder="비밀번호"
                        value={authPassword}
                        onChange={(e) =>
                            handlePasswordChange(authSetPassword, e.target.value, 'password')
                        }
                        required
                    />
                    <button type="submit">로그인</button>
                </form>
                <a href="/" className="login-page-link">홈으로 돌아가기</a>
            </div>
        </div>
    )
}

export default LoginPage;
