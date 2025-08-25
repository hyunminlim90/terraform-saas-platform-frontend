import React from 'react';
import { toast } from 'react-toastify';

import '../css/nav.css';

import { TofuExecutorProviderProps, TofuExecutorContextType } from '../types/context/TofuExecutorContext'

import { ToastContext } from '../context/ToastContext';
import { GlobalContext } from '../context/GlobalContext';
import { ApiContext } from '../context/ApiContext';

export const TofuExecutorContext = React.createContext<TofuExecutorContextType>({
    handleTofuCmd: async (items: any[], cmd: string, resourceSaveName: string) => {}
});

export const TofuExecutorProvider = ({ children }: TofuExecutorProviderProps) => {

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const { 
        selectedAccount,
        selectedRegion,
        tab,
        tokens,

        authUserIndexRef
    } = React.useContext(GlobalContext);

    const { 
        execTofuCmdFetchApi
    } = React.useContext(ApiContext);

    const handleTofuCmd = async (items: any[], cmd: string, resourceSaveName: string) => {

        const accountId = selectedAccount.split(',')[0];
        const regionCode = selectedRegion.split(' ')[0];
    
        if (
            selectedAccount === '----select----' ||
            selectedRegion === '' ||
            tab === '' ||
            !accountId ||
            !regionCode
        ) {
            toast.error("계정, 리전, 서비스 모두 선택해 주세요.", toastOptions.message);
            return;
        }
    
        const matchedToken = tokens.find((token) => { return token.accountId === selectedAccount } );
    
        if (!matchedToken) {
            toast.error("선택된 계정에 대한 자격 증명 토큰이 없습니다. 다시 시도해 주세요.", toastOptions.message);
            return;
        }

        const handleConfirm = (closeToast: () => void) => {
            try {
                if (authUserIndexRef.current !== null) {
                    execTofuCmdFetchApi(
                        matchedToken,
                        regionCode,
                        authUserIndexRef.current,
                        tab,
                        items,
                        cmd
                    );
                }
                closeToast();
            } catch (error) {
            }
        };
    
        toast(({ closeToast }) => (
            <div className="tofu-executor-toast">
                {
                    cmd === "plan" ?
                        (<p className="tofu-executor-message"><strong>[{tab}]</strong>&nbsp;&nbsp;&nbsp;›&nbsp;&nbsp;&nbsp;{resourceSaveName} 버전을 확인하시겠어요?</p>)
                        :
                        cmd === "apply" ?
                            (<p className="tofu-executor-message"><strong>[{tab}]</strong>&nbsp;&nbsp;&nbsp;›&nbsp;&nbsp;&nbsp;{resourceSaveName} 버전을 적용하시겠어요? 신중히 결정해주세요.</p>)
                            :
                            cmd === "plan-destroy" ?
                                (<p className="tofu-executor-message"><strong>[{tab}]</strong>&nbsp;&nbsp;&nbsp;›&nbsp;&nbsp;&nbsp;파괴 버전을 확인하시겠어요?</p>)
                                :
                                (<p className="tofu-executor-message"><strong>[{tab}]</strong>&nbsp;&nbsp;&nbsp;›&nbsp;&nbsp;&nbsp;파괴 버전을 적용하시겠어요? 신중히 결정해주세요.</p>)
                            
                }
                <div className="tofu-executor-buttons">
                    <button 
                        className="tofu-executor-confirm-btn"
                        onClick={() => handleConfirm(closeToast)}
                    >
                        확인
                    </button>
                    <button 
                        className="tofu-executor-cancel-btn"
                        onClick={closeToast}
                    >
                        취소
                    </button>
                </div>
            </div>
        ), {
            ...toastOptions.modal,
            className: 'tofu-executor-toast-wrapper'
        });
    };

    // console.log("TofuExecutorContext 렌더링됨");
    return (
        <TofuExecutorContext.Provider value={{
            handleTofuCmd
        }}> 
            {children} 
        </TofuExecutorContext.Provider>
    );
};

export default TofuExecutorContext;
