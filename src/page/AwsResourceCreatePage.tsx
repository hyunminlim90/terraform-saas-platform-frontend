import React from 'react';
import { toast } from 'react-toastify';

import '../css/aws-resource-create-page.css';

import { ToastContext } from '../context/ToastContext';
import { AwsHandleContext } from '../context/AwsHandleContext';

const AwsResourceCreatePage: React.FC = () => {

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const {
        toggleSidebar,

        isSidebarOpen
    } = React.useContext(AwsHandleContext);

    // console.log("AwsResourceCreatePage 렌더링됨");
    return (
        <div className="aws-resource-create-page-container">

            {/* 사이드바 토글 버튼 */}
            <button 
                className="aws-resource-create-page-sidebar-toggle-button" 
                onClick={toggleSidebar}
                style={{
                    left: isSidebarOpen ? '270px' : '10px',
                    top: isSidebarOpen ? '62px' : '9px'
                }}
            >
                {isSidebarOpen ? '닫기' : '열기'}
            </button>

                












        </div>
    );
};

export default AwsResourceCreatePage;
