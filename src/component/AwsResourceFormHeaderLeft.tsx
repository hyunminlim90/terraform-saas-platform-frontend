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
    
        toast.success('All resources have been added to the list.', toastOptions.message);
    };

    const handleDeleteAllForms = () => {
        toast(
            ({ closeToast }) => (
                <div className="form-delete-all-toast">
                    <p className="form-delete-all-message">Are you sure you want to delete?</p>
                    <div className="form-delete-all-buttons">
                        <button 
                            className="form-delete-all-confirm-btn"
                            onClick={() => {
                                setCreateFormDataMap({});
                                toast.success('All resources have been removed from the list.', toastOptions.message);
                                closeToast();
                            }}
                        >
                            Confirm
                        </button>
                        <button 
                            className="form-delete-all-cancel-btn"
                            onClick={closeToast}
                        >
                            Cancel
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
            <Tooltip title="+ Duplicate Resource" placement="top">
                <IconButton 
                    disableRipple
                    sx={{ boxSizing: 'border-box', alignItems: 'flex-start' }} 
                    onClick={handleDuplicateForm}
                >
                    <ContentPasteIcon />
                </IconButton>
            </Tooltip>

            <Tooltip title="Save All" placement="top">
                <IconButton 
                    disableRipple
                    sx={{ boxSizing: 'border-box', alignItems: 'flex-start' }} 
                    onClick={handleSaveAllForms}
                >
                    <LibraryAddCheckIcon />
                </IconButton>
            </Tooltip>

            <Tooltip title="Delete All" placement="top">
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
