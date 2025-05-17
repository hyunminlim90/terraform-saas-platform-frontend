import React from 'react';
import { toast } from 'react-toastify';
import { IconButton } from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import { Typography } from '@mui/material';

import '../css/aws-resource-create-page.css';

import { ToastContext } from '../context/ToastContext';
import { GlobalContext } from '../context/GlobalContext';
import { ApiContext } from '../context/ApiContext';

import Sidebar from '../component/Sidebar';
import AwsLbListenerRuleCreateForm from '../component/AwsLbListenerRuleCreateForm';

const AwsResourceCreatePage: React.FC = () => {

    const { 
        loadStsTokensFetchApi
    } = React.useContext(ApiContext);

    const {
        authEmail,
        
        isSidebarOpen,

        createFormKeys,
        setCreateFormKeys,

        createFormDataMap,
        setCreateFormDataMap,

        tab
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

    const handleAddForm = () => {
        setCreateFormKeys((prev) => [...prev, Date.now() + Math.random()]);
        toast.info('리소스 입력 폼이 추가됐어요.', toastOptions.message);
    };




    React.useEffect(() => {
        if (!createFormDataMap) return;
      
        const valuesArray = Object.values(createFormDataMap);
        console.log(valuesArray);
    }, [createFormDataMap]);
      
      









    {/**=============================================개발중 */}
    const [currentFormIndex, setCurrentFormIndex] = React.useState(0);

    React.useEffect(() => {
        if (createFormKeys.length === 0) {
          setCurrentFormIndex(0);
        } else {
          // 현재 인덱스가 0 이상이고, 최대 인덱스를 넘지 않도록 제한
          setCurrentFormIndex(prev =>
            Math.max(0, Math.min(prev, createFormKeys.length - 1))
          );
        }
      }, [createFormKeys]);
      


      
      
      const handleDelete = React.useCallback((id: number) => {

            setCreateFormKeys((prev) => prev.filter(key => key !== id));
            setCreateFormDataMap((prev) => {
                const newMap = { ...prev };
                delete newMap[id];
                return newMap;
            });

            toast.success('리소스가 삭제됐어요.', toastOptions.message);
      }, [setCreateFormKeys, setCreateFormDataMap]);




      
    {/**=============================================개발중 */}











    
    // console.log("AwsResourceCreatePage 렌더링됨");
    return (
        <div className="aws-resource-create-page-container">

            <Sidebar page={'create'} onAddForm={handleAddForm} />
            
            {/* 리소스 생성 폼 */}
            <div className="aws-resource-create-page-detail-panel" style={{ marginLeft: isSidebarOpen ? '340px' : '0' }}>






                <div className="form-slider-wrapper">
                    <div className="form-slider">

                        {
                            createFormKeys.map((key, index) => {


                                

                                const formData = createFormDataMap?.[key];
                                const isCurrent = index === currentFormIndex;




                                return (
                                    <div key={key} className={`form-slide ${isCurrent ? 'current' : ''}`}>
                                        <div className="form-slide-inner" style={{ borderColor: createFormDataMap?.[key] ? 'green' : 'red' }}>
                                            {
                                                tab === 'awsLbListenerRule' && (
                                                    <AwsLbListenerRuleCreateForm
                                                        formId={key}
                                                        data={formData}
                                                        onDelete={() => handleDelete(key)}                              
                                                    />)
                                            }
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>


                {createFormKeys.length > 0 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '20px' }}>
                        <IconButton onClick={() => setCurrentFormIndex(i => Math.max(i - 1, 0))}>
                    <ChevronLeft />
                    </IconButton>

                    <IconButton onClick={() => setCurrentFormIndex(i => Math.min(i + 1, createFormKeys.length - 1))}>
                    <ChevronRight />
                    </IconButton>

                    <Typography variant="body2">
                        {createFormKeys.length === 0 ? 0 : currentFormIndex + 1} / {createFormKeys.length}
                    </Typography>
                    </div>
                    )}
                

            </div>
        </div>
    );
};

export default AwsResourceCreatePage;
