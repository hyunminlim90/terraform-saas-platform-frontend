import React from 'react';
import RefreshIcon from '@mui/icons-material/Refresh';
import Select from 'react-select';

import '../css/sidebar.css';

import { ServiceOption } from '../types/Sidebar';

import { AwsHandleContext } from '../context/AwsHandleContext';
import { GlobalContext } from '../context/GlobalContext';
import { JsonContext } from '../context/JsonContext';
import { AwsResourceFormSliderContext } from '../context/AwsResourceFormSliderContext';

const Sidebar: React.FC<{ page: string, onAddForm?: () => void; setViewUpdateMode?: React.Dispatch<React.SetStateAction<"table" | "card">>; }> = ({ page, onAddForm, setViewUpdateMode }) => {

    const {
        setShowJson,
        setDraftVersionJson
    } = React.useContext(JsonContext);

    const { 
        selectedAccount,
        setSelectedAccount,

        selectedRegion,
        setSelectedRegion,

        tab,
        setTab,

        regions,

        setCreateFormDataMap
    } = React.useContext(GlobalContext);

    const {
        handleLoadResource,
        handleLoadDraftVersion,

        accounts,

        handleChangeTab,

        toggleSidebar,

        isSidebarOpen,

        handlePageRefresh
    } = React.useContext(AwsHandleContext);

    const {
        setIsPopupOpen
    } = React.useContext(AwsResourceFormSliderContext);

    {/* 서비스 선택 */}

    const serviceOptions: ServiceOption[] = [

        { value: 'awsVpc', label: 'aws_vpc' },
        { value: 'awsVpcIpamPool', label: 'aws_vpc_ipam_pool' },
        { value: 'awsSubnet', label: 'aws_subnet' },
        { value: 'awsInternetGateway', label: 'aws_internet_gateway' },
        { value: 'awsRouteTable', label: 'aws_route_table' },
        { value: 'awsRouteTableAssociation', label: 'aws_route_table_association' },
        { value: 'awsRoute', label: 'aws_route' },
        { value: 'awsEip', label: 'aws_eip' },
        { value: 'awsNatGateway', label: 'aws_nat_gateway' },
        { value: 'awsEc2TransitGateway', label: 'aws_ec2_transit_gateway' },
        { value: 'awsEc2TransitGatewayVpcAttachment', label: 'aws_ec2_transit_gateway_vpc_attachment' },
        { value: 'awsVpcPeeringConnection', label: 'aws_vpc_peering_connection' },
        { value: 'awsVpnConnection', label: 'aws_vpn_connection' },
        { value: 'awsVpcEndpoint', label: 'aws_vpc_endpoint' },
        { value: 'awsEc2ManagedPrefixList', label: 'aws_ec2_managed_prefix_list' },
        { value: 'awsSecurityGroup', label: 'aws_security_group' },
        { value: 'awsSecurityGroupRule', label: 'aws_security_group_rule' },
        { value: 'awsGlobalacceleratorAccelerator', label: 'aws_globalaccelerator_accelerator' },
        { value: 'awsGlobalacceleratorEndpointGroup', label: 'aws_globalaccelerator_endpoint_group' },
        { value: 'awsS3Bucket', label: 'aws_s3_bucket' },
        { value: 'awsInstance', label: 'aws_instance' },
        


    ];

    // console.log("Sidebar 렌더링됨");
    return (
        <React.Fragment>

            {/* 사이드바 토글 버튼 */}
            <button 
                className="sidebar-component-sidebar-toggle-button" 
                onClick={toggleSidebar}
                style={{
                    left: isSidebarOpen ? '255px' : '15px',
                    top: isSidebarOpen ? '62px' : '9px',
                    borderRadius: "4px"
                }}
            >
                {isSidebarOpen ? 'Close' : 'Open'}
            </button>

            {
                isSidebarOpen && (
                    <div className='sidebar-component-sidebar-container'>
            
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', margin: '1.5rem 0px 1.5rem 0px' }}>
                            <h3>AWS</h3>
                            <h5 style={{ paddingTop: '6px' }}>
                                {
                                    page === 'update' ? 
                                        '[edit]'
                                        :
                                        page === 'draft-version' ?
                                            '[apply changes]'
                                            :
                                            page === 'delete' ?
                                                '[delete]'
                                                :
                                                page === 'create' ? 
                                                '[create]'
                                                :
                                                ''
                                }
                            </h5>
                            <RefreshIcon
                                style={{ cursor: 'pointer', margin: '8px 0px 0px 4px' }}
                                fontSize="small"
                                onClick={() => handlePageRefresh(page)}
                                titleAccess="새로고침"
                            />
                        </div>

                        {/* 계정 선택 */}
                        <div className="sidebar-component-account-dropdown-group">
                            <label htmlFor="sidebar-component-account-dropdown-select-id" style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>Select Account</label>
                            <select
                                id="sidebar-component-account-dropdown-select-id"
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
                        <div className="sidebar-component-region-dropdown-group">
                            <label htmlFor='sidebar-component-region-dropdown-select-id' style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>Select Region</label>
                            <select
                                id='sidebar-component-region-dropdown-select-id'
                                value={selectedRegion}
                                onChange={(e) => setSelectedRegion(e.target.value)}
                                disabled={!selectedAccount || selectedAccount === '----select----'}
                            >
                                <option value="">
                                    ----select----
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
                        
                        {/** Select Service */}
                        {
                            selectedAccount !== '----select----' && selectedRegion !== '' && (

                                <div className="sidebar-component-service-dropdown-group">
                                    <label htmlFor='sidebar-component-service-dropdown-select-id' style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>Select Service</label>
                                    <Select<ServiceOption>
                                        inputId='sidebar-component-service-dropdown-select-id'
                                        options={serviceOptions}
                                        value={serviceOptions.find(opt => opt.value === tab) ?? null}
                                        onChange={(option) => setTab(option?.value ?? '')}
                                        placeholder='----select----'
                                        isSearchable
                                        styles={{
                                            control: (provided) => ({
                                                ...provided,
                                                fontSize: '14px',
                                                fontWeight: 'normal',
                                                fontFamily: 'Arial, Helvetica, sans-serif',
                                                backgroundColor: 'white',
                                                border: '1px solid #ccc',
                                                boxShadow: 'none',
                                                minHeight: '32px',
                                            }),
                                        
                                            valueContainer: (provided) => ({
                                                ...provided,
                                                padding: '0 8px',
                                            }),
                                        
                                            singleValue: (provided) => ({
                                                ...provided,
                                                fontSize: '14px',
                                                fontWeight: 'normal',
                                                fontFamily: 'Arial, Helvetica, sans-serif',
                                                color: '#222',
                                                opacity: 1
                                            }),
                                        
                                            option: (provided, state) => ({
                                                ...provided,
                                                fontSize: '14px',
                                                fontWeight: 'normal',
                                                fontFamily: 'Arial, Helvetica, sans-serif',
                                                color: '#222',
                                                opacity: 1,
                                                backgroundColor: state.isSelected
                                                    ? '#cce5ff'
                                                    : state.isFocused
                                                    ? '#f0f0f0'
                                                    : 'white',
                                            }),
                                        
                                            placeholder: (provided, state) => ({
                                                ...provided,
                                                fontSize: '14px',
                                                fontWeight: 'normal',
                                                fontFamily: 'Arial, Helvetica, sans-serif',
                                                color: state.isDisabled ? 'rgb(204, 204, 204)' : '#222',
                                                opacity: 1
                                            }),
                                          }}
                                    />
                                </div>
                            )
                        }

                        {/* 불러오기 & 추가하기 버튼 */}
                        {
                            selectedAccount !== '----select----' && selectedRegion !== '' && tab !== '' && (
                                <div className='sidebar-component-load-resource-group'>
                                    {
                                        page === 'update' ? 
                                            (
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%', marginTop: '55px' }}>
                                                    <button
                                                        className='sidebar-component-load-resource-button'
                                                        style={{ margin: '0px 0px 0px 0px', width: '100%' }}
                                                        onClick={() => {
                                                            setViewUpdateMode?.('table');
                                                            handleLoadResource();
                                                        }}
                                                    >
                                                        Load Resource as a Table
                                                    </button>
                                                    <button
                                                        className='sidebar-component-load-resource-button'
                                                        style={{ margin: '0px 0px 0px 0px', width: '100%' }}
                                                        onClick={() => {
                                                            setViewUpdateMode?.('card');
                                                            setCreateFormDataMap(null);
                                                            handleLoadResource();
                                                            setIsPopupOpen(true);
                                                        }}
                                                    >
                                                        Load Resource as Cards
                                                    </button>
                                                </div>
                                            )
                                            : 
                                            page === 'delete' ?
                                                (
                                                    <button
                                                        className='sidebar-component-load-resource-button'
                                                        style={{ margin: '0px 0px 0px 0px', width: '100%' }}
                                                        onClick={() => {
                                                            handleLoadResource();
                                                        }}
                                                    >
                                                        Load Resource
                                                    </button>
                                                )
                                                :
                                                page === 'draft-version' ?
                                                    (
                                                        <button
                                                            className='sidebar-component-load-resource-button'
                                                            style={{ margin: '0px 0px 0px 0px', width: '100%' }}
                                                            onClick={() => {
                                                                setShowJson(false);
                                                                setDraftVersionJson(null);
                                                                handleLoadDraftVersion();
                                                            }}
                                                        >
                                                            Load Draft Resource
                                                        </button>
                                                    )
                                                    :
                                                    page === 'create' ?
                                                        (
                                                            <button
                                                                className='sidebar-component-load-resource-button'
                                                                style={{ margin: '0px 0px 0px 0px', width: '100%' }}
                                                                onClick={onAddForm}
                                                            >
                                                                + Add Resource
                                                            </button>
                                                        )
                                                        :
                                                        (<></>)
                                    }
                                </div>
                            )
                        }

                        {/* 후원 하기 버튼 */}

                        <div className="sidebar-adcloud-wrapper">
                            <h3 style={{ fontSize: '14px', color: '#333', fontWeight: '500', margin: '0 0 15px 0' }}>Support OpenTofu Tools</h3>
                            <a 
                                href="https://ko-fi.com/opentofu" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="sidebar-adcloud-button"
                            >
                                Donation
                            </a>
                        </div>

                    </div>
                )
            }

          </React.Fragment>
    )
}

export default Sidebar;
