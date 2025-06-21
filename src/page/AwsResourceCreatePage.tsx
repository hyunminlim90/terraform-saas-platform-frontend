import React from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

import '../css/aws-resource-create-page.css';
import '../css/nav.css';

import { ToastContext } from '../context/ToastContext';
import { GlobalContext } from '../context/GlobalContext';
import { ApiContext } from '../context/ApiContext';

import Sidebar from '../component/Sidebar';
import ResourceSaveModal from '../component/ResourceSaveModal';
import AwsResourceFormSlider from '../component/AwsResourceFormSlider';
import AwsResourceFormHeaderLeft from '../component/AwsResourceFormHeaderLeft';
import AwsResourceFormHeaderCenter from '../component/AwsResourceFormHeaderCenter';
import AwsResourceFormHeaderSearch from '../component/AwsResourceFormHeaderSearch';

const AwsResourceCreatePage: React.FC = () => {

    const location = useLocation();

    const { 
        loadStsTokensFetchApi
    } = React.useContext(ApiContext);

    const {
        authEmail,
        
        isSidebarOpen,

        createFormKeys,
        setCreateFormKeys,

        setCurrentFormIndex,

        createFormDataMap,
        setCreateFormDataMap,
        
        selectedRegion,
        tab,

        resource,
        setResource,

        showSaveModal,
        setShowSaveModal
    } = React.useContext(GlobalContext);

    const {
        toastOptions
    } = React.useContext(ToastContext);

    React.useEffect(() => {
        loadStsTokensFetchApi(
            'java-sts.opentofu.click:2443',
            '/api/v1/request/aws-accounts',
            authEmail
        );
    }, []);

    React.useEffect(() => {
        if (location.pathname === '/aws/resource/create') {
          setResource(null);
          setCreateFormDataMap(null);
          setCreateFormKeys([]);
        }
    }, [location.pathname]);

    React.useEffect(() => {
        if (createFormKeys.length === 0) {
            setCurrentFormIndex(0);
        } else {
          setCurrentFormIndex((prev) => Math.max(0, Math.min(prev, createFormKeys.length - 1)));
        }
    }, [createFormKeys, setCurrentFormIndex]);

    const handleAddForm = () => {
        setCreateFormKeys((prev) => [...prev, Date.now() + Math.random()]);
        toast.info('리소스 입력 폼이 추가됐어요.', toastOptions.message);
    };
    
    React.useEffect(() => {
        if (!createFormDataMap) { return; }
        
        const valuesArray = Object.values(createFormDataMap);
        console.log(valuesArray);
    }, [createFormDataMap]);

    React.useEffect(() => {
        console.log(resource);
    }, [resource]);

    // console.log("AwsResourceCreatePage 렌더링됨");
    return (
        <div className="aws-resource-create-page-container">

            <Sidebar page={'create'} onAddForm={handleAddForm} />
            
            {/* 리소스 생성 폼 */}
            <div className="aws-resource-create-page-detail-panel" style={{ marginLeft: isSidebarOpen ? '340px' : '0' }}>

                {
                    createFormKeys.length > 0 && (
                        <>
                            <h2 className="aws-resource-create-page-centered-element">
                                📄&nbsp;
                                {
                                    selectedRegion && selectedRegion.includes(' (') ?
                                        `${selectedRegion.split(' (')[1].slice(0, -1)}`
                                        : 
                                        ''
                                }
                                &nbsp;리소스 정보
                            </h2>

                            <AwsResourceFormHeaderSearch />

                            {/* ⭐ 헤더 */}
                            <div className="aws-resource-create-page-header-box">
                                <div className='aws-resource-create-page-header left'>                                    
                                    <AwsResourceFormHeaderLeft />
                                </div>
                                <div className='aws-resource-create-page-header center'>
                                    <AwsResourceFormHeaderCenter /> 
                                </div>
                                <div className='aws-resource-create-page-header right'>
                                    <button
                                        className="aws-resource-create-page-header-save-button"
                                        onClick={() => {
                                            if (!createFormDataMap) {
                                                toast.error('Specify the details of the resource to create first.', toastOptions.message);
                                                return;
                                            }
                                            setResource({ [tab]: Object.values(createFormDataMap || {}) });
                                            setShowSaveModal(true);
                                        }}
                                    >
                                        💾 &nbsp;&nbsp;Save as Draft
                                    </button>
                                </div>
                            </div>
                        </>
                    )
                }
                
                {/** 리소스 생성 폼 슬라이더 */}
                <AwsResourceFormSlider />

                {/** 임시 저장 버튼 모달 */}
                {
                    showSaveModal && (<ResourceSaveModal/>)
                }
            </div>
        </div>
    );
};

export default AwsResourceCreatePage;
