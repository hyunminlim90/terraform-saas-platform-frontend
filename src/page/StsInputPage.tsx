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
                <h2>🔐 Add Token</h2>
                <p>Enter your security token to authenticate.</p>

                <div className="sts-input-guide-box">
                    <p className="sts-input-guide-title">🛠️ Generate a security token via AWS CLI:</p>
                    <div className="sts-input-command-container">
                        <code className="sts-input-command">
                            aws sts assume-role --role-arn "arn:aws:iam::123456789012:role/iam-role-opentofu" --role-session-name "studio-opentofu" --duration-seconds 43200
                        </code>
                        <button
                            className={`sts-input-copy-btn ${copied ? 'copied' : ''}`}
                            onClick={handleCopy}
                        >
                            Copy
                        </button>
                    </div>
                </div>

                <div className="sts-input-iam-guide-box">
                    <p className="sts-input-iam-guide-title">🧾 Need to create a role?</p>
                    <p className="sts-input-iam-guide-desc">
                        Follow these steps to create the <span className="sts-input-iam-role-name">IAM Role</span> yourself.
                    </p>
                    <ol className="sts-input-iam-steps">
                        <li><span className="sts-input-step-num">1.</span> Access AWS Console → IAM → <strong>Create Role</strong></li>
                        <li><span className="sts-input-step-num">2.</span> Trusted entity type: <code>AWS account</code> → Another AWS account</li>    
                        <li><span className="sts-input-step-num">3.</span> Account ID: Your Account ID <strong>(123456789012)</strong></li>
                        <li><span className="sts-input-step-num">4.</span> Policy: <strong>AdministratorAccess</strong> (or least privileges)</li>
                        <li><span className="sts-input-step-num">5.</span> Role name: <strong>iam-role-opentofu</strong> (your IAM Role name)</li>
                        <li style={{ display: "list-item", marginTop: "30px" }}>After creation, use the above command to generate the token.</li>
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
                    Submit
                </button>

            </div>
        </div>
    );
};

export default StsInputPage;
