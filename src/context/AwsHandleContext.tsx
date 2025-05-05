import React from 'react';
import { toast } from 'react-toastify';

import { AwsHandleProviderProps, AwsHandleContextType } from '../types/AwsHandleContext'

import { GlobalContext } from '../context/GlobalContext';
import { AwsPaginationContext } from '../context/AwsPaginationContext';
import { ApiContext } from '../context/ApiContext';

export const AwsHandleContext = React.createContext<AwsHandleContextType>({
    handleLoadResource: () => {},
    accounts: [],
    filteredResourceItems: [],
    handleColumnCopy: () => {},
    handleChangeTab: () => {},
    toggleSidebar: () => {},
    isSidebarOpen: true,
    setIsSidebarOpen: () => {},
    resourceSearchTerm: '',
    setResourceSearchTerm: () => {},
    handleLoadDraftVersion: () => {}
});

export const AwsHandleProvider = ({ children }: AwsHandleProviderProps) => {

    const {
        loadResourceFetchApi,
        loadDraftVersionFetchApi
    } = React.useContext(ApiContext);

    const {
        currentPage,
        setCurrentPage
    } = React.useContext(AwsPaginationContext);

    const { 
        authUserIndex,

        tokens,

        setDraftVersion,
        
        resource,
        setResource,

        selectedAccount,

        selectedRegion,

        tab,
        setTab,    
    } = React.useContext(GlobalContext);

    const [isSidebarOpen, setIsSidebarOpen]           = React.useState(true);
    const [resourceSearchTerm, setResourceSearchTerm] = React.useState("");

    React.useEffect(() => {
        if (currentPage !== 1) {
            setCurrentPage(1);
        }
    }, [resource, tab, resourceSearchTerm]);

    const handleColumnCopy = (rows: NodeListOf<HTMLTableRowElement>, columnIndex: number) => {
        const columnData = Array.from(rows)
            .map(row => row.children[columnIndex]?.textContent?.trim() ?? '')
            .join('\n');
        navigator.clipboard.writeText(columnData)
            .then(() => toast.success('컬럼 값들이 복사되었습니다!'))
            .catch(() => toast.error('복사 실패! 다시 시도해 주세요.'));
    };

    const filteredResourceItems: any[] = React.useMemo(() => {

        if (!resource || !tab || !(tab in resource)) return [];

        const tabKey = tab

        if (!resourceSearchTerm.trim()) return resource[tabKey] || [];

        const filtered = (resource[tabKey] as any[]).filter((item: any) => {

            return Object.entries(item?.tags || {})

                .map(([key, value]) => `${key} ${value}`)

                .join(" ") 
                
                .toLowerCase().includes(resourceSearchTerm.toLowerCase()
            )
        });

        return filtered;
    }, [resource, tab, resourceSearchTerm]);

    const accounts = [
        { 
            label: '----선택하세요----',
            value: ''
        },
        ...tokens.map(
            (token) => {
                const [accountId, uuid] = token.accountId.split(',');
                return {
                    label: `${accountId} (${token.roleName})`,
                    value: `${accountId},${uuid}`,
                };
            }
        )  
    ];

    const handleLoadResource = () => {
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
    
        setResource(null);
        loadResourceFetchApi(
            matchedToken,
            regionCode,
            authUserIndex,
            tab
        );
    };

    const handleLoadDraftVersion = () => {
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
    
        setDraftVersion([]);
        loadDraftVersionFetchApi(
            matchedToken,
            regionCode,
            authUserIndex,
            tab
        );
    };

    const handleChangeTab = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setTab(e.target.value);
    };

    const toggleSidebar = () => {
        setIsSidebarOpen(prevState => !prevState);
    };

    return (
        <AwsHandleContext.Provider value={{
            handleLoadResource,
            accounts,
            filteredResourceItems,
            handleColumnCopy,
            handleChangeTab,
            toggleSidebar,

            isSidebarOpen,
            setIsSidebarOpen,

            resourceSearchTerm,
            setResourceSearchTerm,

            handleLoadDraftVersion
        }}> 
            {children} 
        </AwsHandleContext.Provider>
    );
};

export default AwsHandleContext;
