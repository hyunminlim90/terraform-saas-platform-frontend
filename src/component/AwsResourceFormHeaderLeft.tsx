import React from 'react';
import { toast } from 'react-toastify';
import { useLocation } from 'react-router-dom';
import { IconButton, Tooltip } from '@mui/material';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import DeleteIcon from '@mui/icons-material/Delete';
import LibraryAddCheckIcon from '@mui/icons-material/LibraryAddCheck';
import SearchIcon from '@mui/icons-material/Search';

import '../css/nav.css';

import { AwsResourceFormSliderContext } from '../context/AwsResourceFormSliderContext';
import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';
import { SearchContext } from '../context/SearchContext';

const AwsResourceFormHeaderLeft: React.FC = () => {

    const location = useLocation();

    const {
        handleDuplicateForm, 

        setShowSearchForm
    } = React.useContext(AwsResourceFormSliderContext);

    const {
        createFormKeys,

        createFormDataMap,
        setCreateFormDataMap,

        getFormValuesRef
    } = React.useContext(GlobalContext);

    const {
        toastOptions
    } = React.useContext(ToastContext);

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

    return (
        <>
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

            {
                location.pathname === '/aws/resource/update' && (
                    <Tooltip title="Resource Search" placement="top">
                        <IconButton 
                            disableRipple
                            sx={{ boxSizing: 'border-box', alignItems: 'flex-start' }} 
                            onClick={() => { setShowSearchForm((prev) => !prev); }}
                        >
                            <SearchIcon />
                        </IconButton>
                    </Tooltip>
                )
            }

        </>
    )
}

export default AwsResourceFormHeaderLeft;
