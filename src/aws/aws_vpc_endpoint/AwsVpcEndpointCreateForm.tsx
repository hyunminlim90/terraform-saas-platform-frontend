import React from 'react';
import { toast } from 'react-toastify';
import { useForm, useFieldArray } from 'react-hook-form';
import { Accordion, AccordionSummary, AccordionDetails, Button, Tooltip, Typography, Box } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { grey } from '@mui/material/colors';
import { v4 as uuidv4 } from 'uuid';
import { useLocation } from 'react-router-dom';

import { AwsCreateFormProps } from '../../types/AwsCreateForm'

import '../../css/nav.css';
import '../../css/sticky-side-acco.css';

import { GlobalContext } from '../../context/GlobalContext';
import { ToastContext } from '../../context/ToastContext';
import { ParsingContext } from '../../context/ParsingContext';
import { FormattingContext } from '../../context/FormattingContext';
import { FormFieldHandleContext } from '../../context/FormFieldHandleContext';
import { AwsResourceFormSliderContext } from '../../context/AwsResourceFormSliderContext';

import { ControlledTextField } from '../../component/FormFields'
import InfoDialog from '../../component/InfoDialog';

const AwsVpcEndpointCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

    const location = useLocation();

    const { 
        createFormDataMap,
        setCreateFormDataMap,

        selectedAccount,
        selectedRegion,

        stickySideAccoOpen,
        setStickySideAccoOpen
    } = React.useContext(GlobalContext);

    const { 
        toastOptions
    } = React.useContext(ToastContext);

    const {
        parseKeyValueParams,
        parseObjectToParams,
        serializeKeyValueParams,
        serializeKeyParams,
        serializeArrayToParams
    } = React.useContext(ParsingContext);

    const {
        normalizeFormData
    } = React.useContext(FormattingContext);

    const {
        handleFieldCommit,
        handleFieldErrors,
        validateFormErrors
    } = React.useContext(FormFieldHandleContext);

    const {
        isPopupOpen
    } = React.useContext(AwsResourceFormSliderContext);

    {/** Accordion IsOpen */}
    const [baseAccoIsOpen, setBaseAccoIsOpen]         = React.useState<boolean>(false);
    const [networkAccoIsOpen, setNetworkAccoIsOpen] = React.useState<boolean>(false);
    const [securityAccoIsOpen, setSecurityAccoIsOpen] = React.useState<boolean>(false);
    const [dnsAccoIsOpen, setDNSAccoIsOpen] = React.useState<boolean>(false);
    const [serviceAccoIsOpen, setServiceAccoIsOpen] = React.useState<boolean>(false);

    {/** Accordion Dom Ref */}

    const baseAccoRef     = React.useRef<HTMLDivElement>(null);
    const networkAccoRef = React.useRef<HTMLDivElement>(null);
    const securityAccoRef = React.useRef<HTMLDivElement>(null);
    const dnsAccoRef = React.useRef<HTMLDivElement>(null);
    const serviceAccoRef = React.useRef<HTMLDivElement>(null);

    const serializeFormData = (formData: any, mode: string) => {
        const isDuplicateMode = mode === 'duplicate';

        const filterParams = (arr: string[]) =>
            (arr ?? []).filter((item) => item !== '' && item !== '{{__:__}}' && !/^:/.test(item));

        const filterKeepEmpty = (arr: string[]) =>
            (arr ?? []).filter((item) => item !== '{{__:__}}' && !/^:/.test(item));

        {/** Flag Checkers */}

        const accountId = selectedAccount.split(',')[0];
        const regionCode = selectedRegion.split(' ')[0];

        return {
            ...formData,
            account_id: accountId,
            region: regionCode,
            id: uuidv4(),

            /** Resource ID must be changed */

            ...(location.pathname === '/aws/resource/create' && {vpc_endpoint_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            route_table_ids: filterParams(serializeKeyParams(formData?.route_table_ids)),
            security_group_ids: filterParams(serializeKeyParams(formData?.security_group_ids)),
            subnet_ids: filterParams(serializeKeyParams(formData?.subnet_ids)),
            ipv4: filterKeepEmpty(serializeKeyParams(formData?.ipv4)),
            ipv6: filterKeepEmpty(serializeKeyParams(formData?.ipv6)),
            subnet_id: filterKeepEmpty(serializeKeyParams(formData?.subnet_id)),



            tags: isDuplicateMode || tagsSwitchValues ?
                serializeArrayToParams(formData?.tags) : {}
        };
    };

    const parseFormData = (formData: any) => {
        const isMeaningfulValue = (value: any): boolean => {
            if (!value) { return false };
            if (typeof value === 'string' && value.trim() === '') { return false };
            if (typeof value === 'object') {
                if (Array.isArray(value)) { return value.length !== 0 };
                return Object.keys(value ?? {}).length !== 0;
            }
            return true;
        };

        const safeArray = (value: any) => {
            if (Array.isArray(value)) { return value; }
            if (value && typeof value === 'object') { return Object.keys(value); }
            return [];
        };

        const parseBoolean = (value: any): boolean => {
            return value === true || value === 'true';
        };

        const formatJsonForTextarea = (value: any): string => {
            if (!value) { return '' };
            return typeof value === 'string' ? value : JSON.stringify(value, null, 4)
        };

        return {
            ...formData,

            /** Transform into {...}[] format, validate whether the parameter for switchValues is empty, and assign an appropriate value to switchValues. */

            policy: formatJsonForTextarea(formData.policy),
            route_table_ids: parseKeyValueParams(formData?.route_table_ids),
            security_group_ids: parseKeyValueParams(formData?.security_group_ids),
            subnet_ids: parseKeyValueParams(formData?.subnet_ids),
            ipv4: parseKeyValueParams(formData?.ipv4),
            ipv6: parseKeyValueParams(formData?.ipv6),
            subnet_id: parseKeyValueParams(formData?.subnet_id),



            /** Convert to boolean value (due to a library issue) */

            

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: safeArray(formData?.tags).some((value: any) => isMeaningfulValue(value))
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {

            /** Accepted types include: string, boolean, list, and object */

            ip_address_type: '',
            region: '',
            resource_configuration_arn: '',
            service_name: '',
            service_network_arn: '',
            service_region: '',
            vpc_endpoint_type: '',
            vpc_id: '',
            dns_record_ip_type: '',
            policy: '',
            auto_accept: false,
            private_dns_enabled: false,
            private_dns_only_for_inbound_resolver_endpoint: false,
            route_table_ids: [''],
            security_group_ids: [''],
            subnet_ids: [''],
            ipv4: [''],
            ipv6: [''],
            subnet_id: [''],

            tags: {'': ''}
        };

        const normalizedValues = normalizeFormData(defaultValues);

        return parseFormData({ ...baseValues, ...normalizedValues });        
    }, [defaultValues]);

    const { 
        setFocus,
        control,
        handleSubmit,
        getValues,
        setValue,
        setError,
        clearErrors
    } = useForm<any>({
        defaultValues: defaultFormValues,
        mode: 'onBlur'
    });

    /** Declaration section - useFieldArray, LastIndex, useRef, useState, SwitchValues, ConditionalFields */

    const { 
        fields: routeTableIdsFields,
        append: routeTableIdsAppend,
        remove: routeTableIdsRemove
    } = useFieldArray({
        control,
        name: 'route_table_ids'
    });
        
    const routeTableIdsLastIndex      = routeTableIdsFields.length - 1;
    const routeTableIdsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.route_table_ids || [{ key: '', value: '' }]);
    const [routeTableIdsInputValues, setRouteTableIdsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.route_table_ids || [{ key: '', value: '' }]);

    // const routeTableIdsConditionalFields = (formData: any) => {
    //     return routeTableIdsSwitchValues ? 
    //         [
    //             ...formData.route_table_ids.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `route_table_ids.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: securityGroupIdsFields,
        append: securityGroupIdsAppend,
        remove: securityGroupIdsRemove
    } = useFieldArray({
        control,
        name: 'security_group_ids'
    });
        
    const securityGroupIdsLastIndex      = securityGroupIdsFields.length - 1;
    const securityGroupIdsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.security_group_ids || [{ key: '', value: '' }]);
    const [securityGroupIdsInputValues, setSecurityGroupIdsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.security_group_ids || [{ key: '', value: '' }]);

    // const securityGroupIdsConditionalFields = (formData: any) => {
    //     return securityGroupIdsSwitchValues ? 
    //         [
    //             ...formData.security_group_ids.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `security_group_ids.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setSecurityAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: subnetIdsFields,
        append: subnetIdsAppend,
        remove: subnetIdsRemove
    } = useFieldArray({
        control,
        name: 'subnet_ids'
    });
        
    const subnetIdsLastIndex      = subnetIdsFields.length - 1;
    const subnetIdsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.subnet_ids || [{ key: '', value: '' }]);
    const [subnetIdsInputValues, setSubnetIdsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.subnet_ids || [{ key: '', value: '' }]);

    // const subnetIdsConditionalFields = (formData: any) => {
    //     return subnetIdsSwitchValues ? 
    //         [
    //             ...formData.subnet_ids.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `subnet_ids.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ipv4Fields,
        append: ipv4Append,
        remove: ipv4Remove
    } = useFieldArray({
        control,
        name: 'ipv4'
    });
        
    const ipv4LastIndex      = ipv4Fields.length - 1;
    const ipv4InputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ipv4 || [{ key: '', value: '' }]);
    const [ipv4InputValues, setIpv4InputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ipv4 || [{ key: '', value: '' }]);

    // const ipv4ConditionalFields = (formData: any) => {
    //     return ipv4SwitchValues ? 
    //         [
    //             ...formData.ipv4.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ipv4.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ipv6Fields,
        append: ipv6Append,
        remove: ipv6Remove
    } = useFieldArray({
        control,
        name: 'ipv6'
    });
        
    const ipv6LastIndex      = ipv6Fields.length - 1;
    const ipv6InputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ipv6 || [{ key: '', value: '' }]);
    const [ipv6InputValues, setIpv6InputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ipv6 || [{ key: '', value: '' }]);

    // const ipv6ConditionalFields = (formData: any) => {
    //     return ipv6SwitchValues ? 
    //         [
    //             ...formData.ipv6.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ipv6.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: subnetIdFields,
        append: subnetIdAppend,
        remove: subnetIdRemove
    } = useFieldArray({
        control,
        name: 'subnet_id'
    });
        
    const subnetIdLastIndex      = subnetIdFields.length - 1;
    const subnetIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.subnet_id || [{ key: '', value: '' }]);
    const [subnetIdInputValues, setSubnetIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.subnet_id || [{ key: '', value: '' }]);

    // const subnetIdConditionalFields = (formData: any) => {
    //     return subnetIdSwitchValues ? 
    //         [
    //             ...formData.subnet_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `subnet_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }


    /** form-end-usefieldarray */

    const { 
        fields: tagsFields,
        append: tagsAppend,
        remove: tagsRemove
    } = useFieldArray({
        control,
        name: 'tags'
    });

    const tagsLastIndex                           = tagsFields.length - 1;
    const tagsInputValuesRef                      = React.useRef<{ key: string; value: string }[]>(defaultFormValues.tags || [{ key: '', value: '' }]);
    const [tagsInputValues, setTagsInputValues]   = React.useState<{ key: string; value: string }[]>(defaultFormValues.tags || [{ key: '', value: '' }]);
    const [tagsSwitchValues, setTagsSwitchValues] = React.useState<boolean>(defaultFormValues?.tags_for_trigger || false);

    const tagsConditionalFields = (formData: any) => {
        return tagsSwitchValues ? 
            [
                ...formData.tags.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `tags.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setBaseAccoIsOpen
                }))
            ]
            :
            []
    }

    /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields (Logic) */


    React.useEffect(() => {
        if (registerGetValues) {
            registerGetValues(() => {
                return serializeFormData(getValues(), 'duplicate');
            });
        }
    }, [getValues, registerGetValues]);

    React.useEffect(() => {
        if (onRendered) {
            onRendered(formId);
        }
    }, []);

    const handleFormSubmit = (formData: any) => {

        const isRequiredValid = validateFormErrors('required',
            [
                /** Validation Checklist for Required Fields Using Falsy Value Checks */

                { field: formData.vpc_id, name: 'vpc_id', type: 'manual', message: 'value is required.', accoSetter: setBaseAccoIsOpen },
                { field: formData.service_name, name: 'service_name', type: 'manual', message: 'value is required.', accoSetter: setServiceAccoIsOpen },



            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                // ...routeTableIdsConditionalFields(formData),
                // ...securityGroupIdsConditionalFields(formData),
                // ...subnetIdsConditionalFields(formData),
                // ...ipv4ConditionalFields(formData),
                // ...ipv6ConditionalFields(formData),
                // ...subnetIdConditionalFields(formData),



                /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields (Configuration) */


                ...tagsConditionalFields(formData)
            ],
            setError, clearErrors, setFocus
        )
        if (!isConditionalValid) { return; }
   
        const newFormData = serializeFormData(formData, 'submit');
        const exists = Boolean(createFormDataMap?.[formId]);

        setCreateFormDataMap((prev) => ({
            ...prev,
            [formId]: newFormData
        }));

        if (exists) { toast.info('The existing resource has been updated.', toastOptions.message); }
        else { toast.success('The resource has been added.', toastOptions.message); }
    };

    const handleFormInvalid = (errors?: Record<string, any>) => { toast.error('Kindly review the input values once more.', toastOptions.message); };

    const handleFormDelete = () => {
        toast(
            ({ closeToast }) => (
                <div className="form-delete-toast">
                    <p className="form-delete-message">Do you really wish to proceed with the deletion?</p>
                    <div className="form-delete-buttons">
                        <button 
                            className="form-delete-confirm-btn"
                            onClick={() => {
                                onDelete();
                                closeToast();
                            }}
                        >
                            Confirm
                        </button>
                        <button 
                            className="form-delete-cancel-btn"
                            onClick={closeToast}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ),
            {
                ...toastOptions.modal,
                className: 'form-delete-toast-wrapper'
            }
        );
    };

    const shiftKeys = (deletedIndex: number, fields: { customId?: number; key: string; value: string }[], mode: string = '' ) => {
        return fields.map((f) => {
            if (mode === 'keyToValues') {
                const keyNum = Number(f.key);
                return keyNum > deletedIndex ?
                    { ...f, key: String(keyNum - 1) }
                    :
                    f;
            } else {
                const keyNum = Number(f.customId);
                return keyNum > deletedIndex ?
                    { ...f, customId: (keyNum - 1) }
                    :
                    f;
            }
        });
    };

    const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
        ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (

        <>

            {/** sticky side menu */}

            <aside className={`sticky-side-menu ${stickySideAccoOpen ? "open" : "closed"}`}>

                {
                    stickySideAccoOpen && (

                        <button
                            className="sticky-side-edge-handle inside"
                            onClick={() => setStickySideAccoOpen(false)}
                            aria-label="Close side menu"
                        >
                            ❯
                        </button>
                    )
                }

                {
                    stickySideAccoOpen && (

                        /** Sticky Side Menu Button */

                        <>
                            <button
                                onClick={() => {  
                                    setBaseAccoIsOpen(true);
                                    scrollTo(baseAccoRef);
                                }}
                            >
                                Default
                            </button>
                            <button
                                onClick={() => {  
                                    setNetworkAccoIsOpen(true);
                                    scrollTo(networkAccoRef);
                                }}
                            >
                                Network
                            </button>
                            <button
                                onClick={() => {  
                                    setSecurityAccoIsOpen(true);
                                    scrollTo(securityAccoRef);
                                }}
                            >
                                Security
                            </button>
                            <button
                                onClick={() => {  
                                    setDNSAccoIsOpen(true);
                                    scrollTo(dnsAccoRef);
                                }}
                            >
                                DNS
                            </button>
                            <button
                                onClick={() => {  
                                    setServiceAccoIsOpen(true);
                                    scrollTo(serviceAccoRef);
                                }}
                            >
                                Service
                            </button>

                            
                            
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Expand ALL Button */

                                    setBaseAccoIsOpen(true);
                                    setNetworkAccoIsOpen(true);
                                    setSecurityAccoIsOpen(true);
                                    setDNSAccoIsOpen(true);
                                    setServiceAccoIsOpen(true);
                                    
                                }}
                            >
                                Expand ALL
                            </button>
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Collapse ALL Button */

                                    setBaseAccoIsOpen(false);
                                    setNetworkAccoIsOpen(false);
                                    setSecurityAccoIsOpen(false);
                                    setDNSAccoIsOpen(false);
                                    setServiceAccoIsOpen(false);
                                    
                                }}
                            >
                                Collapse ALL
                            </button>
                        </>
                    )
                }
            </aside>

            {
            
                !stickySideAccoOpen && (

                    <button
                        className="sticky-side-edge-handle outside"
                        onClick={() => setStickySideAccoOpen(true)}
                        aria-label="Open side menu"
                    >
                        ❮
                    </button>
                )
            }

            {/** Document the arguments that cannot be retrieved in the guidance */}

            {
                isPopupOpen && 

                    <InfoDialog
                        title="Notice: VPC Endpoint"
                        description={
                            <>
                                The following arguments are not supported by the Describe API.<br />
                                They must be entered manually when retrieving existing resources.
                            </>
                        }
                    >
                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Default Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>auto_accept</li>
                        </ul>
                        
                        <p style={{ fontSize: "13px", color: "#555", fontFamily: "Verdana", marginTop:"40px", marginBottom: "20px" }}>
                            Ensure that unintended issues do not occur ✅
                        </p>

                    </InfoDialog>
            }

            {/** ✨ id 파라미터가 테라폼 독점 식별 값이 아닌 경우 <form>..</form> 태그만 사용한다. */}

            <form onSubmit={handleSubmit(handleFormSubmit, handleFormInvalid)} className="aws-resource-create-page-accordion-wrapper">

                {/** Declaration section - Accordion */}

                <Accordion expanded={baseAccoIsOpen} onChange={() => setBaseAccoIsOpen((prev) => !prev)} ref={baseAccoRef}>

                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Default Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="Valid values are Gateway, GatewayLoadBalancer, Interface, Resource, and ServiceNetwork, and the default value is Gateway." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    vpc_endpoint_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='vpc_endpoint_type'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="This parameter specifies the type of the VPC endpoint."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    // marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="It is a required value for all VPC endpoint configurations." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    vpc_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='vpc_id'
                            label='required'
                            // label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="This parameter specifies the ID of the VPC in which the endpoint is created."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    // marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Automatic acceptance is supported only when the VPC endpoint and the service are in the same AWS account." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    auto_accept
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='auto_accept'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="This parameter determines whether the VPC endpoint connection request is automatically accepted."
                            type='switch'
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    // marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Defaults to the Region set in the provider configuration." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    region
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>                    

                        <ControlledTextField
                            name='region'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Region where this resource will be managed."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Specify a map of tags to assign to the resource." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    tags
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='tags_for_trigger'
                            label='Tag setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setTagsSwitchValues(e.target.checked);
                            }}
                            type='switch'
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        {
                            tagsSwitchValues ? (
                                <>
                                    {
                                        tagsFields.map((field, index) => (
                                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                <ControlledTextField
                                                    name={`tags.${index}.key`}
                                                    label='required'
                                                    control={control}
                                                    onChange={(e) => {
                                                        tagsInputValuesRef.current[index].key = e.target.value;
                                                    }}
                                                    onBlur={() => {
                                                        const value = tagsInputValuesRef.current[index].key;

                                                        handleFieldCommit([
                                                            { index, name: `tags.${index}.key`, value: value || '', setter: setTagsInputValues, ref: tagsInputValuesRef }
                                                        ], setValue)
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === tagsLastIndex ? 'Tags with matching keys override provider-level default_tags.' : undefined}
                                                    idPrefix={formId.toString()}
                                                    sx={{
                                                        '& .MuiFormHelperText-root': {
                                                            marginTop: '10px',
                                                            fontSize: '0.65rem'
                                                        }
                                                    }}
                                                />
                                                <ControlledTextField
                                                    name={`tags.${index}.value`}
                                                    label='optional'
                                                    control={control}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === tagsLastIndex ? `(Up to ${50 - tagsInputValuesRef.current.length} can be added)` : undefined}
                                                    idPrefix={formId.toString()}
                                                    sx={{
                                                        '& .MuiFormHelperText-root': {
                                                            marginTop: '10px',
                                                            fontSize: '0.65rem'
                                                        }
                                                    }}
                                                />
                                                <Button
                                                    variant="outlined"
                                                    color="error"
                                                    onClick={() => {
                                                        const activeElement = document.activeElement as HTMLElement | null;

                                                        if (tagsFields.length >= 2) {
                                                            tagsRemove(index);

                                                            tagsInputValuesRef.current.splice(index, 1);

                                                            setTagsInputValues((prev) => {
                                                                const newArr = [...prev];
                                                                newArr.splice(index, 1);
                                                                return newArr;
                                                            });
                                                        }
                                                        setTimeout(() => {
                                                            if (activeElement) {
                                                                activeElement.focus();
                                                            }
                                                        }, 0);
                                                    }}
                                                    disabled={tagsFields.length === 1 || (index === 0 && tagsFields.length >= 2)}
                                                    sx={{
                                                        marginTop: '10px',
                                                        whiteSpace: 'nowrap',
                                                        height: 'fit-content',
                                                        textTransform: 'none'
                                                    }}
                                                    >
                                                        Remove
                                                </Button>
                                            </Box>
                                        ))
                                    }
                                
                                    <Button 
                                        onClick={() => {
                                            const activeElement = document.activeElement as HTMLElement | null;

                                            const len = tagsFields.length;

                                            if (len <= 49) {
                                                tagsAppend({ key: '', value: '' });

                                                tagsInputValuesRef.current.push({ key: '', value: '' });
                                                
                                                setTagsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={tagsFields.length >= 50 }
                                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                                    >
                                        Add
                                    </Button>
                                </>
                            )
                            :
                            <Box></Box>
                        }

                        {/* form-end-default */}

                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={networkAccoIsOpen} onChange={() => setNetworkAccoIsOpen((prev) => !prev)} ref={networkAccoRef}>
                    
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Network Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="Supported values are ipv4, dualstack, and ipv6." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ip_address_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='ip_address_type'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="This parameter specifies the IP address type used by the VPC endpoint."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    // marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="It is applicable only to Gateway-type endpoints." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    route_table_ids
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            routeTableIdsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`route_table_ids.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            routeTableIdsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = routeTableIdsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `route_table_ids.${index}.key`, value: value || '', setter: setRouteTableIdsInputValues, ref: routeTableIdsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === routeTableIdsLastIndex ? `This parameter specifies one or more route table IDs associated with the VPC endpoint. a maximum of 999999 items is allowed. (up to ${999999 - routeTableIdsInputValuesRef.current.length} more items can be added)` : undefined}
                                        idPrefix={formId.toString()}
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        onClick={() => {
                                            const activeElement = document.activeElement as HTMLElement | null;
                                                
                                            if (routeTableIdsFields.length >= 2) {
                                                routeTableIdsRemove(index);
                                                    
                                                routeTableIdsInputValuesRef.current.splice(index, 1);
                                                    
                                                setRouteTableIdsInputValues((prev) => {
                                                    const newArr = [...prev];
                                                    newArr.splice(index, 1);
                                                    return newArr;
                                                });
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={routeTableIdsFields.length === 1 || (index === 0 && routeTableIdsFields.length >= 2)}
                                        sx={{
                                            marginTop: '10px',
                                            whiteSpace: 'nowrap',
                                            height: 'fit-content',
                                            textTransform: 'none'
                                        }}
                                        >
                                            Remove
                                    </Button>
                                </Box>  
                            ))
                        }
                                
                        <Button 
                            onClick={() => {
                                const activeElement = document.activeElement as HTMLElement | null;
                                if (routeTableIdsFields.length < 999999) {
                                    routeTableIdsAppend({ key: '', value: '' });
                                    
                                    routeTableIdsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setRouteTableIdsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={routeTableIdsFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="It applies to GatewayLoadBalancer and Interface endpoints, and Interface-type endpoints require at least one subnet to function." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    subnet_ids
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            subnetIdsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`subnet_ids.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            subnetIdsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = subnetIdsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `subnet_ids.${index}.key`, value: value || '', setter: setSubnetIdsInputValues, ref: subnetIdsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === subnetIdsLastIndex ? `This parameter specifies one or more subnet IDs in which network interfaces for the VPC endpoint are created. a maximum of 15 items is allowed. (up to ${15 - subnetIdsInputValuesRef.current.length} more items can be added)` : undefined}
                                        idPrefix={formId.toString()}
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        onClick={() => {
                                            const activeElement = document.activeElement as HTMLElement | null;
                                                
                                            if (subnetIdsFields.length >= 2) {
                                                subnetIdsRemove(index);
                                                    
                                                subnetIdsInputValuesRef.current.splice(index, 1);
                                                    
                                                setSubnetIdsInputValues((prev) => {
                                                    const newArr = [...prev];
                                                    newArr.splice(index, 1);
                                                    return newArr;
                                                });
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={subnetIdsFields.length === 1 || (index === 0 && subnetIdsFields.length >= 2)}
                                        sx={{
                                            marginTop: '10px',
                                            whiteSpace: 'nowrap',
                                            height: 'fit-content',
                                            textTransform: 'none'
                                        }}
                                        >
                                            Remove
                                    </Button>
                                </Box>  
                            ))
                        }
                                
                        <Button 
                            onClick={() => {
                                const activeElement = document.activeElement as HTMLElement | null;
                                if (subnetIdsFields.length < 15) {
                                    subnetIdsAppend({ key: '', value: '' });
                                    
                                    subnetIdsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setSubnetIdsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={subnetIdsFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="An IPv4 address must be provided when the VPC endpoint supports IPv4." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ipv4
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ipv4Fields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ipv4.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ipv4InputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ipv4InputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ipv4.${index}.key`, value: value || '', setter: setIpv4InputValues, ref: ipv4InputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ipv4LastIndex ? `This parameter specifies the IPv4 address to assign to the VPC endpoint network interface within the subnet. a maximum of 30 items is allowed. (up to ${30 - ipv4InputValuesRef.current.length} more items can be added)` : undefined}
                                        idPrefix={formId.toString()}
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        onClick={() => {
                                            const activeElement = document.activeElement as HTMLElement | null;
                                                
                                            if (ipv4Fields.length >= 2) {
                                                ipv4Remove(index);
                                                    
                                                ipv4InputValuesRef.current.splice(index, 1);
                                                    
                                                setIpv4InputValues((prev) => {
                                                    const newArr = [...prev];
                                                    newArr.splice(index, 1);
                                                    return newArr;
                                                });
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={ipv4Fields.length === 1 || (index === 0 && ipv4Fields.length >= 2)}
                                        sx={{
                                            marginTop: '10px',
                                            whiteSpace: 'nowrap',
                                            height: 'fit-content',
                                            textTransform: 'none'
                                        }}
                                        >
                                            Remove
                                    </Button>
                                </Box>  
                            ))
                        }
                                
                        <Button 
                            onClick={() => {
                                const activeElement = document.activeElement as HTMLElement | null;
                                if (ipv4Fields.length < 30) {
                                    ipv4Append({ key: '', value: '' });
                                    
                                    ipv4InputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setIpv4InputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ipv4Fields.length === 30}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="An IPv6 address must be provided when the VPC endpoint supports IPv6." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ipv6
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ipv6Fields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ipv6.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ipv6InputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ipv6InputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ipv6.${index}.key`, value: value || '', setter: setIpv6InputValues, ref: ipv6InputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ipv6LastIndex ? `This parameter specifies the IPv6 address to assign to the VPC endpoint network interface within the subnet. a maximum of 30 items is allowed. (up to ${30 - ipv6InputValuesRef.current.length} more items can be added)` : undefined}
                                        idPrefix={formId.toString()}
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        onClick={() => {
                                            const activeElement = document.activeElement as HTMLElement | null;
                                                
                                            if (ipv6Fields.length >= 2) {
                                                ipv6Remove(index);
                                                    
                                                ipv6InputValuesRef.current.splice(index, 1);
                                                    
                                                setIpv6InputValues((prev) => {
                                                    const newArr = [...prev];
                                                    newArr.splice(index, 1);
                                                    return newArr;
                                                });
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={ipv6Fields.length === 1 || (index === 0 && ipv6Fields.length >= 2)}
                                        sx={{
                                            marginTop: '10px',
                                            whiteSpace: 'nowrap',
                                            height: 'fit-content',
                                            textTransform: 'none'
                                        }}
                                        >
                                            Remove
                                    </Button>
                                </Box>  
                            ))
                        }
                                
                        <Button 
                            onClick={() => {
                                const activeElement = document.activeElement as HTMLElement | null;
                                if (ipv6Fields.length < 30) {
                                    ipv6Append({ key: '', value: '' });
                                    
                                    ipv6InputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setIpv6InputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ipv6Fields.length === 30}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="The specified subnet must also be included in the subnet_ids argument." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    subnet_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            subnetIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`subnet_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            subnetIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = subnetIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `subnet_id.${index}.key`, value: value || '', setter: setSubnetIdInputValues, ref: subnetIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === subnetIdLastIndex ? `This parameter specifies the ID of the subnet in which the VPC endpoint network interface is configured. a maximum of 60 items is allowed. (up to ${60 - subnetIdInputValuesRef.current.length} more items can be added)` : undefined}
                                        idPrefix={formId.toString()}
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        onClick={() => {
                                            const activeElement = document.activeElement as HTMLElement | null;
                                                
                                            if (subnetIdFields.length >= 2) {
                                                subnetIdRemove(index);
                                                    
                                                subnetIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setSubnetIdInputValues((prev) => {
                                                    const newArr = [...prev];
                                                    newArr.splice(index, 1);
                                                    return newArr;
                                                });
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={subnetIdFields.length === 1 || (index === 0 && subnetIdFields.length >= 2)}
                                        sx={{
                                            marginTop: '10px',
                                            whiteSpace: 'nowrap',
                                            height: 'fit-content',
                                            textTransform: 'none'
                                        }}
                                        >
                                            Remove
                                    </Button>
                                </Box>  
                            ))
                        }
                                
                        <Button 
                            onClick={() => {
                                const activeElement = document.activeElement as HTMLElement | null;
                                if (subnetIdFields.length < 60) {
                                    subnetIdAppend({ key: '', value: '' });
                                    
                                    subnetIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setSubnetIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={subnetIdFields.length === 60}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                        >
                            Add
                        </Button>

                        {/* form-end-network */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={securityAccoIsOpen} onChange={() => setSecurityAccoIsOpen((prev) => !prev)} ref={securityAccoRef}>
                    
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Security Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="If not specified, full access is granted by default, and policy support depends on the endpoint type (Gateway and some Interface endpoints)." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    policy
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='policy'
                            // label='required'
                            label='optional'
                            control={control}
                            multiline={true}
                            rows={4}
                            onKeyDown={(e) => {
                                if (e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="This parameter specifies an IAM policy, provided as a JSON-formatted string, that controls access to the service through the VPC endpoint."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiInputBase-input': {
                                    resize: 'vertical'
                                },
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    // marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="It applies only to Interface-type endpoints, and if no security groups are specified, the VPC’s default security group is used." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    security_group_ids
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            securityGroupIdsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`security_group_ids.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            securityGroupIdsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = securityGroupIdsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `security_group_ids.${index}.key`, value: value || '', setter: setSecurityGroupIdsInputValues, ref: securityGroupIdsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === securityGroupIdsLastIndex ? `This parameter specifies one or more security group IDs to associate with the network interface of the VPC endpoint. a maximum of 30 items is allowed. (up to ${30 - securityGroupIdsInputValuesRef.current.length} more items can be added)` : undefined}
                                        idPrefix={formId.toString()}
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        onClick={() => {
                                            const activeElement = document.activeElement as HTMLElement | null;
                                                
                                            if (securityGroupIdsFields.length >= 2) {
                                                securityGroupIdsRemove(index);
                                                    
                                                securityGroupIdsInputValuesRef.current.splice(index, 1);
                                                    
                                                setSecurityGroupIdsInputValues((prev) => {
                                                    const newArr = [...prev];
                                                    newArr.splice(index, 1);
                                                    return newArr;
                                                });
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={securityGroupIdsFields.length === 1 || (index === 0 && securityGroupIdsFields.length >= 2)}
                                        sx={{
                                            marginTop: '10px',
                                            whiteSpace: 'nowrap',
                                            height: 'fit-content',
                                            textTransform: 'none'
                                        }}
                                        >
                                            Remove
                                    </Button>
                                </Box>  
                            ))
                        }
                                
                        <Button 
                            onClick={() => {
                                const activeElement = document.activeElement as HTMLElement | null;
                                if (securityGroupIdsFields.length < 30) {
                                    securityGroupIdsAppend({ key: '', value: '' });
                                    
                                    securityGroupIdsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setSecurityGroupIdsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={securityGroupIdsFields.length === 30}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                        >
                            Add
                        </Button>

                        {/* form-end-security */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={dnsAccoIsOpen} onChange={() => setDNSAccoIsOpen((prev) => !prev)} ref={dnsAccoRef}>
                    
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>DNS Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="Valid values are ipv4, dualstack, service-defined, and ipv6." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    dns_record_ip_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='dns_record_ip_type'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="This parameter specifies the type of DNS records created for the VPC endpoint."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    // marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="It applies to Interface-type endpoints for AWS and AWS Marketplace services, is commonly enabled to allow automatic service resolution within the VPC, and defaults to false." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    private_dns_enabled
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='private_dns_enabled'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="This parameter specifies whether a private hosted zone is associated with the VPC for the VPC endpoint."
                            type='switch'
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    // marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="It applies only to Interface endpoints for services that support both Gateway and Interface endpoints, requires private_dns_enabled to be set to true, and defaults to false." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    private_dns_only_for_inbound_resolver_endpoint
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='private_dns_only_for_inbound_resolver_endpoint'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="This parameter specifies whether private DNS is enabled only for inbound resolver endpoints."
                            type='switch'
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    // marginBottom: '10px',
                                    marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        {/* form-end-dns */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={serviceAccoIsOpen} onChange={() => setServiceAccoIsOpen((prev) => !prev)} ref={serviceAccoRef}>
                    
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Service Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="Exactly one of resource_configuration_arn, service_name, or service_network_arn must be specified." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    resource_configuration_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='resource_configuration_arn'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="This parameter specifies the ARN of the Resource Configuration that the VPC endpoint connects to."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    // marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="For AWS services, the name typically follows the format com.amazonaws.<region>.<service>, with certain exceptions such as SageMaker AI Notebook, and exactly one of resource_configuration_arn, service_name, or service_network_arn must be specified." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    service_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='service_name'
                            label='required'
                            // label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="This parameter specifies the name of the service to which the VPC endpoint connects."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    // marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Exactly one of resource_configuration_arn, service_name, or service_network_arn must be specified." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    service_network_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='service_network_arn'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="This parameter specifies the ARN of the Service Network that the VPC endpoint connects to."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    // marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="When set, the endpoint connects to the service in the specified region and is applicable only to Interface-type endpoints." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    service_region
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='service_region'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="This parameter specifies the AWS region of the service that the VPC endpoint connects to."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    // marginBottom: '10px',
                                    marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        {/* form-end-service */}
                        
                    </AccordionDetails>
                </Accordion>

                {/*
                
                    파라미터 스펙

                    

                    아코디언 목록

                */}

                <div style={{ display: 'flex', gap: 25, marginTop: 16, justifyContent: 'center' }}>
                    <Button type="submit" variant="outlined" aria-label="save form" sx={{ textTransform: 'none', minWidth: 80 }}>Save</Button>
                    <Button variant="outlined" color="error" onClick={handleFormDelete} sx={{ textTransform: 'none', minWidth: 80 }}>Delete</Button>
                </div>
            </form>
        </>
    );
}, (prevProps, nextProps) => {
    return prevProps.formId === nextProps.formId;
});

export default AwsVpcEndpointCreateForm;
