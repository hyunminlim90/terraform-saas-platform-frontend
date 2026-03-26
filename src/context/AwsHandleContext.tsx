import React from 'react';
import { toast } from 'react-toastify';
import { Link, useNavigate, useLocation } from 'react-router-dom';

import { AwsHandleProviderProps, AwsHandleContextType } from '../types/context/AwsHandleContext'

import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';
import { ApiContext } from '../context/ApiContext';
import { LoadingContext } from '../context/LoadingContext';

export const AwsHandleContext = React.createContext<AwsHandleContextType>({
    handleLoadResource: async () => {},
    accounts: [],
    handleColumnCopy: () => {},
    handleChangeTab: () => {},
    toggleSidebar: () => {},
    isSidebarOpen: true,
    setIsSidebarOpen: () => {},
    handleLoadDraftVersion: async () => {},
    handlePageRefresh: (page: string) => {}
});

export const AwsHandleProvider = ({ children }: AwsHandleProviderProps) => {

    const navigate = useNavigate();

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const {
        loadResourceFetchApi,
        loadDraftVersionFetchApi
    } = React.useContext(ApiContext);

    const {
        setIsLoading
    } = React.useContext(LoadingContext);

    const { 
        authUserIndexRef,

        tokens,

        setDraftVersion,
        
        setResource,

        setRefreshResource,

        setResourcesToDelete,

        selectedAccount,

        selectedRegion,

        tab,
        setTab,

        isSidebarOpen,
        setIsSidebarOpen
    } = React.useContext(GlobalContext);

    const handlePageRefresh = (page: string) => {
        if (page === 'update') {
            navigate('/aws/resource/update');
        } else if (page === 'draft-version') {
            navigate('aws/draft/version');
        } else if (page === 'delete') {
            navigate('/aws/resource/delete');
        } else if (page === 'create') {
            navigate('/aws/resource/create');
        } else if (page === 'token-list') {
            navigate('/sts/token-list');
        }
    };

    const handleColumnCopy = (rows: NodeListOf<HTMLTableRowElement>, columnIndex: number) => {
        const columnData = Array.from(rows)
            .map(row => row.children[columnIndex]?.textContent?.trim() ?? '')
            .join('\n');
        navigator.clipboard.writeText(columnData)
            .then(() => toast.success('컬럼 값들이 복사되었습니다!', toastOptions.message))
            .catch(() => toast.error('복사 실패! 다시 시도해 주세요.', toastOptions.message));
    };

    const accounts = [
        { 
            label: '----select----',
            value: ''
        },
        ...tokens.map(
            (token) => {
                const [accountId, uuid] = token.account_id.split(',');
                return {
                    label: `${accountId} (${token.role_name})`,
                    value: `${accountId},${uuid}`,
                };
            }
        )  
    ];

    const handleLoadResource = async (overrideTab?: string) => {

        setIsLoading(true);

        const isTabOverridden = overrideTab ? true : false

        if (!isTabOverridden) { setResourcesToDelete(null); }

        const accountId = selectedAccount.split(',')[0];
        const regionCode = selectedRegion.split(' ')[0];

        if (
            selectedAccount === '----select----' ||
            selectedRegion === '' ||
            tab === '' ||
            !accountId ||
            !regionCode
        ) {
            toast.error("Kindly select an account, a region, and a service.", toastOptions.message);
            return;
        }
    
        const matchedToken = tokens.find((token) => { return token.account_id === selectedAccount } );
    
        if (!matchedToken) {
            toast.error("No credential token for the selected account. Please retry.", toastOptions.message);
            return;
        }
    
        if (!isTabOverridden) { setResource(null); }
    
        if (authUserIndexRef.current !== null) {
            await loadResourceFetchApi(
                matchedToken,
                regionCode,
                authUserIndexRef.current,
                overrideTab ?? tab,
                isTabOverridden
            );
        }

        setIsLoading(false);
    };

    const handleLoadDraftVersion = async () => {

        setIsLoading(true);

        const accountId = selectedAccount.split(',')[0];
        const regionCode = selectedRegion.split(' ')[0];
    
        if (
            selectedAccount === '----select----' ||
            selectedRegion === '' ||
            tab === '' ||
            !accountId ||
            !regionCode
        ) {
            toast.error("Please select an account, a region, and a service.", toastOptions.message);
            return;
        }
    
        const matchedToken = tokens.find((token) => { return token.account_id === selectedAccount } );
    
        if (!matchedToken) {
            toast.error("There is no credential token available for the selected account. Please try again.", toastOptions.message);
            return;
        }
    
        setDraftVersion({});
        if (authUserIndexRef.current !== null) {
            await loadDraftVersionFetchApi(
                matchedToken,
                regionCode,
                authUserIndexRef.current,
                tab
            );
        }

        setIsLoading(false);
    };

    const handleChangeTab = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setTab(e.target.value);
    };

    const toggleSidebar = () => {
        setIsSidebarOpen(prevState => !prevState);
    };

    // console.log("AwsHandleContext 렌더링됨");
    return (
        <AwsHandleContext.Provider value={{
            handleLoadResource,
            accounts,
            handleColumnCopy,
            handleChangeTab,
            toggleSidebar,

            isSidebarOpen,
            setIsSidebarOpen,

            handleLoadDraftVersion,
            handlePageRefresh
        }}> 
            {children} 
        </AwsHandleContext.Provider>
    );
};

export default AwsHandleContext;
