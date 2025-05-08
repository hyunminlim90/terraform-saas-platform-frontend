import React from 'react';
import { toast } from 'react-toastify';

import '../css/nav.css';

import { TofuExecutorProviderProps, TofuExecutorContextType } from '../types/TofuExecutorContext'

import { GlobalContext } from '../context/GlobalContext';
import { ApiContext } from '../context/ApiContext';

export const TofuExecutorContext = React.createContext<TofuExecutorContextType>({
    handleTofuCmd: async (items: any[], cmd: string) => {}
});

export const TofuExecutorProvider = ({ children }: TofuExecutorProviderProps) => {

    const { 
        selectedAccount,
        selectedRegion,
        tab,
        tokens,
        authUserIndex
    } = React.useContext(GlobalContext);

    const { 
        execTofuCmdFetchApi
    } = React.useContext(ApiContext);

    const handleTofuCmd = async (items: any[], cmd: string) => {

        const accountId = selectedAccount.split(',')[0];
        const regionCode = selectedRegion.split(' ')[0];
    
        if (
            selectedAccount === '----선택하세요----' ||
            selectedRegion === '' ||
            tab === '' ||
            !accountId ||
            !regionCode
        ) {
            toast.error("계정, 리전, 서비스 모두 선택해 주세요.");
            return;
        }
    
        const matchedToken = tokens.find((token) => { return token.accountId === selectedAccount } );
    
        if (!matchedToken) {
            toast.error("선택된 계정에 대한 자격 증명 토큰이 없습니다. 다시 시도해 주세요.");
            return;
        }

        const handleConfirm = async (closeToast: () => void) => {
            try {
                await execTofuCmdFetchApi(
                    matchedToken,
                    regionCode,
                    authUserIndex,
                    tab,
                    items,
                    cmd
                );
                
                closeToast();
            } catch (error) {
            }
        };
    
        toast(({ closeToast }) => (
            <div className="tofu-executor-toast">
                <p className="tofu-executor-message">{tab} 변경 계획을 확인하시겠어요?</p>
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
            autoClose: false,
            closeOnClick: false,
            draggable: false,
            className: 'tofu-executor-toast-wrapper'
        });
    };

    return (
        <TofuExecutorContext.Provider value={{
            handleTofuCmd
        }}> 
            {children} 
        </TofuExecutorContext.Provider>
    );
};

export default TofuExecutorContext;
