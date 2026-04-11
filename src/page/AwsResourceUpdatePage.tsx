import React from 'react';
import { useLocation } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import { snakeCase } from 'lodash';

import '../css/aws-resource-update-page.css';

import { AwsHandleContext } from '../context/AwsHandleContext';
import { ApiContext } from '../context/ApiContext';
import { AwsPaginationContext } from '../context/AwsPaginationContext';
import { SearchContext } from '../context/SearchContext';
import { GlobalContext } from '../context/GlobalContext';
import { AwsResourceFormSliderContext } from '../context/AwsResourceFormSliderContext';

import ResourceSaveModal from '../component/ResourceSaveModal';
import Sidebar from '../component/Sidebar';
import AwsResourceFormSlider from '../component/AwsResourceFormSlider';
import AwsResourceFormHeaderLeft from '../component/AwsResourceFormHeaderLeft';
import AwsResourceFormHeaderCenter from '../component/AwsResourceFormHeaderCenter';
import AwsResourceFormHeaderSearch from '../component/AwsResourceFormHeaderSearch';
import AwsResourceFormHeaderRight from '../component/AwsResourceFormHeaderRight';

/** 업데이트 테이블 컴포넌트 임포트 경로 */

import AwsVpcUpdateTable from '../aws/aws_vpc/AwsVpcUpdateTable';
import AwsSubnetUpdateTable from '../aws/aws_subnet/AwsSubnetUpdateTable';
import AwsRouteUpdateTable from '../aws/aws_route/AwsRouteUpdateTable';
import AwsNatGatewayUpdateTable from '../aws/aws_nat_gateway/AwsNatGatewayUpdateTable';
import AwsEc2TransitGatewayUpdateTable from '../aws/aws_ec2_transit_gateway/AwsEc2TransitGatewayUpdateTable';
import AwsEc2TransitGatewayVpcAttachmentUpdateTable from '../aws/aws_ec2_transit_gateway_vpc_attachment/AwsEc2TransitGatewayVpcAttachmentUpdateTable';
import AwsVpnConnectionUpdateTable from '../aws/aws_vpn_connection/AwsVpnConnectionUpdateTable';
import AwsVpcEndpointUpdateTable from '../aws/aws_vpc_endpoint/AwsVpcEndpointUpdateTable';
import AwsSecurityGroupRuleUpdateTable from '../aws/aws_security_group_rule/AwsSecurityGroupRuleUpdateTable';
import AwsGlobalacceleratorAcceleratorUpdateTable from '../aws/aws_globalaccelerator_accelerator/AwsGlobalacceleratorAcceleratorUpdateTable';
import AwsGlobalacceleratorEndpointGroupUpdateTable from '../aws/aws_globalaccelerator_endpoint_group/AwsGlobalacceleratorEndpointGroupUpdateTable';
import AwsRouteTableUpdateTable from '../aws/aws_route_table/AwsRouteTableUpdateTable';
import AwsVpcPeeringConnectionUpdateTable from '../aws/aws_vpc_peering_connection/AwsVpcPeeringConnectionUpdateTable';
import AwsEipUpdateTable from '../aws/aws_eip/AwsEipUpdateTable';
import AwsVpcIpamPoolUpdateTable from '../aws/aws_vpc_ipam_pool/AwsVpcIpamPoolUpdateTable';
import AwsSecurityGroupUpdateTable from '../aws/aws_security_group/AwsSecurityGroupUpdateTable';
import AwsS3BucketUpdateTable from '../aws/aws_s3_bucket/AwsS3BucketUpdateTable';
import AwsEc2ManagedPrefixListUpdateTable from '../aws/aws_ec2_managed_prefix_list/AwsEc2ManagedPrefixListUpdateTable';
import AwsInstanceUpdateTable from '../aws/aws_instance/AwsInstanceUpdateTable';
import AwsInternetGatewayUpdateTable from '../aws/aws_internet_gateway/AwsInternetGatewayUpdateTable';
import AwsRouteTableAssociationUpdateTable from '../aws/aws_route_table_association/AwsRouteTableAssociationUpdateTable';



