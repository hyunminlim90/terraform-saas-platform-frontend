import React from 'react';
import { toast } from 'react-toastify';

import '../css/aws-draft-version-page.css';

import { ApiContext } from '../context/ApiContext';
import { AwsHandleContext } from '../context/AwsHandleContext';
import { LoadingContext } from '../context/LoadingContext';
import { GlobalContext } from '../context/GlobalContext';

const AwsDraftVersionPage: React.FC = () => {

    const {
        handleLoadDraftVersion,

        accounts,

        handleChangeTab,

        toggleSidebar,

        isSidebarOpen,

        hasClickedLoadDraft
    } = React.useContext(AwsHandleContext);

    const {
        loadStsTokensFetchApi
    } = React.useContext(ApiContext);

    const { 
        isLoading
    } = React.useContext(LoadingContext);

    const { 
        authEmail,

        selectedAccount,
        setSelectedAccount,

        selectedRegion,
        setSelectedRegion,

        tab,

        regions,

        draftVersion
    } = React.useContext(GlobalContext);

    React.useEffect(() => {
        loadStsTokensFetchApi(
            'java-sts.opentofu.click:2443',
            '/api/v1/request/aws-accounts',
            authEmail
        );
    }, []);

    return (
        <div className="aws-draft-version-page-container">

            {/* 사이드바 토글 버튼 */}
            <button 
                className="aws-draft-version-page-sidebar-toggle-button" 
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
                    <div className='aws-draft-version-page-sidebar'>
            
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <h3>AWS 설정</h3>
                            <h5 style={{ paddingTop: '6px' }}>[변경 적용하기]</h5>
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
                                <div style={{ marginTop: '20px' }}>
                                    <button onClick={handleLoadDraftVersion}>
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
                    isLoading ? null : (

                        !hasClickedLoadDraft ? 
                        (<p className='aws-draft-version-page-empty-p-guide'>임시 저장된 리소스 목록을 불러오려면 계정, 리전, 서비스를 먼저 선택해주세요.</p>) 
                        :
                        (
                            Object.keys(draftVersion).length === 0 ?
                                (
                                    <p className='aws-draft-version-page-empty-p'>저장된 임시 리소스 목록이 없습니다.</p>
                                ) 
                                :
                                (
                                    <>
                                        <h2>🔍 임시 저장 리소스 목록</h2>














                                        {/* ⭐ 검색 입력창 */}
                                        <div className="aws-draft-version-page-search-box">
                                            <input
                                                className="aws-draft-version-page-search-content-input"
                                                type="text"
                                                placeholder="🔍 임시 저장 이름 검색..."
                                                // value={resourceSearchTerm}
                                                // onChange={(e) => setResourceSearchTerm(e.target.value)}
                                            />
                                        </div>





























                                        <table className="aws-draft-version-page-table">
                                            <thead>
                                                <tr>
                                                    <th>일련 번호</th>
                                                    <th>임시 저장 이름</th>
                                                    <th>생성 시간</th>
                                                    <th>플랜</th>
                                                    <th>배포</th>
                                                    <th></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                            {
                                                Object.entries(draftVersion).map(([resourceSaveName, items], index) =>
                                                        <tr key={index}>
                                                            <td>{String(index + 1).padStart(3, '0')}</td>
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
                                                                    className="aws-draft-version-page-delete-btn"
                                                                    // onClick={() => {handleDelete(item.accountId);}}
                                                                >
                                                                    테스트
                                                                </button>
                                                            </td>
                                                            <td>
                                                                <button 
                                                                    className="aws-draft-version-page-delete-btn"
                                                                    // onClick={() => {handleDelete(item.accountId);}}
                                                                >
                                                                    적용
                                                                </button>
                                                            </td>
                                                            <td>
                                                                <button 
                                                                    className="aws-draft-version-page-delete-btn"
                                                                    // onClick={() => {handleDelete(item.accountId);}}
                                                                >
                                                                    삭제
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    )}
                                            </tbody>
                                        </table>
                                        
        
                                        <div className="aws-draft-version-page-validate-all-btn-container">
                                            <button 
                                                // onClick={handleValidateAll} 
                                                className="aws-draft-version-page-validate-all-btn"
                                            >
                                                전체 임시 리소스 삭제
                                            </button>
                                        </div>
                                    </>
                                )
                        )
                    )
                }
            </div>

























        </div>
    );
};

export default AwsDraftVersionPage;
