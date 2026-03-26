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
        isValidEmail,
        isValidPassword,

        handleEmailChange,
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
            toast.error('Only standard English characters are allowed in the email address.', toastOptions.message);
        }
            
        if (/\s/.test(filtered)) {
            toast.error('Spaces are not allowed in the email address.', toastOptions.message);
        }
    
        filtered = filtered.replace(/[ㄱ-ㅎㅏ-ㅣ가-힣]/g, '').replace(/\s/g, '');
    
        if (/@/.test(filtered)) {
            toast.error('The ID must not contain the “@” symbol.', toastOptions.message);
            filtered = filtered.replace(/@/g, '');
        }
    
        const invalidChars = /[^a-zA-Z0-9._-]/g;
        if (invalidChars.test(filtered)) {
            toast.error('The ID can contain only letters, numbers, and special characters (._-).', toastOptions.message);
        }
    
        filtered = filtered.replace(invalidChars, '');

        authSetEmail(filtered);
    };

    const handleSubmit = async (e: React.FormEvent) => {

        e.preventDefault();
        
        if (!authEmail || !authPassword) {
            toast.error('Please enter both your ID and password.', toastOptions.message);
            return;
        }
    
        if (!isValidEmail(authEmail)) {
            toast.error('The ID format is invalid.', toastOptions.message);
            return;
        }
    
        if (!isValidPassword(authPassword)) {
            toast.error('Passwords must be at least 8 characters long and include letters and special characters.', toastOptions.message);
            return;
        }

        setIsLoading(true);
    
        setResource(null);
        setResourcesToDelete(null);
        setSelectedAccount('');
        setSelectedRegion('');
        setTab('');
        
        await loginFetchApi(
            'java-sso.opentofu.click:443',
            '/api/v1/auth/login',
            authEmail,
            authPassword
        );
    };

    // console.log("LoginPage 렌더링됨");
    return (
        <div className="login-page-group">
            <div className="login-page-content">
                <h1>🔐 Sign In</h1>
                <form onSubmit={handleSubmit}>
                    <input
                        id='login-page-content-email-id'
                        type="text"
                        className={isValidEmail(authEmail) ? 'valid-id' : ''}
                        placeholder="Enter your email :)"
                        value={authEmail}
                        onChange={(e) => handleEmailChange(e.target.value)}
                        required
                    />
                    <input
                        id='login-page-content-password-id'
                        type="password"
                        className={isValidPassword(authPassword) ? 'valid-password' : ''}
                        placeholder="password"
                        value={authPassword}
                        onChange={(e) =>
                            handlePasswordChange(authSetPassword, e.target.value, 'password')
                        }
                        required
                    />
                    <button type="submit">Sign In</button>
                </form>
                <a href="/" className="login-page-link">Return to Home</a>
            </div>
        </div>
    )
}

export default LoginPage;
