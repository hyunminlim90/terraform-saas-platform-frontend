import React from 'react';
import { toast } from 'react-toastify';
import RefreshIcon from '@mui/icons-material/Refresh';

import '../css/sts-token-list-page.css';
import '../css/nav.css';

import { LoadingContext } from '../context/LoadingContext';
import { ApiContext } from '../context/ApiContext';
import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';
import { AwsHandleContext } from '../context/AwsHandleContext';

const StsTokenListPage: React.FC = () => {

    const {
        handlePageRefresh
    } = React.useContext(AwsHandleContext);

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const {
        setIsLoading
    } = React.useContext(LoadingContext);

    const { 
        loadStsTokensFetchApi,
        autoClearFetchApi,
        deleteTokenFetchApi
    } = React.useContext(ApiContext);

    const { 
        authEmail,

        tokens
    } = React.useContext(GlobalContext);

    React.useEffect(() => {
        loadStsTokensFetchApi(
            'java.opentofu.click:443',
            '/api/v1/request/aws-accounts',
            authEmail
        );
    }, []);

    const handleValidateAll = async () => {

        setIsLoading(true);

        await autoClearFetchApi(
            'java.opentofu.click:443',
            '/api/v1/request/aws-accounts/auto-clear/parallel',
            tokens
        );

        await loadStsTokensFetchApi(
            'java.opentofu.click:443',
            '/api/v1/request/aws-accounts',
            authEmail
        );

        setIsLoading(false);
    };

    const handleTokenDelete = async (accountId: string) => {

        setIsLoading(true);

        const handleConfirm = async (closeToast: () => void) => {
            try {
                await deleteTokenFetchApi(
                    'java.opentofu.click:443',
                    '/api/v1/request/aws-account/delete',
                    accountId
                );
                loadStsTokensFetchApi(
                    'java.opentofu.click:443',
                    '/api/v1/request/aws-accounts',
                    authEmail
                );
                closeToast();
            } catch (error) {
            }
        };
    
        toast(({ closeToast }) => (
            <div className="delete-token-toast">
                <p className="delete-token-message">Are you sure you want to delete this?</p>
                <div className="delete-token-buttons">
                    <button 
                        className="delete-token-confirm-btn"
                        onClick={() => handleConfirm(closeToast)}
                    >
                        Confirm
                    </button>
                    <button 
                        className="delete-token-cancel-btn"
                        onClick={closeToast}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        ), {
            ...toastOptions.modal,
            className: 'delete-token-toast-wrapper'
        });

        setIsLoading(false);
    };

    // console.log("StsTokenListPage 렌더링됨");
    return (
        <div className="sts-token-list-container">
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }} >
                    
                    <h2 style={{ margin: 0 }}>🔍 Credentials List</h2>

                    <RefreshIcon
                        style={{ cursor: 'pointer' }}
                        fontSize="small"
                        onClick={() => handlePageRefresh('token-list')}
                        titleAccess="새로고침"
                    />
                </div>
            </div>
            {
                tokens.length === 0 ? (
                    <p className='sts-token-list-empty-p'>No registered tokens found.</p>
                ) : (
                    <>
                        <table className="sts-token-list-table">
                            <thead>
                                <tr>
                                    <th>Serial Number</th>
                                    <th>Account</th>
                                    <th>Alias</th>
                                    <th>Role Name</th>
                                    <th>Created At</th>
                                    <th>Updated At</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {tokens.map((token, index) => (
                                    <tr key={index}>
                                        <td>{String(index + 1).padStart(3, '0')}</td>
                                        <td>{token.account_id.split(",")[0]}</td>
                                        <td>{token.alias}</td>
                                        <td>{token.role_name}</td>

                                        <td>
                                            {
                                                new Date(token.created_at).toLocaleString(undefined, {
                                                    year: 'numeric',
                                                    month: 'numeric',
                                                    day: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                    hour12: false
                                                })
                                            }
                                        </td>
                                        <td>
                                            {
                                                new Date(token.updated_at).toLocaleString(undefined, {
                                                    year: 'numeric',
                                                    month: 'numeric',
                                                    day: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                    hour12: false
                                                })
                                            }
                                        </td>
                                        <td>
                                            <button 
                                                className="sts-token-list-delete-btn"
                                                onClick={() => {handleTokenDelete(token.account_id);}}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="sts-token-list-validate-all-btn-container">
                            <button 
                                onClick={handleValidateAll}
                                style={{
                                    backgroundColor: '#f5f5f5',
                                    border: '1px solid #dcdcdc',
                                    color: '#333',
                                    padding: '6px 12px',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                Validate All Tokens
                            </button>
                        </div>
                    </>
                )
            }
        </div>
    );
};

export default StsTokenListPage;
