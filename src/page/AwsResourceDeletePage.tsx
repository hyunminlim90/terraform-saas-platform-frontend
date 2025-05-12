import React from 'react';
import { toast } from 'react-toastify';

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

import ResourceSaveModal from '../component/ResourceSaveModal';

const AwsResourceDeletePage: React.FC = () => {

    const {
        authEmail,
        
        resource,
        setResource,

        selectedAccount,
        setSelectedAccount,

        selectedRegion,
        setSelectedRegion,

        tab,

        regions,

        showSaveModal,
        setShowSaveModal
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

        paginate
    } = React.useContext(AwsPaginationContext);

    const {
        accounts,

        isSidebarOpen,
        
        toggleSidebar,
        
        handleChangeTab,
        handleLoadResource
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
    }, []);

    React.useEffect(() => {
        if (currentPage !== 1) {
            setCurrentPage(1);
        }
    }, [tab, searchTerm]);

    const itemsPerPage = 5;

    const deleteResourceItem = (idToDelete: string, tagName: string) => {
        const handleConfirm = (closeToast: () => void) => {
            try {
                setResource((prevResource) => {
                    if (!prevResource || !tab) {
                        toast.error("리소스 불러오기 또는 서비스 선택이 잘못됐습니다.");
                        return prevResource;
                    }
            
                    const tabKey = tab;
                    const prevList = prevResource[tabKey];
            
                    if (!Array.isArray(prevList)) {
                        toast.error("리소스 불러오기 또는 서비스 선택이 잘못됐습니다.");
                        return prevResource;
                    }
            
                    const filteredList = prevList.filter((item) => item.id !== idToDelete);
            
                    if (filteredList.length === prevList.length) {
                        toast.error("삭제할 리소스를 찾을 수 없습니다. 다시 시도해 주세요.");
                    } else {
                        toast.success(`${tagName} 리소스를 정상적으로 삭제했습니다.`);
                    }
            
                    return {
                        ...prevResource,
                        [tabKey]: filteredList,
                    };
                });
                closeToast();
            } catch (error) {
            }
        };

        toast(({ closeToast }) => (
            <div className="aws-resource-delete-page-toast">
                <p className="aws-resource-delete-page-message"><strong>[{tab}]</strong>&nbsp;&nbsp;&nbsp;›&nbsp;&nbsp;&nbsp;{tagName} ({idToDelete}) 리소스를 삭제하시겠어요?</p>
                <div className="aws-resource-delete-page-buttons">
                    <button 
                        className="aws-resource-delete-page-confirm-btn"
                        onClick={() => handleConfirm(closeToast)}
                    >
                        확인
                    </button>
                    <button 
                        className="aws-resource-delete-page-cancel-btn"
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
            className: 'aws-resource-delete-page-toast-wrapper'
        });
    };

    React.useEffect(() => {
        console.log(resource);
    }, [resource]);

    console.log("AwsResourceDeletePage 렌더링됨");
    return (
        <div className="aws-resource-delete-page-container">

            {/* 사이드바 토글 버튼 */}
            <button 
                className="aws-resource-delete-page-sidebar-toggle-button" 
                onClick={toggleSidebar}
                style={{
                    left: isSidebarOpen ? '270px' : '10px',
                    top: isSidebarOpen ? '55px' : '9px'
                }}
            >
                {isSidebarOpen ? '닫기' : '열기'}
            </button>

            {
                isSidebarOpen && (
                    <div className='aws-resource-delete-page-sidebar'>
            
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <h3>AWS 설정</h3>
                            <h5 style={{ paddingTop: '6px' }}>[삭제하기]</h5>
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
                                <div style={{ marginTop: '20px' }}>
                                    <button onClick={handleLoadResource}>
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
                                <div className='aws-resource-delete-page-search left' />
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
                                    <button
                                        className="aws-resource-delete-page-save-button"
                                        onClick={() => setShowSaveModal(true)}
                                    >
                                        💾 리소스 임시 저장
                                    </button>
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
                                                        <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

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
                                                                삭제
                                                            </button>
                                                        </td>
                                                        {/* <td>
                                                            <button 
                                                                className="aws-resource-delete-page-plan-btn"
                                                                onClick={() => { 
                                                                    const resList = resource?.[tab];
                                                                    if (!Array.isArray(resList)) {
                                                                        toast.error("유효하지 않은 리소스입니다. 다시 시도해 주세요.");
                                                                        return;
                                                                    }
                                                                    handleTofuCmd(resList, 'plan', '');
                                                                }}
                                                            >
                                                                저장
                                                            </button>
                                                        </td> */}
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
                        </>
                    )
                }

                {/** 임시 저장 버튼 모달 */}
                {
                    showSaveModal && (<ResourceSaveModal/>)
                }
            </div>
        </div>
    )
}

export default AwsResourceDeletePage;
