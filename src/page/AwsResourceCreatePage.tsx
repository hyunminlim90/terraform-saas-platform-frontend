import React from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { IconButton, Typography, Tooltip } from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import DeleteIcon from '@mui/icons-material/Delete';
import LibraryAddCheckIcon from '@mui/icons-material/LibraryAddCheck';

import '../css/aws-resource-create-page.css';
import '../css/nav.css';

import { ToastContext } from '../context/ToastContext';
import { GlobalContext } from '../context/GlobalContext';
import { ApiContext } from '../context/ApiContext';

import Sidebar from '../component/Sidebar';
import ResourceSaveModal from '../component/ResourceSaveModal';
import AwsLbListenerRuleCreateForm from '../aws/aws_lb_listener_rule/AwsLbListenerRuleCreateForm';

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

        currentFormIndex,
        setCurrentFormIndex,

        createFormDataMap,
        setCreateFormDataMap,

        formDefaultValuesMap,
        setFormDefaultValuesMap,

        getFormValuesRef,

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
        }
    }, [location.pathname]);

    React.useEffect(() => {
        if (createFormKeys.length === 0) {
            setCurrentFormIndex(0);
        } else {
          setCurrentFormIndex((prev) => Math.max(0, Math.min(prev, createFormKeys.length - 1)));
        }
    }, [createFormKeys, setCurrentFormIndex]);

    const handleDuplicateForm = () => {
        const currentKey = createFormKeys[currentFormIndex];
      
        if (!getFormValuesRef.current) { 
            console.error('리소스 생성 입력 폼 값이 없습니다.');
            return;
        }
      
        const getFormValues = getFormValuesRef.current[currentKey];

        if (!getFormValues) {
          console.error(`${currentKey} 키에 리소스 생성 입력 폼 값이 등록되지 않았습니다.`);
          return;
        }
      
        const currentValues = getFormValues();
      
        const newKey = Date.now() + Math.random();
      
        setCreateFormKeys((prev) => [
            ...prev.slice(0, currentFormIndex + 1),
            newKey,
            ...prev.slice(currentFormIndex + 1)
        ]);
      
        setFormDefaultValuesMap((prev) => ({
            ...prev,
            [newKey]: currentValues,
        }));
      
        setCurrentFormIndex((idx) => idx + 1);
        toast.success('현재 입력된 리소스를 복제했어요.', toastOptions.message);
    };
      
    const handleDelete = React.useCallback((id: number) => {

        setCreateFormKeys((prev) => prev.filter((key) => key !== id));
        setCreateFormDataMap((prev) => {
            const newMap = { ...prev };
            delete newMap[id];
            return newMap;
        });

        toast.success('생성 리스트에서 리소스를 삭했어요.', toastOptions.message);
    }, [setCreateFormKeys, setCreateFormDataMap]);

    const handleAddForm = () => {
        setCreateFormKeys((prev) => [...prev, Date.now() + Math.random()]);
        toast.info('리소스 입력 폼이 추가됐어요.', toastOptions.message);
    };

    const handleSaveAllForms = () => {
        if (!getFormValuesRef.current) {
            console.error('리소스 입력 폼 값 참조가 없습니다.');
            return;
        }
    
        const newDataMap = { ...createFormDataMap };
    
        createFormKeys.forEach((key) => {
            const getValues = getFormValuesRef.current[key];
            if (getValues) {
                newDataMap[key] = getValues();
            } else {
                console.error(`${key} 리소스 입력 폼 값에 대한 getter 함수가 없습니다.`);
            }
        });
    
        setCreateFormDataMap(newDataMap);
    
        toast.success('모든 리소스를 생성 리스트에 추가했습니다.', toastOptions.message);
    };

    const handleDeleteAllForms = () => {
        toast(
            ({ closeToast }) => (
                <div className="form-delete-all-toast">
                    <p className="form-delete-all-message">정말 삭제하시겠어요?</p>
                    <div className="form-delete-all-buttons">
                        <button 
                            className="form-delete-all-confirm-btn"
                            onClick={() => {
                                setCreateFormDataMap({});
                                toast.success('모든 리소스를 생성 리스트에서 삭제했습니다.', toastOptions.message);
                                closeToast();
                            }}
                        >
                            확인
                        </button>
                        <button 
                            className="form-delete-all-cancel-btn"
                            onClick={closeToast}
                        >
                            취소
                        </button>
                    </div>
                </div>
            ),
            {
                ...toastOptions.modal,
                className: 'form-delete-all-toast-wrapper'
            }
        );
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

                            {/* ⭐ 헤더 */}
                            <div className="aws-resource-create-page-header-box">
                                <div className='aws-resource-create-page-header left'>
                                    <Tooltip title="+ 리소스 복제" placement="top">
                                        <IconButton 
                                            disableRipple
                                            sx={{ boxSizing: 'border-box', alignItems: 'flex-start' }} 
                                            onClick={handleDuplicateForm}
                                        >
                                            <ContentPasteIcon />
                                        </IconButton>
                                    </Tooltip>

                                    <Tooltip title="전체 저장" placement="top">
                                        <IconButton 
                                            disableRipple
                                            sx={{ boxSizing: 'border-box', alignItems: 'flex-start' }} 
                                            onClick={handleSaveAllForms}
                                        >
                                            <LibraryAddCheckIcon />
                                        </IconButton>
                                    </Tooltip>

                                    <Tooltip title="전체 삭제" placement="top">
                                        <IconButton 
                                            disableRipple
                                            sx={{ boxSizing: 'border-box', alignItems: 'flex-start' }} 
                                            onClick={handleDeleteAllForms}
                                        >
                                            <DeleteIcon />
                                        </IconButton>
                                    </Tooltip>
                                </div>
                                <div className='aws-resource-create-page-header center'>
                                    {
                                        createFormKeys.length > 0 && (
                                            <div className='aws-resource-create-page-slider-container'>

                                                <IconButton onClick={() => setCurrentFormIndex(i => Math.max(i - 1, 0))}>
                                                    <ChevronLeft />
                                                </IconButton>

                                                <Typography variant="body2">
                                                    {createFormKeys.length === 0 ? 0 : currentFormIndex + 1} / {createFormKeys.length}
                                                </Typography>

                                                <IconButton onClick={() => setCurrentFormIndex(i => Math.min(i + 1, createFormKeys.length - 1))}>
                                                    <ChevronRight />
                                                </IconButton>
                                            </div>
                                        )
                                    }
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
                <div className="aws-resource-create-page-form-slider-wrapper">
                    <div className="aws-resource-create-page-form-slider">
                        {
                            createFormKeys.map((key, index) => {
                    
                                return (
                                    <div key={key} className={`aws-resource-create-page-form-slide ${index === currentFormIndex ? 'current' : ''}`}>
                                        <div className="aws-resource-create-page-form-slide-inner" style={{ borderColor: createFormDataMap?.[key] ? 'green' : '#ffcccc' }}>
                                            {
                                                tab === 'awsLbListenerRule' && (
                                                    <AwsLbListenerRuleCreateForm
                                                        formId={key}
                                                        onDelete={() => handleDelete(key)}
                                                        defaultValues={formDefaultValuesMap?.[key]}
                                                        registerGetValues={(getFormValues) => {
                                                            if (getFormValuesRef.current) {
                                                                getFormValuesRef.current[key] = getFormValues;
                                                            } else {
                                                                console.error('리소스 생성 입력 폼 값이 없습니다.');
                                                            }
                                                        }}
                                                    />
                                                )
                                            }
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>

                {/** 임시 저장 버튼 모달 */}
                {
                    showSaveModal && (<ResourceSaveModal/>)
                }
            </div>
        </div>
    );
};

export default AwsResourceCreatePage;
