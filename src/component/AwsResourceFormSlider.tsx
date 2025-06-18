import React from 'react';
import { toast } from 'react-toastify';

import '../css/aws-resource-create-page.css';

import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';

import AwsLbListenerRuleCreateForm from '../aws/aws_lb_listener_rule/AwsLbListenerRuleCreateForm';

const AwsResourceFormSlider: React.FC = () => {

    const {
        createFormKeys,
        setCreateFormKeys,

        currentFormIndex,

        createFormDataMap,
        setCreateFormDataMap,

        formDefaultValuesMap,

        getFormValuesRef,

        tab
    } = React.useContext(GlobalContext);

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const handleDelete = React.useCallback((id: number) => {
    
        setCreateFormKeys((prev) => prev.filter((key) => key !== id));
        setCreateFormDataMap((prev) => {
            const newMap = { ...prev };
            delete newMap[id];
            return newMap;
        });

        toast.success('Removed the resource from the list.', toastOptions.message);
    }, [setCreateFormKeys, setCreateFormDataMap]);

    return (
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
    )
}

export default AwsResourceFormSlider;
