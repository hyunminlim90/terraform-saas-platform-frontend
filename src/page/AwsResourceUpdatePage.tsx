import React from 'react';
import { Tooltip } from 'react-tooltip';

import '../css/aws-resource-update-page.css';

import { AwsInlineEditingContext } from '../context/AwsInlineEditingContext';
import { AwsHandleContext } from '../context/AwsHandleContext';
import { ApiContext } from '../context/ApiContext';
import { AwsPaginationContext } from '../context/AwsPaginationContext';
import { AwsColumnContext } from '../context/AwsColumnContext';
import { GlobalContext } from '../context/GlobalContext';

const AwsResourceUpdatePage: React.FC = () => {

    const {
        editableTd,

        handleInlineEdit
    } = React.useContext(AwsInlineEditingContext);

    const {
        handleLoadResource,

        accounts,

        filteredResourceItems,

        handleColumnCopy,

        handleChangeTab,

        toggleSidebar,

        isSidebarOpen,

        resourceSearchTerm,
        setResourceSearchTerm
    } = React.useContext(AwsHandleContext);

    const {
        loadStsTokensFetchApi
    } = React.useContext(ApiContext);

    const {
        currentPage,
        setCurrentPage,

        paginate
    } = React.useContext(AwsPaginationContext);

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

        regions
    } = React.useContext(GlobalContext);

    React.useEffect(() => {
        loadStsTokensFetchApi(
            'java-sts.opentofu.click:2443',
            '/api/v1/request/aws-accounts',
            authEmail
        );
    }, []);

    React.useEffect(() => {
        setCurrentPage(1);
    }, [tab]);

    const itemsPerPage = 5;

    // [delete me]
    React.useEffect(() => {
        console.log(resource);
    }, [resource]);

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

                        <h2>📄&nbsp;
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
                            <input
                                type="text"
                                placeholder="🔍 태그 검색..."
                                value={resourceSearchTerm}
                                onChange={(e) => setResourceSearchTerm(e.target.value)}
                                className="aws-resource-update-page-search-content-input"
                            />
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
                                                paginate(filteredResourceItems, currentPage, itemsPerPage).map(
                                                    (rule, index) => (
                                                        <tr key={index}>
                                                            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'tags.Name',
                                                                    rule.tags?.Name || '',
                                                                    (updatedName: string) => {
                                                                        handleInlineEdit(rule, 'tags', { ...rule.tags, Name: updatedName });
                                                                    }
                                                                )
                                                            }






                                                            

                                                            <td>{rule.listener_arn || ''}</td>
                                                            <td>{rule.priority || ''}</td>
                                                            <td>{rule.type?.join(', ') || ''}</td>
                                                            <td>{rule.order?.join(', ') || ''}</td>
                                                            <td>{rule.target_group_arn || []}</td>
                                                            <td>{rule.cognito_authentication_request_extra_params?.join(', ') || ''}</td>
                                                            <td>{rule.cognito_on_unauthenticated_request || ''}</td>
                                                            <td>{rule.cognito_scope || ''}</td>
                                                            <td>{rule.cognito_session_cookie_name || ''}</td>
                                                            <td>{rule.cognito_session_timeout || ''}</td>
                                                            <td>{rule.user_pool_arn || ''}</td>
                                                            <td>{rule.user_pool_client_id || ''}</td>
                                                            <td>{rule.user_pool_domain || ''}</td>
                                                            <td>{rule.oidc_authentication_request_extra_params?.join(', ') || ''}</td>
                                                            <td>{rule.authorization_endpoint || ''}</td>
                                                            <td>{rule.client_id || ''}</td>
                                                            <td>{rule.client_secret || ''}</td>
                                                            <td>{rule.issuer || ''}</td>
                                                            <td>{rule.oidc_on_unauthenticated_request || ''}</td>
                                                            <td>{rule.oidc_scope || ''}</td>
                                                            <td>{rule.oidc_session_cookie_name || ''}</td>
                                                            <td>{rule.oidc_session_timeout || ''}</td>
                                                            <td>{rule.token_endpoint || ''}</td>
                                                            <td>{rule.user_info_endpoint || ''}</td>
                                                            <td>{rule.content_type || ''}</td>
                                                            <td>{rule.message_body || ''}</td>
                                                            <td>{rule.fixed_status_code || ''}</td>
                                                            <td>{rule.duration || ''}</td>
                                                            <td>{rule.enabled? 'true' : 'false'}</td>
                                                            <td dangerouslySetInnerHTML={{ __html: rule.arn?.join(' <br/>') || '' }}></td>
                                                            <td>{rule.weight?.join(', ') || ''}</td>
                                                            <td>{rule.host || ''}</td>
                                                            <td>{rule.path || ''}</td>
                                                            <td>{rule.port || ''}</td>
                                                            <td>{rule.protocol || ''}</td>
                                                            <td>{rule.query || ''}</td>
                                                            <td>{rule.redirect_status_code || ''}</td>
                                                            <td>{rule.host_header?.join(', ') || ''}</td>
                                                            <td>{rule.http_header_name || ''}</td>
                                                            <td>{rule.http_header?.join(', ') || ''}</td>
                                                            <td>{rule.http_request_method?.join(', ') || ''}</td>
                                                            <td>{rule.path_pattern?.join(', ') || ''}</td>
                                                            <td>{rule.query_string?.join(', ') || ''}</td>
                                                            <td>{rule.source_ip?.join(', ') || ''}</td>
                                                            <td>
                                                                {
                                                                    rule.tags?
                                                                        Object.entries(rule.tags)
                                                                            .map(
                                                                                ([key, value]) => {
                                                                                    return `${key}: ${value}`
                                                                                }
                                                                            ).join(', ')
                                                                        :
                                                                        ''
                                                                }
                                                            </td>
                                                        </tr>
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
                )}
             
            </div>
        </div>
    );
};

export default AwsResourceUpdatePage;
