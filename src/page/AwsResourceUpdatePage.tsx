import React from 'react';
import { toast } from 'react-toastify';
import { Tooltip } from 'react-tooltip';

import '../css/aws-resource-update-page.css';

import { AwsInlineEditingContext } from '../context/AwsInlineEditingContext';
import { AwsHandleContext } from '../context/AwsHandleContext';
import { ApiContext } from '../context/ApiContext';
import { FormValidationContext } from '../context/FormValidationContext';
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
        awsLbListenerRuleColumns
    } = React.useContext(AwsColumnContext);

    const { 
        authEmail,
        authUserIndex,
        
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
        setResourceSaveName,

        toBoolean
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

    const handleSaveResource = () => {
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
    
        saveResourceFetchApi(
            matchedToken,
            regionCode,
            authUserIndex,
            tab,
            resourceSaveName,
            resource
        );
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
                                    value={resourceSearchTerm}
                                    onChange={(e) => setResourceSearchTerm(e.target.value)}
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
                                                paginate(filteredResourceItems, currentPage, itemsPerPage).map(
                                                    (rule, index) => (
                                                        <tr key={index}>
                                                            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'tags.Name',
                                                                    rule.tags?.Name || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'tags', { ...rule.tags, Name: updatedValue });
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'listener_arn',
                                                                    rule.listener_arn || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'listener_arn', updatedValue );
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'priority',
                                                                    rule.priority || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'priority', updatedValue );
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'type',
                                                                    rule.type?.join(', ') || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'type', updatedValue.replace(/\s+/g, '').split(','));
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'order',
                                                                    rule.order?.join(', ') || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'order', updatedValue.replace(/\s+/g, '').split(','));
                                                                    },
                                                                    'type:order 형식으로 입력하세요. (예: forward:2, authenticate-cognito:1)'
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'target_group_arn',
                                                                    rule.target_group_arn || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'target_group_arn', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'cognito_authentication_request_extra_params',
                                                                    rule.cognito_authentication_request_extra_params?.join('{{__,__}}') || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'cognito_authentication_request_extra_params', updatedValue.split('{{__,__}}'));
                                                                    },
                                                                    '예: key1{{__:__}}value1{{__,__}}key2{{__:__}}value2'
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'cognito_on_unauthenticated_request',
                                                                    rule.cognito_on_unauthenticated_request || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'cognito_on_unauthenticated_request', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'cognito_scope',
                                                                    rule.cognito_scope || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'cognito_scope', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'cognito_session_cookie_name',
                                                                    rule.cognito_session_cookie_name || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'cognito_session_cookie_name', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'cognito_session_timeout',
                                                                    rule.cognito_session_timeout || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'cognito_session_timeout', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'user_pool_arn',
                                                                    rule.user_pool_arn || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'user_pool_arn', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'user_pool_client_id',
                                                                    rule.user_pool_client_id || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'user_pool_client_id', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'user_pool_domain',
                                                                    rule.user_pool_domain || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'user_pool_domain', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'oidc_authentication_request_extra_params',
                                                                    rule.oidc_authentication_request_extra_params?.join('{{__,__}}') || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'oidc_authentication_request_extra_params', updatedValue.split('{{__,__}}'));
                                                                    },
                                                                    '예: key1{{__:__}}value1{{__,__}}key2{{__:__}}value2'
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'authorization_endpoint',
                                                                    rule.authorization_endpoint || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'authorization_endpoint', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'client_id',
                                                                    rule.client_id || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'client_id', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'client_secret',
                                                                    rule.client_secret || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'client_secret', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'issuer',
                                                                    rule.issuer || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'issuer', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'oidc_on_unauthenticated_request',
                                                                    rule.oidc_on_unauthenticated_request || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'oidc_on_unauthenticated_request', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'oidc_scope',
                                                                    rule.oidc_scope || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'oidc_scope', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'oidc_session_cookie_name',
                                                                    rule.oidc_session_cookie_name || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'oidc_session_cookie_name', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'oidc_session_timeout',
                                                                    rule.oidc_session_timeout || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'oidc_session_timeout', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'token_endpoint',
                                                                    rule.token_endpoint || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'token_endpoint', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'user_info_endpoint',
                                                                    rule.user_info_endpoint || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'user_info_endpoint', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'content_type',
                                                                    rule.content_type || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'content_type', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'message_body',
                                                                    rule.message_body || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'message_body', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'fixed_status_code',
                                                                    rule.fixed_status_code || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'fixed_status_code', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'duration',
                                                                    rule.duration || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'duration', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'enabled',
                                                                    rule.enabled? 'true' : 'false',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'enabled', toBoolean(updatedValue));
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'arn',
                                                                    rule.arn?.join('\n') || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'arn', updatedValue.split('\n').filter(Boolean));
                                                                    },
                                                                    'ARN을 한 줄에 하나씩 입력하세요. (Enter로 줄바꿈)'
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'weight',
                                                                    rule.weight?.join(', ') || '',
                                                                    (updatedValue: string) => {
                                                                        const cleanedValue = updatedValue.endsWith(',') ?
                                                                            updatedValue.slice(0, -1)
                                                                            : 
                                                                            updatedValue
                                                                        handleInlineEdit(rule, 'weight', cleanedValue.replace(/\s+/g, '').split(','));
                                                                    },
                                                                    '입력한 ARN 순서대로 weight 값을 쉼표로 구분해 입력해주세요. (예: 50,30,20)'
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'host',
                                                                    rule.host || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'host', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'path',
                                                                    rule.path || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'path', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'port',
                                                                    rule.port || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'port', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'protocol',
                                                                    rule.protocol || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'protocol', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'query',
                                                                    rule.query || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'query', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'redirect_status_code',
                                                                    rule.redirect_status_code || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'redirect_status_code', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'host_header',
                                                                    rule.host_header?.join(', ') || '',
                                                                    (updatedValue: string) => {
                                                                        const cleanedValue = updatedValue.endsWith(',') ?
                                                                            updatedValue.slice(0, -1)
                                                                            : 
                                                                            updatedValue
                                                                        handleInlineEdit(rule, 'host_header', cleanedValue.replace(/\s+/g, '').split(','));
                                                                    },
                                                                    'host header 값을 쉼표로 구분해 입력해주세요.'
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'http_header_name',
                                                                    rule.http_header_name || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'http_header_name', updatedValue);
                                                                    },
                                                                    ''
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'http_header',
                                                                    rule.http_header?.join(', ') || '',
                                                                    (updatedValue: string) => {
                                                                        const cleanedValue = updatedValue.endsWith(',') ?
                                                                            updatedValue.slice(0, -1)
                                                                            : 
                                                                            updatedValue
                                                                        handleInlineEdit(rule, 'http_header', cleanedValue.replace(/\s+/g, '').split(','));
                                                                    },
                                                                    'http header 값을 쉼표로 구분해 입력해주세요.'
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'http_request_method',
                                                                    rule.http_request_method?.join(', ') || '',
                                                                    (updatedValue: string) => {
                                                                        const cleanedValue = updatedValue.endsWith(',') ?
                                                                            updatedValue.slice(0, -1)
                                                                            : 
                                                                            updatedValue
                                                                        handleInlineEdit(rule, 'http_request_method', cleanedValue.replace(/\s+/g, '').split(','));
                                                                    },
                                                                    'http request method 값을 쉼표로 구분해 입력해주세요.'
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'path_pattern',
                                                                    rule.path_pattern?.join(', ') || '',
                                                                    (updatedValue: string) => {
                                                                        const cleanedValue = updatedValue.endsWith(',') ?
                                                                            updatedValue.slice(0, -1)
                                                                            : 
                                                                            updatedValue
                                                                        handleInlineEdit(rule, 'path_pattern', cleanedValue.replace(/\s+/g, '').split(','));
                                                                    },
                                                                    'path pattern 값을 쉼표로 구분해 입력해주세요.'
                                                                )
                                                            }
                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'query_string',
                                                                    rule.query_string?.join('{{__,__}}') || '',
                                                                    (updatedValue: string) => {
                                                                        handleInlineEdit(rule, 'query_string', updatedValue.split('{{__,__}}'));
                                                                    },
                                                                    '예: key{{__:__}}value{{__,__}}valueOnly'
                                                                )
                                                            }
                                                            




                                                            {
                                                                editableTd(
                                                                    index,
                                                                    'source_ip',
                                                                    rule.source_ip?.join(', ') || '',
                                                                    (updatedValue: string) => {
                                                                        const cleanedValue = updatedValue.endsWith(',') ?
                                                                            updatedValue.slice(0, -1)
                                                                            : 
                                                                            updatedValue
                                                                        handleInlineEdit(rule, 'source_ip', cleanedValue.replace(/\s+/g, '').split(','));
                                                                    },
                                                                    'source ip 값을 쉼표로 구분해 입력해주세요.'
                                                                )
                                                            }

                                                            
                                                            
                                                            
                                                            
                                                            
                                                            
                                                            
                                                            
                                                            
                                                            
                                                            
                                                            
                                                            
                                                            
                                                            
                                                            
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
