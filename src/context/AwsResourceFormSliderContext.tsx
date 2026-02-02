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

    terraformOnlyIds: []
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

                tab === 'awsVpc' ? {
                    vpc_id: createOnlyValue,
                }
                :
                tab === 'awsSubnet' ? {
                    subnet_id: createOnlyValue,
                }
                :
                tab === 'awsRoute' ? {
                    route_id: createOnlyValue,
                }
                :
                tab === 'awsNatGateway' ? {
                    nat_gateway_id: createOnlyValue,
                }
                :
                tab === 'awsEc2TransitGateway' ? {
                    ec2_transit_gateway_id: createOnlyValue,
                }
                :
                tab === 'awsEc2TransitGatewayVpcAttachment' ? {
                    ec2_transit_gateway_vpc_attachment_id: createOnlyValue,
                }
                :
                tab === 'awsVpnConnection' ? {
                    vpn_connection_id: createOnlyValue,
                }
                :
                tab === 'awsVpcEndpoint' ? {
                    vpc_endpoint_id: createOnlyValue,
                }
                :
                tab === 'awsSecurityGroupRule' ? {
                    security_group_rule_id: createOnlyValue,
                }
                :
                tab === 'awsGlobalacceleratorAccelerator' ? {
                    globalaccelerator_accelerator_id: createOnlyValue,
                }
                :
                tab === 'awsGlobalacceleratorEndpointGroup' ? {
                    globalaccelerator_endpoint_group_id: createOnlyValue,
                }
                :
                tab === 'awsRouteTable' ? {
                    route_table_id: createOnlyValue,
                }
                :
                tab === 'awsVpcPeeringConnection' ? {
                    vpc_peering_connection_id: createOnlyValue,
                }
                :
                tab === 'awsEip' ? {
                    eip_id: createOnlyValue,
                }
                :
                tab === 'awsVpcIpamPool' ? {
                    vpc_ipam_pool_id: createOnlyValue,
                }
                :
                tab === 'awsSecurityGroup' ? {
                    security_group_id: createOnlyValue,
                }
                :
                tab === 'awsS3Bucket' ? {
                    s3_bucket_id: createOnlyValue,
                }
                :
                tab === 'awsEc2ManagedPrefixList' && {
                    ec2_managed_prefix_list_id: createOnlyValue,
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

    /** Tab list for which the id parameter is a Terraform-only identifier */

    const terraformOnlyIds: string[] = [
        'awsRoute',
        'awsSecurityGroupRule'

    ];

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
            setIsPopupOpen,

            terraformOnlyIds
        }}> 
            {children} 
        </AwsResourceFormSliderContext.Provider>
    );
};

export default AwsResourceFormSliderContext;
