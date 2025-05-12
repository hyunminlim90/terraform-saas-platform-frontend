import React from 'react';
import { toast } from 'react-toastify';
import { Tooltip } from 'react-tooltip';

import '../css/aws-resource-update-page.css';

import { AwsHandleContext } from '../context/AwsHandleContext';
import { LoadingContext } from '../context/LoadingContext';
import { ApiContext } from '../context/ApiContext';
import { FormValidationContext } from '../context/FormValidationContext';
import { AwsPaginationContext } from '../context/AwsPaginationContext';
import { SearchContext } from '../context/SearchContext';
import { AwsColumnContext } from '../context/AwsColumnContext';
import { GlobalContext } from '../context/GlobalContext';

import AwsLbListenerRuleRows from '../component/AwsLbListenerRuleRows';

const AwsResourceUpdatePage: React.FC = () => {

    const {
        handleLoadResource,

        accounts,

        handleColumnCopy,

        handleChangeTab,

        toggleSidebar,

        isSidebarOpen
    } = React.useContext(AwsHandleContext);

    const {
        setIsLoading
    } = React.useContext(LoadingContext);

    const {
        loadStsTokensFetchApi,
        saveResourceFetchApi
    } = React.useContext(ApiContext);

    const {
        xssSafeInput
    } = React.useContext(FormValidationContext);

    const {
        currentPage,
        setCurrentPage,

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
        authUserIndexRef,
        
        resource,

        selectedAccount,
        setSelectedAccount,

        selectedRegion,
        setSelectedRegion,

        tab,

        regions,

        tokens,

        showSaveModal,
        setShowSaveModal,

        resourceSaveName,
        setResourceSaveName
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

    const itemsPerPage = 5;

    const handleSaveResource = async () => {

        setIsLoading(true);

        if (!resourceSaveName.trim()) {
            toast.error("저장할 이름을 입력해주세요.");
            return;
        }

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
        
        if (authUserIndexRef.current !== null) {
            await saveResourceFetchApi(
                matchedToken,
                regionCode,
                authUserIndexRef.current,
                tab,
                resourceSaveName,
                resource
            );
        }

        setIsLoading(false);
    };

    const handleSaveNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const original = e.target.value;
        const safe = xssSafeInput(original);
    
        let filtered = safe;
    
        if (/[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(filtered)) {
            toast.error('저장할 이름에는 한글을 입력할 수 없습니다.');
        }
    
        if (/\s/.test(filtered)) {
            toast.error('저장할 이름에는 공백을 입력할 수 없습니다.');
        }
    
        filtered = filtered.replace(/[ㄱ-ㅎㅏ-ㅣ가-힣]/g, '').replace(/\s/g, '');
    
        if (/@/.test(filtered)) {
            toast.error('저장할 이름에는 @를 입력할 수 없습니다.');
            filtered = filtered.replace(/@/g, '');
        }
    
        const invalidChars = /[^a-zA-Z0-9._-]/g;
        if (invalidChars.test(filtered)) {
            toast.error('저장할 이름에는 영문, 숫자, 특수문자(._-)만 입력 가능합니다.');
        }
    
        filtered = filtered.replace(invalidChars, '');

        if (filtered.length > 40) {
            toast.error('파일 이름은 40자 이하로 입력해주세요.');
            return;
        }
    
        setResourceSaveName(filtered);
    };

    React.useEffect(() => {
        console.log(resource);
    }, [resource]);

    console.log("AwsResourceUpdatePage 렌더링됨");
    return (
        <div className="aws-resource-update-page-container">

            {/* 사이드바 토글 버튼 */}
            <button 
                className="aws-resource-update-page-sidebar-toggle-button" 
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
                    <div className='aws-resource-update-page-sidebar'>
            
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <h3>AWS 설정</h3>
                            <h5 style={{ paddingTop: '6px' }}>[수정하기]</h5>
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
                            <div className='aws-resource-update-page-search left' />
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
                                <button
                                    className="aws-resource-update-page-save-button"
                                    onClick={() => setShowSaveModal(true)}
                                >
                                    💾 리소스 임시 저장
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
                showSaveModal && (
                    <div className="aws-resource-update-page-modal-overlay">
                        <div className="aws-resource-update-page-save-name-modal-wrapper">
                            <p className="aws-resource-update-page-save-name-message">저장할 이름을 입력하세요</p>
                            <input
                                type="text"
                                className="aws-resource-update-page-save-name-input"
                                value={resourceSaveName}
                                onChange={handleSaveNameChange}
                                placeholder="예: my-aws-resource-task-v1"
                            />
                            <div className="aws-resource-update-page-save-name-buttons">
                                <button
                                    className="aws-resource-update-page-save-name-cancel-btn"
                                    onClick={() => setShowSaveModal(false)}
                                >
                                    취소
                                </button>
                                <button
                                    className="aws-resource-update-page-save-name-confirm-btn"
                                    onClick={handleSaveResource}
                                >
                                    저장
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }

            </div>
        </div>
    );
};

export default AwsResourceUpdatePage;
