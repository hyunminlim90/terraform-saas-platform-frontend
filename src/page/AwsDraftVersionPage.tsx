import React from 'react';
import { toast } from 'react-toastify';
import { AnimatePresence } from 'framer-motion';
import { JSONTree } from 'react-json-tree';
import RefreshIcon from '@mui/icons-material/Refresh';
import DescriptionIcon from '@mui/icons-material/Description';
import ArrowDropDown from '@mui/icons-material/ArrowDropDown';
import ArrowRight from '@mui/icons-material/ArrowRight';

import '../css/aws-draft-version-page.css';
import '../css/nav.css';

import { AwsHandleContext } from '../context/AwsHandleContext';
import { TofuExecutorContext } from '../context/TofuExecutorContext';
import { ApiContext } from '../context/ApiContext';
import { EmitterContext } from '../context/EmitterContext';
import { LoadingContext } from '../context/LoadingContext';
import { AwsPaginationContext } from '../context/AwsPaginationContext';
import { SearchContext } from '../context/SearchContext';
import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';
import { FormattingContext } from '../context/FormattingContext';

import LogViewer from '../component/LogViewer';

const AwsDraftVersionPage: React.FC = () => {

    const {
        convertTopLevelKeysToSnakeCase
    } = React.useContext(FormattingContext);

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const {
        handleLoadDraftVersion,

        accounts,

        handleChangeTab,

        toggleSidebar,

        isSidebarOpen, 

        handlePageRefresh
    } = React.useContext(AwsHandleContext);

    const {
        handleTofuCmd
    } = React.useContext(TofuExecutorContext);

    const {
        loadStsTokensFetchApi,
        loadDraftVersionFetchApi,
        draftDeleteFetchApi
    } = React.useContext(ApiContext);

    const { 
        logVisible,
        
        handleCloseLogViewer
    } = React.useContext(EmitterContext);

    const { 
        isLoading,
        setIsLoading
    } = React.useContext(LoadingContext);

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

        filteredDraftItems
    } = React.useContext(SearchContext);

    const { 
        authEmail,
        authUserIndexRef,

        tokens,

        selectedAccount,
        setSelectedAccount,

        selectedRegion,
        setSelectedRegion,

        tab,

        regions,

        draftVersion,
        setDraftVersion
    } = React.useContext(GlobalContext);

    const [showJson, setShowJson]                   = React.useState<boolean | null>(null);
    const [draftVersionJson, setDraftVersionJson]   = React.useState<Record<string, any>[] | null>(null);
    const [openPayloadStates, setOpenPayloadStates] = React.useState(draftVersionJson ? draftVersionJson.map(() => false) : []);
    const [payloadAllOpen, setPayloadAllOpen]       = React.useState(false);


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
    }, [draftVersion, tab, searchTerm]);

    const handleDraftDelete = async (resourceSaveName: string) => {

        setIsLoading(true);

        const accountId = selectedAccount.split(',')[0];
        const regionCode = selectedRegion.split(' ')[0];

        if (
            selectedAccount === '----선택하세요----' ||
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

        const handleConfirm = async (closeToast: () => void) => {
            try {
                if (authUserIndexRef.current !== null) {
                    await draftDeleteFetchApi(
                        matchedToken,
                        regionCode,
                        authUserIndexRef.current,
                        tab,
                        resourceSaveName
                    );

                    setDraftVersion({});
                    await loadDraftVersionFetchApi(
                        matchedToken,
                        regionCode,
                        authUserIndexRef.current,
                        tab
                    );
                }
                closeToast();
            } catch (error) {
            }
        };

        toast(({ closeToast }) => (
            <div className="aws-draft-version-page-toast">
                <p className="aws-draft-version-page-message"><strong>[{tab}]</strong>&nbsp;&nbsp;&nbsp;›&nbsp;&nbsp;&nbsp;{resourceSaveName} 버전을 삭제하시겠어요?</p>
                <div className="aws-draft-version-page-buttons">
                    <button 
                        className="aws-draft-version-page-confirm-btn"
                        onClick={() => handleConfirm(closeToast)}
                    >
                        확인
                    </button>
                    <button 
                        className="aws-draft-version-page-cancel-btn"
                        onClick={closeToast}
                    >
                        취소
                    </button>
                </div>
            </div>
        ), {
            ...toastOptions.modal,
            className: 'aws-draft-version-page-toast-wrapper'
        });

        setIsLoading(false);
    };

    const theme = {
        scheme: 'report-style',
        author: 'custom',
        base00: '#ffffff',
        base01: '#f5f5f5',
        base02: '#e0e0e0',
        base03: '#c0c0c0',
        base04: '#909090',
        base05: '#333333',
        base06: '#222222',
        base07: '#111111',
        base08: '#1a237e',
        base09: '#1565c0',
        base0A: '#2e7d32',
        base0B: '#c62828',
        base0C: '#6d4c41',
        base0D: '#455a64',
        base0E: '#5d4037',
        base0F: '#000000'
    };

    const togglePayloadOpen = (index: number) => {
        setOpenPayloadStates((prev) => {
            const newStates = [...prev];
            newStates[index] = !newStates[index];
            return newStates;
        });
    };

    const omitKeys = <T extends object>(obj: T, keysToOmit: string[]): Partial<T> => 
        Object.fromEntries(
            Object.entries(obj).filter(([key]) => !keysToOmit.includes(key))
    ) as Partial<T>;
    
    // console.log("AwsDraftVersionPage 렌더링됨");
    return (
        <div className="aws-draft-version-page-container">

            {/* 사이드바 토글 버튼 */}
            <button 
                className="aws-draft-version-page-sidebar-toggle-button" 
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
                    <div className='aws-draft-version-page-sidebar'>
            
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', margin: '1.5rem 0px 0px 0px' }}>
                            <h3>AWS 설정</h3>
                            <h5 style={{ paddingTop: '6px' }}>[변경 적용하기]</h5>
                            <RefreshIcon
                                style={{ cursor: 'pointer', margin: '8px 0px 0px 4px' }}
                                fontSize="small"
                                onClick={() => handlePageRefresh('draft-version')}
                                titleAccess="새로고침"
                            />
                        </div>

                        {/* 계정 선택 */}
                        <div className="aws-draft-version-page-account-dropdown-group">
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
                        <div className="aws-draft-version-page-region-dropdown-group">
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
                                <div className="aws-draft-version-page-service-dropdown-group">
                                    <label>서비스 선택</label>
                                    <select value={tab} onChange={handleChangeTab}>
                                        <option value="">----선택하세요----</option>
                                        <option value="awsLbListenerRule">ELb Listener Rule</option>
                                    </select>
                                </div>
                            )
                        }

                        {/* 임시 리소스 불러오기 버튼 */}
                        {
                            selectedAccount !== '----선택하세요----' && selectedRegion !== '' && tab !== '' && (
                                <div className='aws-draft-version-page-load-draft-version-group'>
                                    <button 
                                        className='aws-draft-version-page-load-draft-version-button'
                                        style={{ margin: '0px 0px 0px 0px' }}
                                        onClick={() => {
                                            setShowJson(false);
                                            setDraftVersionJson(null);
                                            handleLoadDraftVersion();
                                        }}
                                    >
                                        임시 리소스 불러오기
                                    </button>
                                </div>
                            )
                        }
                    </div>
                )
            }

            {/** 임시 저장 리소스 목록 */}
            <div className="aws-draft-version-page-resource-list-container" style={{ marginLeft: isSidebarOpen ? '340px' : '0' }}>

                {
                    draftVersion && !isLoading && (
                        <>
                            <h2>
                                🔍&nbsp;
                                {
                                    selectedRegion && selectedRegion.includes(' (') ?
                                        `${selectedRegion.split(' (')[1].slice(0, -1)}`
                                        : 
                                        ''
                                }
                                &nbsp;임시 저장 리소스 목록
                            </h2>


                            {/* ⭐ 검색 입력창 */}
                            <div className="aws-draft-version-page-search-box">
                                <div className='aws-draft-version-page-search left'>
                                    <select
                                        id="perDraftVersionPageSelect"
                                        className="aws-draft-version-page-pagination-select"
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
                                <div className='aws-draft-version-page-search center'>
                                    <input
                                        className="aws-draft-version-page-search-content-input"
                                        type="text"
                                        placeholder="🔍 임시 저장 이름 검색..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className='aws-draft-version-page-search right'>
                                    <p  className='aws-draft-version-page-search-resource-count-p'>
                                        (전체: {Object.keys(draftVersion).length || 0})
                                    </p>
                                </div>
                            </div>
                            <table className="aws-draft-version-page-table">
                                <thead>
                                    <tr>
                                        <th>일련 번호</th>
                                        <th>페이로드</th>
                                        <th>임시 저장 이름</th>
                                        <th>생성 시간</th>
                                        <th>플랜</th>
                                        <th>배포</th>
                                        <th>버전 삭제</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        paginate(filteredDraftItems, currentPage, itemsPerPage).length === 0 ?
                                            (
                                                <tr>
                                                     <td colSpan={7} style={{ textAlign: 'center', padding: '10px' }}>
                                                        <strong>데이터가 없습니다.</strong>
                                                    </td>
                                                </tr>
                                            )
                                            :
                                            (
                                                paginate(filteredDraftItems, currentPage, itemsPerPage).map(([resourceSaveName, items], index) => (
                                                    <tr key={index}>
                                                        <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>
                                                        <td>
                                                            <DescriptionIcon
                                                                style={{ cursor: 'pointer', margin: '8px 0px 0px 4px' }}
                                                                color="action"
                                                                fontSize="small"
                                                                onClick={() => {
                                                                    setPayloadAllOpen(false);
                                                                    setOpenPayloadStates(draftVersionJson ? draftVersionJson.map(() => false) : []);
                                                                    setDraftVersionJson(items);
                                                                    setShowJson(true);
                                                                }}
                                                                titleAccess="데이터 구조"
                                                            />
                                                        </td>
                                                        <td>{resourceSaveName}</td>
                                                        <td>
                                                            {
                                                                new Date(items[0]?.createdAt).toLocaleString(undefined, {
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
                                                                className="aws-draft-version-page-plan-btn"
                                                                onClick={() => { handleTofuCmd(items, 'plan', resourceSaveName); }}
                                                            >
                                                                테스트
                                                            </button>
                                                        </td>
                                                        <td>
                                                            <button 
                                                                className="aws-draft-version-page-cmd-btn"
                                                                onClick={() => { handleTofuCmd(items, 'apply', resourceSaveName); }}
                                                            >
                                                                적용
                                                            </button>
                                                        </td>
                                                        <td>
                                                            <button
                                                                className="aws-draft-version-page-delete-btn"
                                                                onClick={() => { handleDraftDelete(resourceSaveName); }}
                                                            >
                                                                삭제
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
                                filteredDraftItems.length > itemsPerPage && (
                                    <div className="aws-draft-version-page-pagination">
                                        <button 
                                            disabled={currentPage === 1}
                                            onClick={() => setCurrentPage(prev => prev - 1)}
                                        >
                                            ◀ 이전
                                        </button>
                                        <span style={{ margin: '0 10px' }}>{currentPage}</span>
                                        <button 
                                            disabled={ !tab || currentPage >= Math.ceil((filteredDraftItems.length) / itemsPerPage) }
                                            onClick={() => setCurrentPage(prev => prev + 1)}
                                        >
                                            다음 ▶
                                        </button>
                                    </div>
                                )
                            }

                            {/* 🔽 임시 저장 리소스 json 상세 정보 UI */}
                            {
                                showJson === true && Array.isArray(draftVersionJson) && draftVersionJson.length > 0 && (

                                    <div className="aws-draft-version-page-resource-detail-json-box">

                                        {/** 헤더 */}
                                        <div className="aws-draft-version-page-resource-detail-json-header-box">
                                            <div className='aws-draft-version-page-resource-detail-json-header left' >
                                                <button 
                                                    className='aws-draft-version-page-resource-detail-json-header-close-all-btn'
                                                    style={{ margin: '16px 0px 0px 16px' }}
                                                    onClick={() => {
                                                        const next = !payloadAllOpen;
                                                        setPayloadAllOpen(next);
                                                        setOpenPayloadStates(draftVersionJson.map(() => next));
                                                    }}
                                                >
                                                    {!payloadAllOpen ? '전부 펼치기' : '전부 닫기'}
                                                </button>
                                            </div>
                                            <div className='aws-draft-version-page-resource-detail-json-header center'>
                                                <h3>임시 저장 리소스 JSON 상세 정보</h3>
                                            </div>
                                            <div className='aws-draft-version-page-resource-detail-json-header right'>
                                                <p className='aws-draft-version-page-resource-detail-json-header-draft-version-count-p'>
                                                    (전체: {draftVersionJson?.length || 0})
                                                </p>
                                                <button
                                                    className='aws-draft-version-page-resource-detail-json-header-close-btn'
                                                    style={{ margin: '16px 16px 0px 0px' }}
                                                    onClick={() => { 
                                                        setShowJson(false);
                                                        setDraftVersionJson(null);
                                                    }}
                                                >
                                                    페이로드 닫기
                                                </button>
                                            </div>
                                        </div>

                                        {/** 페이로드 */}
                                        <div className='aws-draft-version-page-resource-detail-json-payload-box'>
                                            <div className='aws-draft-version-page-resource-detail-json-payload-tree'>
                                                {
                                                    draftVersionJson.map((item, idx) => (
                                                        <div key={idx} className='aws-draft-version-page-resource-detail-json-payload-wrapper'>    
                                                            <div 
                                                                className='aws-draft-version-page-resource-detail-json-payload-toggle' 
                                                                style={{ fontWeight: openPayloadStates[idx] ? 'bold' : '500' }}
                                                                onClick={() => togglePayloadOpen(idx)}
                                                                title="토글">
                                                                    {item.tags?.Name || '이름 없음'}&nbsp;&nbsp;&nbsp;&nbsp;{`(${item.id})`}
                                                                    {
                                                                        openPayloadStates[idx] ? 
                                                                            <ArrowDropDown fontSize="medium" style={{ paddingTop: '2px' }} />
                                                                            :
                                                                            <ArrowRight fontSize="medium" style={{ paddingTop: '2px' }} />
                                                                    }
                                                            </div>
                                                            {
                                                                openPayloadStates[idx] && (
                                                                    <div style={{ padding: '3px 0px 0px 25px' }}>
                                                                        {
                                                                            // start
                                                                            tab === 'awsLbListenerRule' && (
                                                                                <JSONTree
                                                                                    data={omitKeys(convertTopLevelKeysToSnakeCase(item), [
                                                                                        'pk',
                                                                                        'tenant_id',
                                                                                        'resource_save_name',
                                                                                        'account_id',
                                                                                        'region',
                                                                                        'id',
                                                                                        'name',
                                                                                        'created_at',
                                                                                        'updated_at',
                                                                                        'version',

                                                                                        'rule_arn',
                                                                                        'listener_port',
                                                                                        'listener_protocol'
                                                                                    ])}
                                                                                    theme={theme}
                                                                                    invertTheme={false}
                                                                                    hideRoot={true}
                                                                                />
                                                                            )
                                                                        }
                                                                        
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    ))
                                                }
                                            </div>
                                        </div>
                                    </div>
                                )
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
    );
};

export default AwsDraftVersionPage;
