import React from 'react';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

import { AwsResourceFormSliderProviderProps, AwsResourceFormSliderContextType } from '../types/context/AwsResourceFormSliderContext'

import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';

export const AwsResourceFormSliderContext = React.createContext<AwsResourceFormSliderContextType>({
    handleDuplicateForm: () => {},
    handleFormRendered: (formId: number) => {},

    renderedFormIds: new Set(),
    setRenderedFormIds: () => {},

    isFormRenderComplete: false,
    setIsFormRenderComplete: () => {},

    showSearchForm: false,
    setShowSearchForm: () => {},

    viewUpdateMode: 'table',
    setViewUpdateMode: () => {},

    draftConfigItems: [],
    setDraftConfigItems: () => {},

    isPopupOpen: false,
    setIsPopupOpen: () => {},
});

export const AwsResourceFormSliderProvider = ({ children }: AwsResourceFormSliderProviderProps) => {

    const {
        createFormKeys, 
        setCreateFormKeys, 

        currentFormIndex, 
        setCurrentFormIndex,

        getFormValuesRef, 

        setFormDefaultValuesMap,

        tab
    } = React.useContext(GlobalContext);

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const [renderedFormIds, setRenderedFormIds]           = React.useState<Set<number>>(new Set());
    const [isFormRenderComplete, setIsFormRenderComplete] = React.useState<boolean>(false);
    const [showSearchForm, setShowSearchForm]             = React.useState<boolean>(false);
    const [viewUpdateMode, setViewUpdateMode]             = React.useState<"table" | "card">("table");
    const [draftConfigItems, setDraftConfigItems]         = React.useState<Record<string, any>[]>([]);
    const [isPopupOpen, setIsPopupOpen]                   = React.useState<boolean>(false);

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

        /** Declaration section for parameter initialization pre-processing */

        const createOnlyValue = `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`;
        
        const formValues = getFormValues();
        const { 
            ipv6_addresses = [],
            network_interface_id = [],
            secondary_private_ips = [],

            root_volume_type = '',
            root_iops = '',
            root_throughput = '',

            ebs_volume_type = [],
            ebs_iops = [],
            ebs_throughput = []
        } = formValues;

        const currentValues = {
            ...getFormValues(),

            /** Initialize module_id and creation-related parameters when duplicating a slide in createForm. */

            ...(
                tab === 'awsInstance' ? { 
                    instance_id: createOnlyValue,
                    
                    private_ip: '',
                    ipv6_addresses: Array(ipv6_addresses.length).fill(''),
                    network_interface_id: Array(network_interface_id.length).fill(''),
                    secondary_private_ips: Array(secondary_private_ips.length).fill(''),

                    root_iops: root_volume_type === 'gp2' ? '' : root_iops,
                    root_throughput: root_volume_type === 'gp2' ? '' : root_throughput,

                    ebs_iops: ebs_volume_type.map((type: string, idx: number) => {
                        return type === 'gp2' ? '' : (ebs_iops[idx] ?? '')
                    }),
                    ebs_throughput: ebs_volume_type.map((type: string, idx: number) => {
                        return type === 'gp2' ? '' : (ebs_throughput[idx] ?? '')
                    })
                }
                :
                tab === 'awsEcsTaskDefinition' ? {
                    task_id: createOnlyValue,
                }
                :
                tab === 'awsEcsService' ? {
                    ecs_service_id: createOnlyValue,
                    iam_role: ''
                }
                :
                tab === 'awsEcsCluster' && {
                    ecs_cluster_id: createOnlyValue,
                }
            )
        };
        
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
        toast.success('Resource has been successfully replicated.', toastOptions.message);
    };

    const handleFormRendered = (formId: number) => {
        setRenderedFormIds((prev) => new Set(prev).add(formId));
    };

    // console.log("AwsResourceFormSliderContext 렌더링됨");
    return (
        <AwsResourceFormSliderContext.Provider value={{
            handleDuplicateForm,
            handleFormRendered,

            renderedFormIds,
            setRenderedFormIds,

            isFormRenderComplete,
            setIsFormRenderComplete,

            showSearchForm,
            setShowSearchForm,

            viewUpdateMode,
            setViewUpdateMode,

            draftConfigItems,
            setDraftConfigItems,

            isPopupOpen,
            setIsPopupOpen
        }}> 
            {children} 
        </AwsResourceFormSliderContext.Provider>
    );
};

export default AwsResourceFormSliderContext;
