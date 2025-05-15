import React from 'react';
import { toast } from 'react-toastify';
import { AnimatePresence } from 'framer-motion';
import { cloneDeep } from 'lodash';
import RefreshIcon from '@mui/icons-material/Refresh';

import '../css/aws-resource-delete-page.css';
import '../css/nav.css';

import { AwsHandleContext } from '../context/AwsHandleContext';
import { ApiContext } from '../context/ApiContext';
import { TofuExecutorContext } from '../context/TofuExecutorContext';
import { EmitterContext } from '../context/EmitterContext';
import { LoadingContext } from '../context/LoadingContext';
import { SearchContext } from '../context/SearchContext';
import { AwsPaginationContext } from '../context/AwsPaginationContext';
import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';
import { FormattingContext } from '../context/FormattingContext';

import LogViewer from '../component/LogViewer';

const AwsResourceDeletePage: React.FC = () => {

    const {
        convertTopLevelKeysToCamelCase
    } = React.useContext(FormattingContext);
    
    const {
        toastOptions
    } = React.useContext(ToastContext);

    const {
        authEmail,
        
        resource,
        setResource,

        resourcesToDelete,
        setResourcesToDelete,

        selectedAccount,
        setSelectedAccount,

        selectedRegion,
        setSelectedRegion,

        tab,

        regions
    } = React.useContext(GlobalContext);

    const {
        loadStsTokensFetchApi
    } = React.useContext(ApiContext);

    const {
        searchTerm,
        setSearchTerm,

        filteredResourceItems
    } = React.useContext(SearchContext);

    const {
        handleTofuCmd
    } = React.useContext(TofuExecutorContext);

    const {
        currentPage,
        setCurrentPage,

        itemsPerPage,
        setItemsPerPage,

        paginate
    } = React.useContext(AwsPaginationContext);

    const {
        accounts,

        isSidebarOpen,
        
        toggleSidebar,
        
        handleChangeTab,
        handleLoadResource, 

        handlePageRefresh
    } = React.useContext(AwsHandleContext);

    const {
        isLoading
    } = React.useContext(LoadingContext);

    const { 
        logVisible,
        
        handleCloseLogViewer
    } = React.useContext(EmitterContext);

    React.useEffect(() => {
        loadStsTokensFetchApi(
            'java-sts.opentofu.click:2443',
            '/api/v1/request/aws-accounts',
            authEmail
        );
        setResourcesToDelete(null);
    }, []);

    React.useEffect(() => {
        if (currentPage !== 1) {
            setCurrentPage(1);
        }
    }, [tab, searchTerm]);

    const deleteResourceItem = (idToDelete: string, tagName: string) => {
        try {
            setResource((prevResource) => {
                if (!prevResource || !tab) {
                    return prevResource;
                }
        
                const tabKey = tab;
                const prevList = prevResource[tabKey];
        
                if (!Array.isArray(prevList)) {
                    return prevResource;
                }

                const toDelete = prevList.find((item) => item.id === idToDelete);
                const filteredList = prevList.filter((item) => item.id !== idToDelete);
        
                if (filteredList.length === prevList.length) {
                } else {
                    if (toDelete) {
                        const clonedToDelete = cloneDeep(toDelete);
                        const camelCasedToDelete = convertTopLevelKeysToCamelCase(clonedToDelete);

                        setResourcesToDelete((prev) => {
                            if (!prev) {
                                return [camelCasedToDelete];
                            }
                            return [...prev, camelCasedToDelete];
                        });
                    }
                }
        
                return {
                    ...prevResource,
                    [tabKey]: filteredList,
                };
            });
        } catch (error) {
        }
        toast.info(`${tagName || ''} 리소스를 삭제 리스트에 추가했어요.`, toastOptions.message);
    };

    const handleUndoDelete = (idToRestore: string) => {
        if (!tab || !resource || !Array.isArray(resourcesToDelete)) {
            toast.error("리소스 상태가 유효하지 않습니다.", toastOptions.message);
            return;
        }
    
        const itemToRestore = resourcesToDelete.find((item) => item.id === idToRestore);
        if (!itemToRestore) {
            toast.error("되돌릴 리소스를 찾을 수 없습니다.", toastOptions.message);
            return;
        }
    
        setResourcesToDelete((prev) => {
            if (!Array.isArray(prev)) return prev;
            return prev.filter((item) => item.id !== idToRestore);
        });
    
        setResource((prev) => {
            const newList = [itemToRestore, ...(prev?.[tab] || [])];
            return {
                ...prev,
                [tab]: newList
            };
        });
    
        toast.info(`${itemToRestore.tags?.Name || ''} 리소스를 복원했어요.`, toastOptions.message);
    };
    
    const handleUndoAll = () => {
        if (!tab || !resource || !Array.isArray(resourcesToDelete)) return;
    
        setResource((prev) => {
            const newList = [...(prev?.[tab] || []), ...resourcesToDelete];
            return {
                ...prev,
                [tab]: newList
            };
        });
        setResourcesToDelete([]);
        toast.info("모든 리소스를 복원했어요.", toastOptions.message);
    };

    React.useEffect(() => {
        console.log(resource);
    }, [resource]);

    React.useEffect(() => {
        console.log(resourcesToDelete);
    }, [resourcesToDelete]);

    // console.log("AwsResourceDeletePage 렌더링됨");
    return (
        <div className="aws-resource-delete-page-container">

            {/* 사이드바 토글 버튼 */}
            <button 
                className="aws-resource-delete-page-sidebar-toggle-button" 
                onClick={toggleSidebar}
                style={{
                    left: isSidebarOpen ? '270px' : '10px',
                    top: isSidebarOpen ? '62px' : '9px'
                }}
            >
                {isSidebarOpen ? '닫기' : '열기'}
            </button>

            {
                isSidebarOpen && (
                    <div className='aws-resource-delete-page-sidebar'>
            
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', margin: '1.5rem 0px 0px 0px' }}>
                            <h3>AWS 설정</h3>
                            <h5 style={{ paddingTop: '6px' }}>[삭제하기]</h5>
                            <RefreshIcon
                                style={{ cursor: 'pointer', margin: '8px 0px 0px 4px' }}
                                fontSize="small"
                                onClick={() => handlePageRefresh('delete')}
                                titleAccess="새로고침"
                            />
                        </div>

                        {/* 계정 선택 */}
                        <div className="aws-resource-delete-page-account-dropdown-group">
                            <label>계정 선택</label>
                            <select
                                value={selectedAccount}
                                onChange={
                                    (e) => {
                                        setSelectedAccount(e.target.value);
                                        setSelectedRegion('');
                                    }
                                }
                            >
                                {
                                    accounts.map(
                                        (acc, index) => (
                                            <option 
                                                key={index}
                                                value={acc.value}>
                                                    {acc.label}
                                            </option>
                                        )
                                    )
                                }
                            </select>
                        </div>

                        {/* 리전 선택 */}
                        <div className="aws-resource-delete-page-region-dropdown-group">
                            <label>리전 선택</label>
                            <select
                                value={selectedRegion}
                                onChange={(e) => setSelectedRegion(e.target.value)}
                                disabled={!selectedAccount || selectedAccount === '----선택하세요----'}
                            >
                                <option value="">
                                    ----선택하세요----
                                </option>
                                {
                                    regions.map(
                                        (region, index) => (
                                            <option 
                                                key={index}
                                                value={region}>
                                                    {region}
                                            </option>
                                        )
                                    )
                                }
                            </select>
                        </div>

                        {/* 서비스 선택 */}
                        {
                            selectedAccount !== '----선택하세요----' && selectedRegion !== '' && (
                                <div className="aws-resource-delete-page-service-dropdown-group">
                                    <label>서비스 선택</label>
                                    <select value={tab} onChange={handleChangeTab}>
                                        <option value="">----선택하세요----</option>
                                        <option value="awsLbListenerRule">ELb Listener Rule</option>
                                    </select>
                                </div>
                            )
                        }

                        {/* 리소스 불러오기 버튼 */}
                        {
                            selectedAccount !== '----선택하세요----' && selectedRegion !== '' && tab !== '' && (
                                <div className='aws-resource-delete-page-load-resource-group'>
                                    <button
                                        className='aws-resource-delete-page-load-resource-button'
                                        style={{ margin: '0px 0px 0px 0px' }}
                                        onClick={handleLoadResource}
                                    >
                                        리소스 불러오기
                                    </button>
                                </div>
                            )
                        }
                    </div>
                )
            }

            {/** 리소스 (TagName & id) 목록 */}
            <div className="aws-resource-delete-page-resource-list-container" style={{ marginLeft: isSidebarOpen ? '340px' : '0' }}>

                {
                    resource && !isLoading && (
                        <>
                            <h2>
                                🔍&nbsp;
                                {
                                    selectedRegion && selectedRegion.includes(' (') ?
                                        `${selectedRegion.split(' (')[1].slice(0, -1)}`
                                        : 
                                        ''
                                }
                                &nbsp;리소스 목록
                            </h2>

                            {/* ⭐ 검색 입력창 */}
                            <div className="aws-resource-delete-page-search-box">
                                <div className='aws-resource-delete-page-search left'>
                                    <select
                                        id="perDeletePageSelect"
                                        className="aws-resource-delete-page-pagination-select"
                                        value={itemsPerPage}
                                        onChange={(e) => {
                                            setCurrentPage(1);
                                            setItemsPerPage(Number(e.target.value));
                                        }}
                                    >
                                        <option value={5}>5개</option>
                                        <option value={10}>10개</option>
                                        <option value={25}>25개</option>
                                        <option value={50}>50개</option>
                                        <option value={100}>100개</option>
                                    </select>
                                </div>
                                <div className='aws-resource-delete-page-search center'>
                                    <input
                                        className="aws-resource-delete-page-search-content-input"
                                        type="text"
                                        placeholder="🔍 태그 검색..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className='aws-resource-delete-page-search right'>
                                    <p  className='aws-resource-delete-page-search-resource-count-p'>
                                        (전체: {resource?.[tab]?.length || 0})
                                    </p>
                                </div>
                            </div>
                                
                            <table className="aws-resource-delete-page-table">
                                <thead>
                                    <tr>
                                        <th>일련 번호</th>
                                        <th>태그 이름</th>
                                        <th>리소스 아이디</th>
                                        <th>리소스 제거</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        paginate(filteredResourceItems, currentPage, itemsPerPage).length === 0 ?
                                            (
                                                <tr>
                                                     <td colSpan={5} style={{ textAlign: 'center', padding: '10px' }}>
                                                        <strong>데이터가 없습니다.</strong>
                                                    </td>
                                                </tr>
                                            )
                                            :
                                            (
                                                paginate(filteredResourceItems, currentPage, itemsPerPage).map((item, index) => (
                                                    <tr key={index}>
                                                        <td>{String(filteredResourceItems.findIndex(i => i.id === item.id) + 1).padStart(3, '0')}</td>

                                                        {
                                                            tab === 'awsLbListenerRule' && (
                                                                <>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>로드밸런서: {item.listener_arn?.split("/")[2] || ''} 리스너: {item.listener_arn?.split("/").pop() || ''} 규칙: {item.id || ''}</td>
                                                                </>
                                                            )
                                                        }
                                                        
                                                        <td>
                                                            <button 
                                                                className="aws-resource-delete-page-delete-btn"
                                                                onClick={() => { deleteResourceItem(item.id || '', item.tags?.Name || ''); }}
                                                            >
                                                                삭제 추가
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            )
                                    }
                                </tbody>
                            </table>
                            
                            {/* 🔽 페이지네이션 UI */}
                            {
                                filteredResourceItems.length > itemsPerPage && (
                                    <div className="aws-resource-delete-page-pagination">
                                        <button 
                                            disabled={currentPage === 1}
                                            onClick={() => setCurrentPage(prev => prev - 1)}
                                        >
                                            ◀ 이전
                                        </button>
                                        <span style={{ margin: '0 10px' }}>{currentPage}</span>
                                        <button 
                                            disabled={ !tab || !(tab in resource) || currentPage >= Math.ceil((resource[tab].length) / itemsPerPage) }
                                            onClick={() => setCurrentPage(prev => prev + 1)}
                                        >
                                            다음 ▶
                                        </button>
                                    </div>
                                )
                            }

                            {/** 삭제 예정 리소스 목록 */}
                            {
                                <div className="aws-resource-delete-page-delete-list-box">

                                    {/** 삭제 예정 리소스 목록 헤더 */}
                                    <div className="aws-resource-delete-page-delete-list-header-box">
                                        <div className='aws-resource-delete-page-delete-list-header left' />
                                        <div className='aws-resource-delete-page-delete-list-header center'>
                                            <h3>🗑 삭제 예정 리소스 목록</h3>
                                        </div>
                                        <div className='aws-resource-delete-page-delete-list-header right'>
                                            <p className='aws-resource-delete-page-delete-list-header-count-p'>(전체: {resourcesToDelete?.length || 0})</p>
                                            <button
                                                className='aws-resource-delete-page-delete-list-header-restore-all-btn'
                                                style={{ marginTop: 0 }}
                                                onClick={handleUndoAll}
                                            >
                                                🔁 전체 복원
                                            </button>
                                        </div>
                                    </div>

                                    {/** 삭제 예정 리소스 테이블 */}
                                    <table className="aws-resource-delete-page-delete-list-table">
                                        <thead>
                                            <tr>
                                                <th>일련 번호</th>
                                                <th>태그 이름</th>
                                                <th>리소스 아이디</th>
                                                <th>되돌리기</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                !resourcesToDelete || resourcesToDelete.length === 0 ?
                                                    (
                                                        <tr>
                                                            <td colSpan={4} style={{ textAlign: 'center', padding: '10px' }}>
                                                                <strong>데이터가 없습니다.</strong>
                                                            </td>
                                                        </tr>
                                                    )
                                                    :
                                                    (
                                                        resourcesToDelete?.map((item: Record<string, any>, index: number) => (
                                                            <tr key={index}>
                                                                <td>{String(index + 1).padStart(3, '0')}</td>
                
                                                                {
                                                                    tab === 'awsLbListenerRule' && (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>로드밸런서: {item.listenerArn?.split("/")[2] || ''} 리스너: {item.listenerArn?.split("/").pop() || ''} 규칙: {item.id || ''}</td>
                                                                        </>
                                                                    )
                                                                }
                
                                                                <td>
                                                                    <button
                                                                        className="aws-resource-delete-page-delete-list-table-undo-btn"
                                                                        onClick={() => handleUndoDelete(item.id)}
                                                                    >
                                                                        복원
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    )                                    
                                            }
                                        </tbody>
                                    </table>
                                    <div 
                                        className="aws-resource-delete-page-delete-list-action-buttons" 
                                        style={{ margin: '2rem 0 0.5rem 0', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px' }}
                                    >
                                        <button
                                            onClick={() => { 
                                                if (!Array.isArray(resourcesToDelete) || resourcesToDelete.length === 0) {
                                                    toast.error("삭제할 리소스가 없습니다. 다시 시도해 주세요.", toastOptions.message);
                                                    return;
                                                }
                                                handleTofuCmd(resourcesToDelete, 'plan-destroy', '플랜');
                                            }}
                                        >
                                            📝 플랜&nbsp;&nbsp;
                                        </button>
                                        <button
                                            onClick={() => { 
                                                if (!Array.isArray(resourcesToDelete) || resourcesToDelete.length === 0) {
                                                    toast.error("삭제할 리소스가 없습니다. 다시 시도해 주세요.", toastOptions.message);
                                                    return;
                                                }
                                                handleTofuCmd(resourcesToDelete, 'destroy', '파괴');
                                            }}
                                        >
                                            ⚠️ 파괴&nbsp;&nbsp;
                                        </button>
                                    </div>
                                </div>
                            }
                        </>
                    )
                }
            </div>

            {/** 로그 스트림 뷰어 */}
            <AnimatePresence>
                {
                    logVisible && (
                        <LogViewer onClose={handleCloseLogViewer} />
                    )
                }
            </AnimatePresence>
        </div>
    )
}

export default AwsResourceDeletePage;
