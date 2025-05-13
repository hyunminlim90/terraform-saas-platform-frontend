import React from 'react';
import { toast } from 'react-toastify';

import '../css/sts-input-page.css';

import { ToastContext } from '../context/ToastContext';
import { GlobalContext } from '../context/GlobalContext';
import { FormValidationContext } from '../context/FormValidationContext';
import { ApiContext } from '../context/ApiContext';
import { LoadingContext } from '../context/LoadingContext';

const StsInputPage: React.FC = () => {

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const {
        authEmail
    } = React.useContext(GlobalContext);

    const {
        xssSafeInput
    } = React.useContext(FormValidationContext);

    const {
        addStsTokenFetchApi
    } = React.useContext(ApiContext);

    const {
        setIsLoading
    } = React.useContext(LoadingContext);

    const [copied, setCopied] = React.useState<boolean>(false);

    const [accessKey, setAccessKey]       = React.useState<string>('');
    const [secretKey, setSecretKey]       = React.useState<string>('');
    const [sessionToken, setSessionToken] = React.useState<string>('');

    const handleCopy = () => {
        const command = `aws sts assume-role --role-arn "arn:aws:iam::123456789012:role/iam-role-opentofu" --role-session-name "studio-opentofu" --duration-seconds 43200`;
        navigator.clipboard.writeText(command);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        await addStsTokenFetchApi(
            'java-sts.opentofu.click:2443',
            '/api/v1/register/temporary-credential',
            authEmail,
            accessKey,
            secretKey,
            sessionToken
        );

        setAccessKey('');
        setSecretKey('');
        setSessionToken('');
        setIsLoading(false);
    };

    const handleTokenInputChange = (
        setter: React.Dispatch<React.SetStateAction<string>>,
        fieldName: string,
        pattern: RegExp,
        allowedDesc: string
    ) => (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = xssSafeInput(e.target.value);
    
        if (/\s/.test(value)) {
            toast.error(`${fieldName}에는 공백을 입력할 수 없습니다.`, toastOptions.message);
            value = value.replace(/\s/g, '');
        }
    
        if (pattern.test(value)) {
            toast.error(`${fieldName}에는 ${allowedDesc}만 입력 가능합니다.`, toastOptions.message);
            value = value.replace(pattern, '');
        }
    
        setter(value);
    };

    // console.log("StsInputPage 렌더링됨");
    return (
        <div className="sts-input-token-section-container">
            <div className="sts-input-token-content">
                <h2>🔐 임시 토큰 입력</h2>
                <p>보안 토큰을 입력하고 인증 절차를 완료하세요.</p>

                <div className="sts-input-guide-box">
                    <p className="sts-input-guide-title">🛠️ AWS CLI를 통해 임시 토큰을 생성하세요:</p>
                    <div className="sts-input-command-container">
                        <code className="sts-input-command">
                            aws sts assume-role --role-arn "arn:aws:iam::123456789012:role/iam-role-opentofu" --role-session-name "studio-opentofu" --duration-seconds 43200
                        </code>
                        <button
                            className={`sts-input-copy-btn ${copied ? 'copied' : ''}`}
                            onClick={handleCopy}
                        >
                            복사
                        </button>
                    </div>
                </div>

                <div className="sts-input-iam-guide-box">
                    <p className="sts-input-iam-guide-title">🧾 역할 생성이 필요하신가요?</p>
                    <p className="sts-input-iam-guide-desc">
                        아래 단계를 따라 <span className="sts-input-iam-role-name">IAM Assume</span> 역할을 직접 생성할 수 있어요.
                    </p>
                    <ol className="sts-input-iam-steps">
                        <li><span className="sts-input-step-num">1.</span> AWS 콘솔 접속 → IAM → <strong>역할 생성</strong></li>
                        <li><span className="sts-input-step-num">2.</span> 신뢰할 대상: <code>다른 AWS 계정</code>, 계정 ID: <strong>123456789012</strong></li>
                        <li><span className="sts-input-step-num">3.</span> 정책: <strong>AdministratorAccess</strong> (또는 최소 권한)</li>
                        <li><span className="sts-input-step-num">4.</span> 역할 이름: <strong>iam-role-opentofu</strong></li>
                        <li><span className="sts-input-step-num">5.</span> 생성 후 위 명령어로 STS 토큰 생성</li>
                    </ol>
                </div>

                <input
                    type="text"
                    value={accessKey}
                    onChange={handleTokenInputChange(setAccessKey, 'Access Key', /[^A-Z0-9]/g, '대문자와 숫자')}
                    placeholder="Access Key ID"
                    className="sts-input-token-input"
                />

                <input
                    type="text"
                    value={secretKey}
                    onChange={handleTokenInputChange(setSecretKey, 'Secret Key', /[^A-Za-z0-9/+=]/g, '영문자, 숫자, /, +, =')}
                    placeholder="Secret Access Key"
                    className="sts-input-token-input"
                />

                <input
                    type="text"
                    value={sessionToken}
                    onChange={handleTokenInputChange(setSessionToken, 'Session Token', /[^A-Za-z0-9/+=]/g, '영문자, 숫자, /, +, =')}
                    placeholder="Session Token"
                    className="sts-input-token-input"
                />

                <button className="sts-input-token-button" onClick={handleSubmit}>
                    제출하기
                </button>

            </div>
        </div>
    );
};

export default StsInputPage;
