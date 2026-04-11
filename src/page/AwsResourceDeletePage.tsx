import React from 'react';
import { toast } from 'react-toastify';
import { AnimatePresence } from 'framer-motion';
import { cloneDeep, snakeCase } from 'lodash';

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
import { AwsResourceFormSliderContext } from '../context/AwsResourceFormSliderContext';

import LogViewer from '../component/LogViewer';
import Sidebar from '../component/Sidebar';

const AwsResourceDeletePage: React.FC = () => {

    const {
        // convertTopLevelKeysToCamelCase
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

        selectedRegion,

        tab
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
        isSidebarOpen
    } = React.useContext(AwsHandleContext);

    const {
        isLoading
    } = React.useContext(LoadingContext);

    const { 
        logVisible,
        
        handleCloseLogViewer
    } = React.useContext(EmitterContext);

    const {
        terraformOnlyIds
    } = React.useContext(AwsResourceFormSliderContext);

    React.useEffect(() => {
        loadStsTokensFetchApi(
            'java.opentofu.click:443',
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

    /** Declaration using module_id based on the selected tab */

    const tabIdMap: Record<string, string> = {
        awsVpc: 'vpc_id',
        awsSubnet: 'subnet_id',
        awsRoute: 'route_id',
        awsNatGateway: 'nat_gateway_id',
        awsEc2TransitGateway: 'ec2_transit_gateway_id',
        awsEc2TransitGatewayVpcAttachment: 'ec2_transit_gateway_vpc_attachment_id',
        awsVpnConnection: 'vpn_connection_id',
        awsVpcEndpoint: 'vpc_endpoint_id',
        awsSecurityGroupRule: 'security_group_rule_id',
        awsGlobalacceleratorAccelerator: 'globalaccelerator_accelerator_id',
        awsGlobalacceleratorEndpointGroup: 'globalaccelerator_endpoint_group_id',
        awsRouteTable: 'route_table_id',
        awsVpcPeeringConnection: 'vpc_peering_connection_id',
        awsEip: 'eip_id',
        awsVpcIpamPool: 'vpc_ipam_pool_id',
        awsSecurityGroup: 'security_group_id',
        awsS3Bucket: 's3_bucket_id',
        awsEc2ManagedPrefixList: 'ec2_managed_prefix_list_id',
        awsInstance: 'instance_id',
        awsInternetGateway: 'internet_gateway_id',
        awsRouteTableAssociation: 'route_table_association_id'
        
        
    };

    const deleteResourceItem = (item: Record<string, any>) => {
        if (!tab || !item) { return; }

        const idKey = tabIdMap[tab] || 'id';
        if (!item[idKey]) { return; }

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

                const toDelete = prevList.find((i) => i[idKey] === item[idKey]);
                const filteredList = prevList.filter((i) => i[idKey] !== item[idKey]);
        
                if (filteredList.length === prevList.length) {
                } else {
                    if (toDelete) {
                        setResourcesToDelete((prev) => {
                            if (!prev) {
                                return [toDelete];
                            }
                            return [...prev, toDelete];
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
        toast.info(`${item.tags?.Name || ''} Resource has been added to the deletion list.`, toastOptions.message);
    };

    const handleUndoDelete = (item: Record<string, any>) => {
        const idKey = tabIdMap[tab] || 'id';
        if (!item[idKey]) { return; }

        if (!tab || !resource || !Array.isArray(resourcesToDelete)) {
            toast.error("Resource state is invalid.", toastOptions.message);
            return;
        }

        const itemToRestore = resourcesToDelete.find((i) => i[idKey] === item[idKey]);
        if (!itemToRestore) {
            toast.error("Resource to restore could not be found.", toastOptions.message);
            return;
        }
    
        setResourcesToDelete((prev) => {
            if (!Array.isArray(prev)) return prev;
            return prev.filter((i) => i[idKey] !== item[idKey]);
        });
    
        setResource((prev) => {
            const newList = [itemToRestore, ...(prev?.[tab] || [])];
            return {
                ...prev,
                [tab]: newList
            };
        });
    
        toast.info(`${itemToRestore.tags?.Name || ''} resource has been restored.`, toastOptions.message);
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
        toast.info("All resources have been restored.", toastOptions.message);
    };

    React.useEffect(() => {
        // console.log(resource);
    }, [resource]);

    React.useEffect(() => {
        // console.log(resourcesToDelete);
    }, [resourcesToDelete]);

    // console.log("AwsResourceDeletePage 렌더링됨");
    return (
        <div className="aws-resource-delete-page-container">

            <Sidebar page={'delete'} />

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
                                &nbsp;Resource Information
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
                                        <option value={5}>5 items</option>
                                        <option value={10}>10 items</option>
                                        <option value={25}>25 items</option>
                                        <option value={50}>50 items</option>
                                        <option value={100}>100 items</option>
                                    </select>
                                </div>
                                <div className='aws-resource-delete-page-search center'>
                                    <input
                                        className="aws-resource-delete-page-search-content-input"
                                        type="text"
                                        placeholder="🔍 Search by tag..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className='aws-resource-delete-page-search right'>
                                    <p  className='aws-resource-delete-page-search-resource-count-p'>
                                        (Total: {resource?.[tab]?.length || 0})
                                    </p>
                                </div>
                            </div>
                                
                            <table className="aws-resource-delete-page-table">
                                <thead>
                                    <tr>
                                        <th>Serial Number</th>
                                        <th>Tag Name</th>
                                        <th>Resource Details</th>
                                        <th>Remove Resource</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        paginate(filteredResourceItems, currentPage, itemsPerPage).length === 0 ?
                                            (
                                                terraformOnlyIds.includes(tab) ? (
                                                    <tr>
                                                        <td colSpan={4} style={{ textAlign: 'center', padding: '10px' }}>
                                                            <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                        </td>
                                                    </tr>
                                                )
                                                :
                                                (
                                                    <tr>
                                                        <td colSpan={4} style={{ textAlign: 'center', padding: '10px' }}>
                                                            <strong>No data available.</strong>
                                                        </td>
                                                    </tr>
                                                )
                                            )
                                            :
                                            (
                                                paginate(filteredResourceItems, currentPage, itemsPerPage).map((item, index) => (
                                                    <tr key={index}>

                                                        {/** 삭제 대상 리소스 목록 랜더링부 */}

                                                        {
                                                            tab === 'awsVpc' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.vpc_id === item.vpc_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.vpc_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsSubnet' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.subnet_id === item.subnet_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.subnet_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsRoute' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.route_id === item.route_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.route_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsNatGateway' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.nat_gateway_id === item.nat_gateway_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.nat_gateway_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsEc2TransitGateway' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.ec2_transit_gateway_id === item.ec2_transit_gateway_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.ec2_transit_gateway_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsEc2TransitGatewayVpcAttachment' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.ec2_transit_gateway_vpc_attachment_id === item.ec2_transit_gateway_vpc_attachment_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.ec2_transit_gateway_vpc_attachment_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsVpnConnection' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.vpn_connection_id === item.vpn_connection_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.vpn_connection_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsVpcEndpoint' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.vpc_endpoint_id === item.vpc_endpoint_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.vpc_endpoint_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsSecurityGroupRule' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.security_group_rule_id === item.security_group_rule_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.security_group_rule_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsGlobalacceleratorAccelerator' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.globalaccelerator_accelerator_id === item.globalaccelerator_accelerator_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.globalaccelerator_accelerator_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsGlobalacceleratorEndpointGroup' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.globalaccelerator_endpoint_group_id === item.globalaccelerator_endpoint_group_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.globalaccelerator_endpoint_group_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsRouteTable' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.route_table_id === item.route_table_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.route_table_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsVpcPeeringConnection' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.vpc_peering_connection_id === item.vpc_peering_connection_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.vpc_peering_connection_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsEip' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.eip_id === item.eip_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.eip_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsVpcIpamPool' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.vpc_ipam_pool_id === item.vpc_ipam_pool_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.vpc_ipam_pool_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsSecurityGroup' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.security_group_id === item.security_group_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.security_group_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsS3Bucket' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.s3_bucket_id === item.s3_bucket_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.s3_bucket_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsEc2ManagedPrefixList' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.ec2_managed_prefix_list_id === item.ec2_managed_prefix_list_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.ec2_managed_prefix_list_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsInstance' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.instance_id === item.instance_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.instance_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsInternetGateway' ? (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.internet_gateway_id === item.internet_gateway_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.internet_gateway_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                            :
                                                            tab === 'awsRouteTableAssociation' && (
                                                                <>
                                                                    <td>{String(filteredResourceItems.findIndex(i => i.route_table_association_id === item.route_table_association_id) + 1).padStart(3, '0')}</td>
                                                                    <td>{item.tags?.Name || ''}</td>
                                                                    <td>ID: {item.route_table_association_id || ''}</td>
                                                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                </>
                                                            )
                                                        }
                                                        
                                                        <td>
                                                            <button 
                                                                className="aws-resource-delete-page-delete-btn"
                                                                onClick={() => { deleteResourceItem(item); }}
                                                            >
                                                                Remove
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

                            {/** 삭제 예정 리소스 목록 */}
                            {
                                <div className="aws-resource-delete-page-delete-list-box">

                                    {/** 삭제 예정 리소스 목록 헤더 */}
                                    <div className="aws-resource-delete-page-delete-list-header-box">
                                        <div className='aws-resource-delete-page-delete-list-header left' />
                                        <div className='aws-resource-delete-page-delete-list-header center'>
                                            <h3>🗑 Resources to be Deleted</h3>
                                        </div>
                                        <div className='aws-resource-delete-page-delete-list-header right'>
                                            <p className='aws-resource-delete-page-delete-list-header-count-p'>(Added: {resourcesToDelete?.length || 0})</p>
                                            <button
                                                className='aws-resource-delete-page-delete-list-header-restore-all-btn'
                                                style={{ marginTop: 0 }}
                                                onClick={handleUndoAll}
                                            >
                                                🔁 Restore All
                                            </button>
                                        </div>
                                    </div>

                                    {/** 삭제 예정 리소스 테이블 */}
                                    <table className="aws-resource-delete-page-delete-list-table">
                                        <thead>
                                            <tr>
                                                <th>Serial Number</th>
                                                <th>Tag Name</th>
                                                <th>Resource Details</th>
                                                <th>Restore Resource</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                !resourcesToDelete || resourcesToDelete.length === 0 ?
                                                    (
                                                        terraformOnlyIds.includes(tab) ? (
                                                            <tr>
                                                                <td colSpan={4} style={{ textAlign: 'center', padding: '10px' }}>
                                                                    <strong>🚫 {snakeCase(tab)} resources support creation only.</strong>
                                                                </td>
                                                            </tr>
                                                        )
                                                        :
                                                        (
                                                            <tr>
                                                                <td colSpan={4} style={{ textAlign: 'center', padding: '10px' }}>
                                                                    <strong>No data available.</strong>
                                                                </td>
                                                            </tr>
                                                        )
                                                    )
                                                    :
                                                    (
                                                        resourcesToDelete?.map((item: Record<string, any>, index: number) => (
                                                            <tr key={index}>
                                                                <td>{String(index + 1).padStart(3, '0')}</td>
                
                                                                {/** 삭제 예정 리소스 목록 랜더링부 */}

                                                                {
                                                                    tab === 'awsVpc' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.vpc_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsSubnet' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.subnet_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsRoute' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.route_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsNatGateway' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.nat_gateway_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsEc2TransitGateway' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.ec2_transit_gateway_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsEc2TransitGatewayVpcAttachment' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.ec2_transit_gateway_vpc_attachment_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsVpnConnection' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.vpn_connection_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsVpcEndpoint' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.vpc_endpoint_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsSecurityGroupRule' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.security_group_rule_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsGlobalacceleratorAccelerator' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.globalaccelerator_accelerator_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsGlobalacceleratorEndpointGroup' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.globalaccelerator_endpoint_group_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsRouteTable' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.route_table_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsVpcPeeringConnection' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.vpc_peering_connection_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsEip' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.eip_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsVpcIpamPool' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.vpc_ipam_pool_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsSecurityGroup' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.security_group_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsS3Bucket' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.s3_bucket_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsEc2ManagedPrefixList' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.ec2_managed_prefix_list_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsInstance' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.instance_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsInternetGateway' ? (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.internet_gateway_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                    :
                                                                    tab === 'awsRouteTableAssociation' && (
                                                                        <>
                                                                            <td>{item.tags?.Name || ''}</td>
                                                                            <td>ID: {item.route_table_association_id || ''}</td>
                                                                            {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                                                        </>
                                                                    )
                                                                }
                
                                                                <td>
                                                                    <button
                                                                        className="aws-resource-delete-page-delete-list-table-undo-btn"
                                                                        onClick={() => handleUndoDelete(item)}
                                                                    >
                                                                        Restore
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
                                                    toast.error("No resources are available for deletion. Please try again.", toastOptions.message);
                                                    return;
                                                }
                                                const clonedItems = cloneDeep(resourcesToDelete);
                                                handleTofuCmd(clonedItems, 'plan-destroy', 'Plan');
                                            }}
                                        >
                                            📝 Plan&nbsp;&nbsp;
                                        </button>
                                        <button
                                            onClick={() => { 
                                                if (!Array.isArray(resourcesToDelete) || resourcesToDelete.length === 0) {
                                                    toast.error("No resources are available for deletion. Please try again.", toastOptions.message);
                                                    return;
                                                }
                                                const clonedItems = cloneDeep(resourcesToDelete);
                                                handleTofuCmd(clonedItems, 'destroy', 'Destroy');
                                            }}
                                        >
                                            ⚠️ Destroy&nbsp;&nbsp;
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
