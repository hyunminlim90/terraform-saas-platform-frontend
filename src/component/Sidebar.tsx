import React from 'react';
import RefreshIcon from '@mui/icons-material/Refresh';

import '../css/sidebar.css';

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

        regions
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

                        {/* 서비스 선택 */}
                        {
                            selectedAccount !== '----select----' && selectedRegion !== '' && (
                                <div className="sidebar-component-service-dropdown-group">
                                    <label htmlFor='sidebar-component-service-dropdown-select-id' style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>Select Service</label>
                                    <select 
                                        id='sidebar-component-service-dropdown-select-id'
                                        value={tab}
                                        onChange={handleChangeTab}
                                    >
                                            <option value="">----select----</option>
                                            <option value="awsInstance">Elastic Compute Cloud</option>
                                            <option value="awsEcsTaskDefinition">ECS Task Definition</option>
                                            <option value="awsEcsService">ECS Service</option>
                                            <option value="awsEcsCluster">Ecs Cluster</option>
                                            <option value="awsLbListenerRule">ELb Listener Rule</option>
                                    </select>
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
                                                        onClick={handleLoadResource}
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
                    </div>
                )
            }
          </React.Fragment>
    )
}

export default Sidebar;
