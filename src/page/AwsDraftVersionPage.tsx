import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import { toast } from 'react-toastify';
import { AnimatePresence } from 'framer-motion';
import { JSONTree } from 'react-json-tree';
import DescriptionIcon from '@mui/icons-material/Description';
import ArrowDropDown from '@mui/icons-material/ArrowDropDown';
import ArrowRight from '@mui/icons-material/ArrowRight';

import '../css/aws-draft-version-page.css';
import '../css/aws-resource-update-page.css';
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
import { JsonContext } from '../context/JsonContext';
import { AwsResourceFormSliderContext } from '../context/AwsResourceFormSliderContext';

import LogViewer from '../component/LogViewer';
import Sidebar from '../component/Sidebar';
import DuplicateDraftToTargetModal from '../component/DuplicateDraftToTargetModal';

const AwsDraftVersionPage: React.FC = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const {
        setDraftConfigItems
    } = React.useContext(AwsResourceFormSliderContext);

    const {
        showJson,
        setShowJson,

        draftVersionJson,
        setDraftVersionJson
    } = React.useContext(JsonContext);

    const {
        // convertTopLevelKeysToSnakeCase
    } = React.useContext(FormattingContext);

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const {
        isSidebarOpen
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

        selectedRegion,
        
        tab,

        draftVersion,
        setDraftVersion,

        showSaveModal,
        setShowSaveModal
    } = React.useContext(GlobalContext);

    const [openPayloadStates, setOpenPayloadStates] = React.useState(draftVersionJson ? draftVersionJson.map(() => false) : []);
    const [payloadAllOpen, setPayloadAllOpen]       = React.useState(false);

    React.useEffect(() => {
        loadStsTokensFetchApi(
            'java.opentofu.click:443',
            '/api/v1/request/aws-accounts',
            authEmail
        );
    }, []);

    React.useEffect(() => {
        if (location.pathname === '/aws/draft/version') {
            setDraftConfigItems([]);
        }
    }, [location.pathname]);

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
                <p className="aws-draft-version-page-message"><strong>[{tab}]</strong>&nbsp;&nbsp;&nbsp;›&nbsp;&nbsp;&nbsp;{resourceSaveName} will be deleted. Would you like to proceed?</p>
                <div className="aws-draft-version-page-buttons">
                    <button 
                        className="aws-draft-version-page-confirm-btn"
                        onClick={() => handleConfirm(closeToast)}
                    >
                        Confirm
                    </button>
                    <button 
                        className="aws-draft-version-page-cancel-btn"
                        onClick={closeToast}
                    >
                        Cancel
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
    
    /** Output the JSON payload */

    React.useEffect(() => {
        draftVersionJson?.map((item, idx) => {
            const result = omitKeys(item, []);
            // console.log("JSON payload: ", result);
    
            return result;
        });
    }, [draftVersionJson]);

    // console.log("AwsDraftVersionPage 렌더링됨");
    return (
        <div className="aws-draft-version-page-container">

            <Sidebar page={'draft-version'} />
            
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
                                &nbsp;Draft Resource Records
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
                                        <option value={5}>5 items</option>
                                        <option value={10}>10 items</option>
                                        <option value={25}>25 items</option>
                                        <option value={50}>50 items</option>
                                        <option value={100}>100 items</option>
                                    </select>
                                </div>
                                <div className='aws-draft-version-page-search center'>
                                    <input
                                        className="aws-draft-version-page-search-content-input"
                                        type="text"
                                        placeholder="🔍 Draft Version Search..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className='aws-draft-version-page-search right'>
                                    <p  className='aws-draft-version-page-search-resource-count-p'>
                                        (Total: {Object.keys(draftVersion ?? {}).length || 0})
                                    </p>
                                    <button
                                        className="aws-resource-update-page-save-button"
                                        style={{ marginRight: '16px' }}
                                        onClick={() => { setShowSaveModal(true); }}
                                    >
                                        💾 &nbsp;&nbsp;Duplicate Draft to Target
                                    </button>
                                </div>
                            </div>
                            <table className="aws-draft-version-page-table">
                                <thead>
                                    <tr>
                                        <th>Serial Number</th>
                                        <th>Payload</th>
                                        <th>Draft Name</th>
                                        <th>Created At</th>
                                        <th>Plan</th>
                                        <th>Deploy</th>
                                        <th>Delete Draft</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        paginate(filteredDraftItems, currentPage, itemsPerPage).length === 0 ?
                                            (
                                                <tr>
                                                     <td colSpan={7} style={{ textAlign: 'center', padding: '10px' }}>
                                                        <strong>No data available.</strong>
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
                                                        <td 
                                                            data-tooltip-id="td-edit-tooltip"
                                                            data-tooltip-content="Click here to reconfigure settings"
                                                            style={{ cursor: 'pointer' }}
                                                            onClick={() => { 
                                                                setDraftConfigItems(items);
                                                                navigate("/aws/resource/update"); 
                                                            }}
                                                        >
                                                            {resourceSaveName}
                                                        </td>
                                                        <td>
                                                            {
                                                                new Date(items[0]?.created_at).toLocaleString(undefined, {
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
                                                                Plan
                                                            </button>
                                                        </td>
                                                        <td>
                                                            <button 
                                                                className="aws-draft-version-page-cmd-btn"
                                                                onClick={() => { handleTofuCmd(items, 'apply', resourceSaveName); }}
                                                            >
                                                                Apply
                                                            </button>
                                                        </td>
                                                        <td>
                                                            <button
                                                                className="aws-draft-version-page-delete-btn"
                                                                onClick={() => { handleDraftDelete(resourceSaveName); }}
                                                            >
                                                                Delete
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            )
                                    }
                                </tbody>
                            </table>
                            <Tooltip id="td-edit-tooltip" delayShow={0} />
                            
                            {/* 🔽 페이지네이션 UI */}
                            {
                                filteredDraftItems.length > itemsPerPage && (
                                    <div className="aws-draft-version-page-pagination">
                                        <button 
                                            disabled={currentPage === 1}
                                            onClick={() => setCurrentPage(prev => prev - 1)}
                                        >
                                            ◀ Prev
                                        </button>
                                        <span style={{ margin: '0 10px' }}>{currentPage}</span>
                                        <button 
                                            disabled={ !tab || currentPage >= Math.ceil((filteredDraftItems.length) / itemsPerPage) }
                                            onClick={() => setCurrentPage(prev => prev + 1)}
                                        >
                                            Next ▶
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
                                                    style={{ margin: '16px 0px 0px 16px', borderRadius: "4px" }}
                                                    onClick={() => {
                                                        const next = !payloadAllOpen;
                                                        setPayloadAllOpen(next);
                                                        setOpenPayloadStates(draftVersionJson.map(() => next));
                                                    }}
                                                >
                                                    {!payloadAllOpen ? 'Expand All' : 'Collapse All'}
                                                </button>
                                            </div>
                                            <div className='aws-draft-version-page-resource-detail-json-header center'>
                                                <h3>JSON Payload Details</h3>
                                            </div>
                                            <div className='aws-draft-version-page-resource-detail-json-header right'>
                                                <p className='aws-draft-version-page-resource-detail-json-header-draft-version-count-p'>
                                                    (Total: {draftVersionJson?.length || 0})
                                                </p>
                                                <button
                                                    className='aws-draft-version-page-resource-detail-json-header-close-btn'
                                                    style={{ margin: '16px 16px 0px 0px', borderRadius: "4px" }}
                                                    onClick={() => { 
                                                        setShowJson(false);
                                                        setDraftVersionJson(null);
                                                    }}
                                                >
                                                    Close Payload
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
                                                                    {item.tags?.Name || 'Unnamed'}&nbsp;&nbsp;&nbsp;&nbsp;{
                                                                        `(${

                                                                            /** The section where the ID parameter changes depending on the selected tab */

                                                                            tab === 'awsVpc' ? item.vpc_id
                                                                            :
                                                                            tab === 'awsSubnet' ? item.subnet_id
                                                                            :
                                                                            tab === 'awsRoute' ? item.route_id
                                                                            :
                                                                            tab === 'awsNatGateway' ? item.nat_gateway_id
                                                                            :
                                                                            tab === 'awsEc2TransitGateway' ? item.ec2_transit_gateway_id
                                                                            :
                                                                            tab === 'awsEc2TransitGatewayVpcAttachment' ? item.ec2_transit_gateway_vpc_attachment_id
                                                                            :
                                                                            tab === 'awsVpnConnection' ? item.vpn_connection_id
                                                                            :
                                                                            tab === 'awsVpcEndpoint' ? item.vpc_endpoint_id
                                                                            :
                                                                            tab === 'awsSecurityGroupRule' ? item.security_group_rule_id
                                                                            :
                                                                            tab === 'awsGlobalacceleratorAccelerator' ? item.globalaccelerator_accelerator_id
                                                                            :
                                                                            tab === 'awsGlobalacceleratorEndpointGroup' ? item.globalaccelerator_endpoint_group_id
                                                                            :
                                                                            tab === 'awsRouteTable' ? item.route_table_id
                                                                            :
                                                                            tab === 'awsVpcPeeringConnection' ? item.vpc_peering_connection_id
                                                                            :
                                                                            tab === 'awsEip' ? item.eip_id
                                                                            :
                                                                            tab === 'awsVpcIpamPool' ? item.vpc_ipam_pool_id
                                                                            :
                                                                            tab === 'awsSecurityGroup' ? item.security_group_id
                                                                            :
                                                                            tab === 'awsS3Bucket' ? item.s3_bucket_id
                                                                            :
                                                                            tab === 'awsEc2ManagedPrefixList' ? item.ec2_managed_prefix_list_id
                                                                            :
                                                                            tab === 'awsInstance' ? item.instance_id
                                                                            :
                                                                            tab === 'awsInternetGateway' ? item.internet_gateway_id
                                                                            :
                                                                            tab === 'awsRouteTableAssociation' ? item.route_table_association_id
                                                                            :
                                                                            ''
                                                                        })`
                                                                    }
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

                                                                        <JSONTree
                                                                            data={omitKeys(item, [
                                                                                'pk',
                                                                                'tenant_id',
                                                                                'resource_save_name',
                                                                                'account_id',
                                                                                'region',
                                                                                'id',
                                                                                'name',
                                                                                'module_name',
                                                                                'created_at',
                                                                                'updated_at',
                                                                                'version',
                                                                                
                                                                                /** Parameters that do not need to be exposed to the user */
                                                                                
                                                                                ...(
                                                                                    tab === 'awsVpc' ? [
                                                                                        'vpc_id'
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsSubnet' ? [
                                                                                        'subnet_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsRoute' ? [
                                                                                        'route_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsNatGateway' ? [
                                                                                        'nat_gateway_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsEc2TransitGateway' ? [
                                                                                        'ec2_transit_gateway_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsEc2TransitGatewayVpcAttachment' ? [
                                                                                        'ec2_transit_gateway_vpc_attachment_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsVpnConnection' ? [
                                                                                        'vpn_connection_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsVpcEndpoint' ? [
                                                                                        'vpc_endpoint_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsSecurityGroupRule' ? [
                                                                                        'security_group_rule_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsGlobalacceleratorAccelerator' ? [
                                                                                        'globalaccelerator_accelerator_id',
                                                                                        'globalaccelerator_accelerator_arn',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsGlobalacceleratorEndpointGroup' ? [
                                                                                        'globalaccelerator_endpoint_group_id',
                                                                                        'globalaccelerator_endpoint_group_arn',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsRouteTable' ? [
                                                                                        'route_table_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsVpcPeeringConnection' ? [
                                                                                        'vpc_peering_connection_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsEip' ? [
                                                                                        'eip_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsVpcIpamPool' ? [
                                                                                        'vpc_ipam_pool_id',
                                                                                        'vpc_ipam_pool_arn'
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsSecurityGroup' ? [
                                                                                        'security_group_id',
                                                                                        'security_group_arn',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsS3Bucket' ? [
                                                                                        's3_bucket_id',
                                                                                        's3_bucket_arn'
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsEc2ManagedPrefixList' ? [
                                                                                        'ec2_managed_prefix_list_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsInstance' ? [
                                                                                        'instance_id',
                                                                                        'instance_arn'
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsInternetGateway' ? [
                                                                                        'internet_gateway_id',
                                                                                    ]
                                                                                    :
                                                                                    tab === 'awsRouteTableAssociation' ? [
                                                                                        'route_table_association_id',
                                                                                    ]
                                                                                    :
                                                                                    []
                                                                                )
                                                                            ])}
                                                                            theme={theme}
                                                                            invertTheme={false}
                                                                            hideRoot={true}
                                                                        />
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

                {/** 임시 버전 대상 복제 버튼 모달 */}
                {
                    showSaveModal && !logVisible && (
                        <DuplicateDraftToTargetModal />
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