const AwsResourceUpdatePage: React.FC = () => {

    const location = useLocation();

    const { 
        renderedFormIds,

        isFormRenderComplete,
        setIsFormRenderComplete,

        viewUpdateMode,
        setViewUpdateMode,

        draftConfigItems,

        terraformOnlyIds
    } = React.useContext(AwsResourceFormSliderContext);

    const { 
        isSidebarOpen
    } = React.useContext(AwsHandleContext);

    const { 
        loadStsTokensFetchApi
    } = React.useContext(ApiContext);

    const {
        currentPage,
        setCurrentPage,

        itemsPerPage,
        setItemsPerPage
    } = React.useContext(AwsPaginationContext);

    const {
        searchTerm,
        setSearchTerm,

        filteredResourceItems
    } = React.useContext(SearchContext);

    const { 
        authEmail,
        
        selectedRegion,
        
        tab,

        resource,
        setResource,

        createFormDataMap,
        setCreateFormDataMap,

        setFormDefaultValuesMap,

        createFormKeys,
        setCreateFormKeys,

        setCurrentFormIndex,

        showSaveModal
    } = React.useContext(GlobalContext);

    React.useEffect(() => {
        loadStsTokensFetchApi(
            'java.opentofu.click:443',
            '/api/v1/request/aws-accounts',
            authEmail
        );
    }, []);

    React.useEffect(() => {
        if (location.pathname === '/aws/resource/update') {
            setResource(null);
            setCreateFormDataMap(null);
            setCreateFormKeys([]);
        }
    }, [location.pathname]);

    React.useEffect(() => {
        if (currentPage !== 1) {
            setCurrentPage(1);
        }
    }, [tab, searchTerm]);

    React.useEffect(() => {
        if (createFormKeys.length === 0) {
            setCurrentFormIndex(0);
        } else {
            setCurrentFormIndex((prev) => Math.max(0, Math.min(prev, createFormKeys.length - 1)));
        }
    }, [createFormKeys, setCurrentFormIndex]);

    React.useEffect(() => {
        if (
            createFormKeys.length > 0 &&
            renderedFormIds.size === createFormKeys.length &&
            !isFormRenderComplete
        ) {
            setIsFormRenderComplete(true);
        }
    }, [renderedFormIds, createFormKeys, isFormRenderComplete]);

    React.useEffect(() => {
        if (viewUpdateMode === "card") {
            const items = resource?.[tab] ?? [];

            const keys: number[] = [];
            const newFormDefaultValuesMap: Record<number, any> = {};

            items.forEach((item: any, i: number) => {
                const key = Date.now() + Math.random();
                keys.push(key);
                newFormDefaultValuesMap[key] = item;
            });

            setCreateFormKeys(keys);
            setFormDefaultValuesMap(newFormDefaultValuesMap);
            setCurrentFormIndex(0);
        }
    }, [resource]);

    React.useEffect(() => {
        if (draftConfigItems.length > 0) {
            setViewUpdateMode?.('card');
            setResource({ [tab]: draftConfigItems });
        }
    }, [draftConfigItems]);

    React.useEffect(() => {
        if (!createFormDataMap) { return; }
        
        const valuesArray = Object.values(createFormDataMap);
        // console.log(valuesArray);
    }, [createFormDataMap]);

    React.useEffect(() => {
        // console.log(resource);
    }, [resource]);

    // console.log("AwsResourceUpdatePage 렌더링됨");
    return (
        <div className="aws-resource-update-page-container">

            <Sidebar page={'update'} setViewUpdateMode={setViewUpdateMode} />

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
                                &nbsp;Resource Information
                            </h2>

                            <AwsResourceFormHeaderSearch />

                            {/* ⭐ 검색 입력창 */}
                            <div className="aws-resource-update-page-search-box">
                                <div className='aws-resource-update-page-search left'>

                                    {
                                        viewUpdateMode === 'table' && (
                                            <>
                                                <select
                                                    id="perUpdatePageSelect"
                                                    className="aws-resource-update-page-pagination-select"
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
                                            </>
                                        )
                                    }
                                    {
                                        viewUpdateMode === 'card' && (
                                            <div style={{ display: 'flex', justifyContent: 'center', width: '100%', gap: '20px' }} >
                                                <AwsResourceFormHeaderLeft />
                                            </div>
                                        )
                                    }

                                </div>

                                <div className='aws-resource-update-page-search center'>
                                    {
                                        viewUpdateMode === 'table' && (
                                            <>
                                                <input
                                                    id='aws-resource-update-page-search-content-input-id'
                                                    className="aws-resource-update-page-search-content-input"
                                                    type="text"
                                                    placeholder="🔍 태그 검색..."
                                                    value={searchTerm}
                                                    onChange={(e) => setSearchTerm(e.target.value)}
                                                />
                                                <p  className='aws-resource-update-page-search-resource-count-p'>
                                                    (전체: {resource?.[tab]?.length || 0})
                                                </p>
                                            </>
                                        )
                                    }
                                    {
                                        viewUpdateMode === 'card' && (
                                            <AwsResourceFormHeaderCenter />
                                        )
                                    }
                                </div>

                                <div className='aws-resource-update-page-search right'>
                                    <AwsResourceFormHeaderRight />
                                </div>
                            </div>

                            {/* 서비스 파라미터 랜더링 */}
                            {

                                tab === 'awsVpc' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">

                                                        {/** 업데이트 테이블 컴포넌트 교체 */}

                                                        <AwsVpcUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (

                                                resource[tab]?.length === 0 ?

                                                        terraformOnlyIds.includes(tab) ? (

                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )

                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsSubnet' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsSubnetUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?

                                                        terraformOnlyIds.includes(tab) ? (

                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )

                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsRoute' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsRouteUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?

                                                        terraformOnlyIds.includes(tab) ? (

                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsNatGateway' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsNatGatewayUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsEc2TransitGateway' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsEc2TransitGatewayUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsEc2TransitGatewayVpcAttachment' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsEc2TransitGatewayVpcAttachmentUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsVpnConnection' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsVpnConnectionUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsVpcEndpoint' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsVpcEndpointUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsSecurityGroupRule' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsSecurityGroupRuleUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsGlobalacceleratorAccelerator' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsGlobalacceleratorAcceleratorUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsGlobalacceleratorEndpointGroup' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsGlobalacceleratorEndpointGroupUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsRouteTable' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsRouteTableUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsVpcPeeringConnection' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsVpcPeeringConnectionUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsEip' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsEipUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsVpcIpamPool' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsVpcIpamPoolUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsSecurityGroup' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsSecurityGroupUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsS3Bucket' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsS3BucketUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsEc2ManagedPrefixList' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
    
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
    
                                                        <AwsEc2ManagedPrefixListUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
    
                                                resource[tab]?.length === 0 ?
    
                                                        terraformOnlyIds.includes(tab) ? (
    
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
    
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsInstance' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
                        
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
                        
                                                        <AwsInstanceUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
                        
                                                resource[tab]?.length === 0 ?
                        
                                                        terraformOnlyIds.includes(tab) ? (
                        
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
                        
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsInternetGateway' ? (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
            
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
            
                                                        <AwsInternetGatewayUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
            
                                                resource[tab]?.length === 0 ?
            
                                                        terraformOnlyIds.includes(tab) ? (
            
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
            
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                                :
                                tab === 'awsRouteTableAssociation' && (
                                    <>
                                        {
                                            viewUpdateMode === 'table' && (
                                                <>
                                                    <table className="aws-resource-update-page-table">
            
                                                        {/** 업데이트 테이블 컴포넌트 교체 */}
            
                                                        <AwsRouteTableAssociationUpdateTable/>
                                                    </table>
                                                    <Tooltip id="th-edit-tooltip" delayShow={0} />
                                                    <Tooltip id="td-edit-tooltip" delayShow={0} />
                                                </>
                                            )
                                        }
                                        {
                                            viewUpdateMode === 'card' && (
            
                                                resource[tab]?.length === 0 ?
            
                                                        terraformOnlyIds.includes(tab) ? (
            
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                            </div>
                                                        )
                                                        :
                                                        (
                                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', color: '#666' }}>
                                                                <strong>No data available...</strong>
                                                            </div>
                                                        )
            
                                                    :
                                                    (
                                                        <div style={{ position: !isFormRenderComplete ? 'relative' : 'unset' }}>
                                                            <AwsResourceFormSlider />
                                                            {
                                                                !isFormRenderComplete && (
                                                                    <div 
                                                                        style={{
                                                                            position: 'absolute', 
                                                                            top: 0, left: 0, right: 0, bottom: 0,
                                                                            display: 'flex', 
                                                                            justifyContent: 'center', 
                                                                            alignItems: 'flex-start',
                                                                            paddingTop: 30,
                                                                            backgroundColor: 'rgba(255,255,255,0.7)',
                                                                            color: '#666', 
                                                                            fontWeight: 'bold',
                                                                            fontSize: 16,
                                                                            zIndex: 100
                                                                        }}
                                                                    >
                                                                        <strong>Wait...</strong>
                                                                    </div>
                                                                )
                                                            }
                                                        </div>
                                                    )
                                            )
                                        }
                                    </>
                                )
                            }

                            {/* 🔽 페이지네이션 UI */}
                            {
                                filteredResourceItems.length > itemsPerPage && viewUpdateMode === 'table' && (
                                    <div className="aws-resource-update-page-pagination">
                                        <button 
                                            disabled={currentPage === 1}
                                            onClick={() => setCurrentPage(prev => prev - 1)}
                                        >
                                            ◀ Prev
                                        </button>
                                        <span style={{ margin: '0 10px' }}>{currentPage}</span>
                                        <button 
                                            disabled={ !tab || !(tab in resource) || currentPage >= Math.ceil((resource[tab]?.length) / itemsPerPage) }
                                            onClick={() => setCurrentPage(prev => prev + 1)}
                                        >
                                            Next ▶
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
                        <ResourceSaveModal
                            resource={{ [tab]: Object.values(createFormDataMap || {}) }}
                        />
                    )
                }
            </div>
        </div>
    );
};

export default AwsResourceUpdatePage;
