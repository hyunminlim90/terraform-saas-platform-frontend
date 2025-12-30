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
            toast.error("Please select an account, region, and service.", toastOptions.message);
            return;
        }
    
        const matchedToken = tokens.find((token) => { return token.account_id === selectedAccount } );
    
        if (!matchedToken) {
            toast.error("No credential tokens are available for the selected account. Please try again.", toastOptions.message);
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
                        (<p className="tofu-executor-message"><strong>[{tab}]</strong>&nbsp;&nbsp;&nbsp;›&nbsp;&nbsp;&nbsp;[{resourceSaveName}]&nbsp;&nbsp;&nbsp;Would you like to check the version?</p>)
                        :
                        cmd === "apply" ?
                            (<p className="tofu-executor-message"><strong>[{tab}]</strong>&nbsp;&nbsp;&nbsp;›&nbsp;&nbsp;&nbsp;[{resourceSaveName}]&nbsp;&nbsp;&nbsp;Would you like to apply this version? Please proceed with caution.</p>)
                            :
                            cmd === "plan-destroy" ?
                                (<p className="tofu-executor-message"><strong>[{tab}]</strong>&nbsp;&nbsp;&nbsp;›&nbsp;&nbsp;&nbsp;[{resourceSaveName}]&nbsp;&nbsp;&nbsp;Would you like to review the destroy version?</p>)
                                :
                                (<p className="tofu-executor-message"><strong>[{tab}]</strong>&nbsp;&nbsp;&nbsp;›&nbsp;&nbsp;&nbsp;[{resourceSaveName}]&nbsp;&nbsp;&nbsp;Would you like to apply the destroy version? Please proceed with caution.</p>)
                            
                }
                <div className="tofu-executor-buttons">
                    <button 
                        className="tofu-executor-confirm-btn"
                        onClick={() => handleConfirm(closeToast)}
                    >
                        Confirm
                    </button>
                    <button 
                        className="tofu-executor-cancel-btn"
                        onClick={closeToast}
                    >
                        Cancel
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
