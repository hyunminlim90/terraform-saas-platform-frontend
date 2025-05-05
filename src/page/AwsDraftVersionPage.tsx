import React from 'react';
import { toast } from 'react-toastify';

import '../css/aws-draft-version-page.css';

import { AwsHandleContext } from '../context/AwsHandleContext';
import { GlobalContext } from '../context/GlobalContext';

const AwsDraftVersionPage: React.FC = () => {

    const {
        handleLoadDraftVersion,

        accounts,

        handleChangeTab,

        toggleSidebar,

        isSidebarOpen
    } = React.useContext(AwsHandleContext);

    const { 
        selectedAccount,
        setSelectedAccount,

        selectedRegion,
        setSelectedRegion,

        tab,

        regions,

        draftVersion
    } = React.useContext(GlobalContext);







    // delete me
    React.useEffect(() => {
        console.log(draftVersion);
    }, [draftVersion]);




    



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
        </div>
    );
};

export default AwsDraftVersionPage;
