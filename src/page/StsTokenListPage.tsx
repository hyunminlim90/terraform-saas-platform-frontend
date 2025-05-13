import React from 'react';
import { toast } from 'react-toastify';

import '../css/sts-token-list-page.css';
import '../css/nav.css';

import { LoadingContext } from '../context/LoadingContext';
import { ApiContext } from '../context/ApiContext';
import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';

const StsTokenListPage: React.FC = () => {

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
            'java-sts.opentofu.click:2443',
            '/api/v1/request/aws-accounts',
            authEmail
        );
    }, []);

    const handleValidateAll = async () => {

        setIsLoading(true);

        await autoClearFetchApi(
            'java-sts.opentofu.click:2443',
            '/api/v1/request/aws-accounts/auto-clear/parallel',
            tokens
        );

        await loadStsTokensFetchApi(
            'java-sts.opentofu.click:2443',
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
                    'java-sts.opentofu.click:2443',
                    '/api/v1/request/aws-account/delete',
                    accountId
                );
                loadStsTokensFetchApi(
                    'java-sts.opentofu.click:2443',
                    '/api/v1/request/aws-accounts',
                    authEmail
                );
                closeToast();
            } catch (error) {
            }
        };
    
        toast(({ closeToast }) => (
            <div className="delete-token-toast">
                <p className="delete-token-message">정말 삭제하시겠어요?</p>
                <div className="delete-token-buttons">
                    <button 
                        className="delete-token-confirm-btn"
                        onClick={() => handleConfirm(closeToast)}
                    >
                        확인
                    </button>
                    <button 
                        className="delete-token-cancel-btn"
                        onClick={closeToast}
                    >
                        취소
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
            <h2>🔍 임시 자격 증명 목록</h2>
            {
                tokens.length === 0 ? (
                    <p className='sts-token-list-empty-p'>등록된 토큰이 없습니다.</p>
                ) : (
                    <>
                        <table className="sts-token-list-table">
                            <thead>
                                <tr>
                                    <th>일련 번호</th>
                                    <th>계정</th>
                                    <th>별칭</th>
                                    <th>역할 이름</th>
                                    <th>생성 시간</th>
                                    <th>업데이트 시간</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {tokens.map((token, index) => (
                                    <tr key={index}>
                                        <td>{String(index + 1).padStart(3, '0')}</td>
                                        <td>{token.accountId.split(",")[0]}</td>
                                        <td>{token.alias}</td>
                                        <td>{token.roleName}</td>

                                        <td>
                                            {
                                                new Date(token.createdAt).toLocaleString(undefined, {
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
                                                new Date(token.updatedAt).toLocaleString(undefined, {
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
                                                onClick={() => {handleTokenDelete(token.accountId);}}
                                            >
                                                삭제
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="sts-token-list-validate-all-btn-container">
                            <button onClick={handleValidateAll} className="sts-token-list-validate-all-btn">
                                전체 계정 유효성 검사
                            </button>
                        </div>
                    </>
                )
            }
        </div>
    );
};

export default StsTokenListPage;
