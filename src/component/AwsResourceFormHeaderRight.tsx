import React from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

import '../css/aws-resource-update-page.css';

import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';
import { AwsResourceFormSliderContext } from '../context/AwsResourceFormSliderContext';

const AwsResourceFormHeaderRight: React.FC = () => {

    const location = useLocation();

    const { 
        createFormDataMap,

        setShowSaveModal
    } = React.useContext(GlobalContext);

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const { 
        viewUpdateMode
    } = React.useContext(AwsResourceFormSliderContext);

    return (
        <>
            {
                (viewUpdateMode !== 'table' || location.pathname === '/aws/resource/create') && (
                    <p  className='aws-resource-update-page-search-resource-count-p'>
                        (saved: {Object.keys(createFormDataMap ?? {}).length || 0})
                    </p>
                )
            }
            <button
                className="aws-resource-update-page-save-button"
                onClick={() => {
                    if (!createFormDataMap && (viewUpdateMode === 'card' || location.pathname === '/aws/resource/create')) {
                        toast.error('Specify the details of the resource to create first.', toastOptions.message);
                        return;
                    }
                    setShowSaveModal(true);
                }}
            >
                💾 &nbsp;&nbsp;Save as Draft
            </button>
        </>
    )
}

export default AwsResourceFormHeaderRight;
