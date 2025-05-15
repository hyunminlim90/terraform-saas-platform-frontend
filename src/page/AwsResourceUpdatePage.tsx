import React from 'react';
import { Tooltip } from 'react-tooltip';
import RefreshIcon from '@mui/icons-material/Refresh';

import '../css/aws-resource-update-page.css';

import { AwsHandleContext } from '../context/AwsHandleContext';
import { ApiContext } from '../context/ApiContext';
import { AwsPaginationContext } from '../context/AwsPaginationContext';
import { SearchContext } from '../context/SearchContext';
import { AwsColumnContext } from '../context/AwsColumnContext';
import { GlobalContext } from '../context/GlobalContext';

import AwsLbListenerRuleRows from '../component/AwsLbListenerRuleRows';
import ResourceSaveModal from '../component/ResourceSaveModal';

const AwsResourceUpdatePage: React.FC = () => {

    const {
        handleLoadResource,

        accounts,

        handleColumnCopy,

        handleChangeTab,

        toggleSidebar,

        isSidebarOpen,

        handlePageRefresh
    } = React.useContext(AwsHandleContext);

    const {
        loadStsTokensFetchApi
    } = React.useContext(ApiContext);

    const {
        currentPage,
        setCurrentPage,

        itemsPerPage,
        setItemsPerPage,

        paginate
    } = React.useContext(AwsPaginationContext);

    const {
        searchTerm,
        setSearchTerm,

        filteredResourceItems
    } = React.useContext(SearchContext);

    const { 
        awsLbListenerRuleColumns
    } = React.useContext(AwsColumnContext);

    const { 
        authEmail,
        
        resource,

        selectedAccount,
        setSelectedAccount,

        selectedRegion,
        setSelectedRegion,

        tab,

        regions,

        showSaveModal,
        setShowSaveModal
    } = React.useContext(GlobalContext);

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

    React.useEffect(() => {
        console.log(resource);
    }, [resource]);

    // console.log("AwsResourceUpdatePage 렌더링됨");
    return (
        <div className="aws-resource-update-page-container">

            {/* 사이드바 토글 버튼 */}
            <button 
                className="aws-resource-update-page-sidebar-toggle-button" 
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
                    <div className='aws-resource-update-page-sidebar'>
            
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', margin: '1.5rem 0px 0px 0px' }}>
                            <h3>AWS 설정</h3>
                            <h5 style={{ paddingTop: '6px' }}>[수정하기]</h5>
                            <RefreshIcon
                                style={{ cursor: 'pointer', margin: '8px 0px 0px 4px' }}
                                fontSize="small"
                                onClick={() => handlePageRefresh('update')}
                                titleAccess="새로고침"
                            />
                        </div>

                        {/* 계정 선택 */}
                        <div className="aws-resource-update-page-account-dropdown-group">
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
                        <div className="aws-resource-update-page-region-dropdown-group">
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
                                <div className="aws-resource-update-page-service-dropdown-group">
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
                                <div className='aws-resource-update-page-load-resource-group'>
                                    <button
                                        className='aws-resource-update-page-load-resource-button'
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

            {/* 리소스 상세 정보 */}
            <div className="aws-resource-update-page-detail-panel" style={{ marginLeft: isSidebarOpen ? '340px' : '0' }}>
                
                {
                    resource && (
                        <>
                            
                            <h2 className="aws-resource-update-page-centered-element">
                                📄&nbsp;
                                {
                                    selectedRegion && selectedRegion.includes(' (') ?
                                        `${selectedRegion.split(' (')[1].slice(0, -1)}`
                                        : 
                                        ''
                                }
                                &nbsp;리소스 정보
                            </h2>

                            {/* ⭐ 검색 입력창 */}
                            <div className="aws-resource-update-page-search-box">
                                <div className='aws-resource-update-page-search left'>
                                    <select
                                        id="perUpdatePageSelect"
                                        className="aws-resource-update-page-pagination-select"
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
                                <div className='aws-resource-update-page-search center'>
                                    <input
                                        className="aws-resource-update-page-search-content-input"
                                        type="text"
                                        placeholder="🔍 태그 검색..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className='aws-resource-update-page-search right'>
                                    <p  className='aws-resource-update-page-search-resource-count-p'>
                                        (전체: {resource?.[tab]?.length || 0})
                                    </p>
                                    <button
                                        className="aws-resource-update-page-save-button"
                                        onClick={() => setShowSaveModal(true)}
                                    >
                                        💾 &nbsp;&nbsp;리소스 임시 저장
                                    </button>
                                </div>
                            </div>

                            {
                                tab === 'awsLbListenerRule' && (
                                    <>
                                        <table className="aws-resource-update-page-table">
                                            <thead>
                                                <tr>
                                                    <th>일련 번호</th>
                                                    {
                                                        awsLbListenerRuleColumns.map(
                                                            (col, index) => (
                                                                <th
                                                                    key={index}
                                                                    onClick={
                                                                        (e) => {
                                                                            const rows = e.currentTarget.closest('table')?.querySelectorAll('tbody tr');
                                                                            if (rows) {
                                                                                handleColumnCopy(rows as NodeListOf<HTMLTableRowElement>, index + 1);
                                                                            }
                                                                        }
                                                                    }
                                                                    data-tooltip-id="th-edit-tooltip"
                                                                    data-tooltip-content="📋 컬럼 값 복사!"
                                                                    style={{
                                                                        cursor: 'pointer',
                                                                        textDecoration: 'underline dotted',
                                                                        textUnderlineOffset: '3px',
                                                                    }}
                                                                    dangerouslySetInnerHTML={{ __html: col }}
                                                                />
                                                            )
                                                        )
                                                    }
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    paginate(filteredResourceItems, currentPage, itemsPerPage).length === 0 ? 
                                                        (
                                                            <tr>
                                                                <td colSpan={awsLbListenerRuleColumns.length + 1} style={{ textAlign: 'left', textIndent: '420px', padding: '10px' }}>
                                                                    <strong>데이터가 없습니다...</strong>
                                                                </td>
                                                            </tr>
                                                        )
                                                        :
                                                        (
                                                            paginate(filteredResourceItems, currentPage, itemsPerPage).map(
                                                                (rule, index) => (
                                                                    <AwsLbListenerRuleRows
                                                                        key={index}
                                                                        index={index}
                                                                        rule={rule}
                                                                        itemsPerPage={itemsPerPage}
                                                                    />                                                        
                                                                )
                                                            )
                                                        )
                                                }
                                            </tbody>
                                        </table>
                                        <Tooltip id="th-edit-tooltip" delayShow={0} />
                                        <Tooltip id="td-edit-tooltip" delayShow={0} />
                                    </>
                                )
                            }

                            {/* 🔽 페이지네이션 UI */}
                            {
                                filteredResourceItems.length > itemsPerPage && (
                                    <div className="aws-resource-update-page-pagination">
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
    );
};

export default AwsResourceUpdatePage;
