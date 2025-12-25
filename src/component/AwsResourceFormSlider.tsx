import React from 'react';
import { toast } from 'react-toastify';

import '../css/aws-resource-create-page.css';

import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';
import { AwsResourceFormSliderContext } from '../context/AwsResourceFormSliderContext';

/** CreateForm 컴포넌트 임포트 */

import AwsLbListenerRuleCreateForm from '../aws/aws_lb_listener_rule/AwsLbListenerRuleCreateForm';
import AwsInstanceCreateForm from '../aws/aws_instance/AwsInstanceCreateForm';
import AwsEcsTaskDefinitionCreateForm from '../aws/aws_ecs_task_definition/AwsEcsTaskDefinitionCreateForm';
import AwsEcsServiceCreateForm from '../aws/aws_ecs_service/AwsEcsServiceCreateForm';
import AwsEcsClusterCreateForm from '../aws/aws_ecs_cluster/AwsEcsClusterCreateForm';

const AwsResourceFormSlider: React.FC = () => {

    const {
        handleFormRendered
    } = React.useContext(AwsResourceFormSliderContext);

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

    const slideItems = React.useMemo(() => {
        return createFormKeys.map((key, index) => {
            
            return (
                <div key={key} className={`aws-resource-create-page-form-slide ${index === currentFormIndex ? 'current' : ''}`}>
                    <div className="aws-resource-create-page-form-slide-inner" style={{ borderColor: createFormDataMap?.[key] ? 'green' : '#ffcccc', display: index === currentFormIndex ? 'block' : 'none' }}>
                        {

                            /** CreateForm 컴포넌트 삼항 연산자 추가 */

                            tab === 'awsLbListenerRule' ? (
                                <AwsLbListenerRuleCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsInstance' ? (
                                <AwsInstanceCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsEcsTaskDefinition' ? (
                                <AwsEcsTaskDefinitionCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsEcsService' ? (
                                <AwsEcsServiceCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsEcsCluster' && (
                                <AwsEcsClusterCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                        }
                    </div>
                </div>
            )
        })

    }, [createFormKeys, currentFormIndex, createFormDataMap, formDefaultValuesMap, handleDelete, handleFormRendered, tab, getFormValuesRef]);

    return (
        <div className="aws-resource-create-page-form-slider-wrapper">
            <div className="aws-resource-create-page-form-slider">
                {slideItems}
            </div>
        </div>
    )
}

export default AwsResourceFormSlider;
