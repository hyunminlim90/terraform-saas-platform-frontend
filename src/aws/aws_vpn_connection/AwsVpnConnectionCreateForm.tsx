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

const AwsVpnConnectionCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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
    const [gatewayAccoIsOpen, setGatewayAccoIsOpen] = React.useState<boolean>(false);
    const [networkAccoIsOpen, setNetworkAccoIsOpen] = React.useState<boolean>(false);
    const [routingAccoIsOpen, setRoutingAccoIsOpen] = React.useState<boolean>(false);
    const [securityAccoIsOpen, setSecurityAccoIsOpen] = React.useState<boolean>(false);
    const [tunnelAccoIsOpen, setTunnelAccoIsOpen] = React.useState<boolean>(false);
    const [ikeAccoIsOpen, setIKEAccoIsOpen] = React.useState<boolean>(false);
    const [rekeyAccoIsOpen, setRekeyAccoIsOpen] = React.useState<boolean>(false);
    const [loggingAccoIsOpen, setLoggingAccoIsOpen] = React.useState<boolean>(false);




    {/** Accordion Dom Ref */}

    const baseAccoRef     = React.useRef<HTMLDivElement>(null);
    const gatewayAccoRef = React.useRef<HTMLDivElement>(null);
    const networkAccoRef = React.useRef<HTMLDivElement>(null);
    const routingAccoRef = React.useRef<HTMLDivElement>(null);
    const securityAccoRef = React.useRef<HTMLDivElement>(null);
    const tunnelAccoRef = React.useRef<HTMLDivElement>(null);
    const ikeAccoRef = React.useRef<HTMLDivElement>(null);
    const rekeyAccoRef = React.useRef<HTMLDivElement>(null);
    const loggingAccoRef = React.useRef<HTMLDivElement>(null);
    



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

            ...(location.pathname === '/aws/resource/create' && {vpn_connection_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            tunnel1_ike_versions: filterParams(serializeKeyParams(formData?.tunnel1_ike_versions)),
            tunnel1_phase1_encryption_algorithms: filterParams(serializeKeyParams(formData?.tunnel1_phase1_encryption_algorithms)),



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

            tunnel1_ike_versions: parseKeyValueParams(formData?.tunnel1_ike_versions),
            tunnel1_phase1_encryption_algorithms: parseKeyValueParams(formData?.tunnel1_phase1_encryption_algorithms),



            /** Convert to boolean value (due to a library issue) */

            

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: safeArray(formData?.tags).some((value: any) => isMeaningfulValue(value))
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {

            /** Accepted types include: string, boolean, list, and object */

            customer_gateway_id : '',
            enable_acceleration : false,
            local_ipv4_network_cidr : '',
            local_ipv6_network_cidr : '',
            outside_ip_address_type : '',
            preshared_key_storage : '',
            region : '',
            remote_ipv4_network_cidr : '',
            remote_ipv6_network_cidr : '',
            static_routes_only : false,
            transit_gateway_id : '',
            transport_transit_gateway_attachment_id : '',
            tunnel1_dpd_timeout_action : '',
            tunnel1_dpd_timeout_seconds : '',
            tunnel1_enable_tunnel_lifecycle_control : false,
            tunnel1_ike_versions : [''],
            tunnel1_inside_cidr : '',
            tunnel1_inside_ipv6_cidr : '',
            tunnel1_phase1_dh_group_numbers : [''],
            tunnel1_phase1_encryption_algorithms : [''],
            tunnel1_phase1_integrity_algorithms : [''],
            tunnel1_phase1_lifetime_seconds : '',
            tunnel1_phase2_dh_group_numbers : [''],
            tunnel1_phase2_encryption_algorithms : [''],
            tunnel1_phase2_integrity_algorithms : [''],
            tunnel1_phase2_lifetime_seconds : '',
            tunnel1_preshared_key : '',
            tunnel1_rekey_fuzz_percentage : '',
            tunnel1_rekey_margin_time_seconds : '',
            tunnel1_replay_window_size : '',
            tunnel1_startup_action : '',
            tunnel2_dpd_timeout_action : '',
            tunnel2_dpd_timeout_seconds : '',
            tunnel2_enable_tunnel_lifecycle_control : false,
            tunnel2_ike_versions : [''],
            tunnel2_inside_cidr : '',
            tunnel2_inside_ipv6_cidr : '',
            tunnel2_phase1_dh_group_numbers : [''],
            tunnel2_phase1_encryption_algorithms : [''],
            tunnel2_phase1_integrity_algorithms : [''],
            tunnel2_phase1_lifetime_seconds : '',
            tunnel2_phase2_dh_group_numbers : [''],
            tunnel2_phase2_encryption_algorithms : [''],
            tunnel2_phase2_integrity_algorithms : [''],
            tunnel2_phase2_lifetime_seconds : '',
            tunnel2_preshared_key : '',
            tunnel2_rekey_fuzz_percentage : '',
            tunnel2_rekey_margin_time_seconds : '',
            tunnel2_replay_window_size : '',
            tunnel2_startup_action : '',
            tunnel_bandwidth : '',
            tunnel_inside_ip_version : '',
            type : '',
            vpn_gateway_id : '',
            tunnel1_log_enabled : false,
            tunnel1_log_group_arn : '',
            tunnel1_log_output_format : '',    
            tunnel2_log_enabled : false,
            tunnel2_log_group_arn : '',
            tunnel2_log_output_format : '',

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
        fields: tunnel1IkeVersionsFields,
        append: tunnel1IkeVersionsAppend,
        remove: tunnel1IkeVersionsRemove
    } = useFieldArray({
        control,
        name: 'tunnel1_ike_versions'
    });
        
    const tunnel1IkeVersionsLastIndex      = tunnel1IkeVersionsFields.length - 1;
    const tunnel1IkeVersionsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.tunnel1_ike_versions || [{ key: '', value: '' }]);
    const [tunnel1IkeVersionsInputValues, setTunnel1IkeVersionsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.tunnel1_ike_versions || [{ key: '', value: '' }]);

    // const tunnel1IkeVersionsConditionalFields = (formData: any) => {
    //     return tunnel1IkeVersionsSwitchValues ? 
    //         [
    //             ...formData.tunnel1_ike_versions.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `tunnel1_ike_versions.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setIKEAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: tunnel1Phase1EncryptionAlgorithmsFields,
        append: tunnel1Phase1EncryptionAlgorithmsAppend,
        remove: tunnel1Phase1EncryptionAlgorithmsRemove
    } = useFieldArray({
        control,
        name: 'tunnel1_phase1_encryption_algorithms'
    });
        
    const tunnel1Phase1EncryptionAlgorithmsLastIndex      = tunnel1Phase1EncryptionAlgorithmsFields.length - 1;
    const tunnel1Phase1EncryptionAlgorithmsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.tunnel1_phase1_encryption_algorithms || [{ key: '', value: '' }]);
    const [tunnel1Phase1EncryptionAlgorithmsInputValues, setTunnel1Phase1EncryptionAlgorithmsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.tunnel1_phase1_encryption_algorithms || [{ key: '', value: '' }]);

    // const tunnel1Phase1EncryptionAlgorithmsConditionalFields = (formData: any) => {
    //     return tunnel1Phase1EncryptionAlgorithmsSwitchValues ? 
    //         [
    //             ...formData.tunnel1_phase1_encryption_algorithms.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `tunnel1_phase1_encryption_algorithms.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setIKEAccoIsOpen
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

                

            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                // ...tunnel1IkeVersionsConditionalFields(formData),
                // ...tunnel1Phase1EncryptionAlgorithmsConditionalFields(formData),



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
                                    setGatewayAccoIsOpen(true);
                                    scrollTo(gatewayAccoRef);
                                }}
                            >
                                Gateway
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
                                    setRoutingAccoIsOpen(true);
                                    scrollTo(routingAccoRef);
                                }}
                            >
                                Routing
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
                                    setTunnelAccoIsOpen(true);
                                    scrollTo(tunnelAccoRef);
                                }}
                            >
                                Tunnel
                            </button>
                            <button
                                onClick={() => {  
                                    setIKEAccoIsOpen(true);
                                    scrollTo(ikeAccoRef);
                                }}
                            >
                                IKE
                            </button>
                            <button
                                onClick={() => {  
                                    setRekeyAccoIsOpen(true);
                                    scrollTo(rekeyAccoRef);
                                }}
                            >
                                Rekey
                            </button>
                            <button
                                onClick={() => {  
                                    setLoggingAccoIsOpen(true);
                                    scrollTo(loggingAccoRef);
                                }}
                            >
                                Logging
                            </button>
                            


                            
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Expand ALL Button */

                                    setBaseAccoIsOpen(true);
                                    setGatewayAccoIsOpen(true);
                                    setNetworkAccoIsOpen(true);
                                    setRoutingAccoIsOpen(true);
                                    setSecurityAccoIsOpen(true);
                                    setTunnelAccoIsOpen(true);
                                    setIKEAccoIsOpen(true);
                                    setRekeyAccoIsOpen(true);
                                    setLoggingAccoIsOpen(true);
                                    
                                }}
                            >
                                Expand ALL
                            </button>
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Collapse ALL Button */

                                    setBaseAccoIsOpen(false);
                                    setGatewayAccoIsOpen(false);
                                    setNetworkAccoIsOpen(false);
                                    setRoutingAccoIsOpen(false);
                                    setSecurityAccoIsOpen(false);
                                    setTunnelAccoIsOpen(false);
                                    setIKEAccoIsOpen(false);
                                    setRekeyAccoIsOpen(false);
                                    setLoggingAccoIsOpen(false);
                                    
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

            {/* {
                isPopupOpen && 

                    <InfoDialog
                        title="Notice: ECS Task Definition"
                        description={
                            <>
                                The following arguments are not supported by the Describe API.<br />
                                They must be entered manually when retrieving existing resources.
                            </>
                        }
                    >
                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            {{___아코디언명___}} Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>{{___파라미터명___}}</li>
                        </ul>
                        
                        <p style={{ fontSize: "13px", color: "#555", fontFamily: "Verdana", marginTop:"40px", marginBottom: "20px" }}>
                            Ensure that unintended issues do not occur ✅
                        </p>

                    </InfoDialog>
            } */}

            {/** ✨ id 파라미터가 테라폼 독점 식별 값이 아닌 경우 <form>..</form> 태그만 사용한다. */}
            {
                location.pathname === '/aws/resource/create' ?
                    (
                        <>
                            <form onSubmit={handleSubmit(handleFormSubmit, handleFormInvalid)} className="aws-resource-create-page-accordion-wrapper">

                                {/** Declaration section - Accordion */}

                                <Accordion expanded={baseAccoIsOpen} onChange={() => setBaseAccoIsOpen((prev) => !prev)} ref={baseAccoRef}>

                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>Default Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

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

                                <Accordion expanded={gatewayAccoIsOpen} onChange={() => setGatewayAccoIsOpen((prev) => !prev)} ref={gatewayAccoRef}>
                            
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>Gateway Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                                        <Tooltip title="This value identifies the on-premises or third-party gateway device associated with the VPN." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    customer_gateway_id
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='customer_gateway_id'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="The ID of the customer gateway that serves as the external endpoint for the VPN connection."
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

                                        <Tooltip title="This parameter is used when integrating the VPN connection with a Transit Gateway–based network architecture." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    transit_gateway_id
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='transit_gateway_id'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the ID of the EC2 Transit Gateway to which the VPN connection is associated."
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

                                        <Tooltip title="This parameter is required only when outside_ip_address_type is set to PrivateIpv4 and must be obtained through a data source." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    transport_transit_gateway_attachment_id
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='transport_transit_gateway_attachment_id'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the ID of the Transit Gateway attachment that connects the Transit Gateway to a Direct Connect Gateway for the VPN connection."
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

                                        <Tooltip title="Currently, AWS supports only the ipsec.1 connection type for Site-to-Site VPN connections." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    type
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='type'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter specifies the type of the VPN connection to be created."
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

                                        <Tooltip title="It is used when the VPN connection is terminated on a Virtual Private Gateway rather than a Transit Gateway." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    vpn_gateway_id
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='vpn_gateway_id'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter specifies the identifier of the Virtual Private Gateway to associate with the VPN connection."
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

                                        <Tooltip title="The feature is supported only when the VPN connection is associated with an EC2 Transit Gateway." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    enable_acceleration
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='enable_acceleration'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            helperText="This parameter specifies whether to enable acceleration for the VPN connection."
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





                                        {/* form-end-gateway */}
                                        
                                    </AccordionDetails>
                                </Accordion>

                                <Accordion expanded={networkAccoIsOpen} onChange={() => setNetworkAccoIsOpen((prev) => !prev)} ref={networkAccoRef}>
                            
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>Network Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                                        <Tooltip title="This value defines the address range from which traffic is permitted to originate on the customer side of the connection." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    local_ipv4_network_cidr
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='local_ipv4_network_cidr'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the IPv4 CIDR block that represents the customer gateway (on-premises) network for the VPN connection."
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

                                        <Tooltip title="This setting defines the IPv6 address range from which traffic may originate on the customer side of the VPN." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    local_ipv6_network_cidr
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='local_ipv6_network_cidr'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the IPv6 CIDR block that represents the customer gateway (on-premises) network for the VPN connection."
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

                                        <Tooltip title="Valid values are PublicIpv4 and PrivateIpv4, with PublicIpv4 as the default." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    outside_ip_address_type
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='outside_ip_address_type'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies whether the VPN connection uses a public Site-to-Site VPN over the internet or a private Site-to-Site VPN over AWS Direct Connect."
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

                                        <Tooltip title="This setting defines the address range within AWS that is reachable through the VPN tunnel, with a default of 0.0.0.0/0." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    remote_ipv4_network_cidr
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='remote_ipv4_network_cidr'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the IPv4 CIDR block that represents the AWS-side network for the VPN connection."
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

                                        <Tooltip title="This parameter defines the IPv6 address range within AWS that is reachable through the VPN tunnel, with a default value of ::/0." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    remote_ipv6_network_cidr
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='remote_ipv6_network_cidr'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the IPv6 CIDR block that represents the AWS-side network for the VPN connection."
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





                                        {/* form-end-network */}
                                        
                                    </AccordionDetails>
                                </Accordion>

                                <Accordion expanded={routingAccoIsOpen} onChange={() => setRoutingAccoIsOpen((prev) => !prev)} ref={routingAccoRef}>
                            
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>Routing Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                                        <Tooltip title="Static routes are required for devices that do not support BGP." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    static_routes_only
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='static_routes_only'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            helperText="This parameter specifies whether the VPN connection uses only static routes."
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





                                        {/* form-end-routing */}
                                        
                                    </AccordionDetails>
                                </Accordion>

                                <Accordion expanded={securityAccoIsOpen} onChange={() => setSecurityAccoIsOpen((prev) => !prev)} ref={securityAccoRef}>
                            
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>Security Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                                        <Tooltip title="The PSK can be stored either directly within the Site-to-Site VPN service (Standard) or securely managed in AWS Secrets Manager (SecretsManager)." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    preshared_key_storage
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='preshared_key_storage'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter specifies how the pre-shared key (PSK) used for VPN authentication is stored."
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

                                        <Tooltip title="The key must be between 8 and 64 characters in length, must not begin with zero (0), and may contain only alphanumeric characters, periods (.), and underscores (_)." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_preshared_key
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_preshared_key'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter specifies the pre-shared key used to authenticate the first VPN tunnel."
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

                                        <Tooltip title="The key must be between 8 and 64 characters in length, must not begin with zero, and may include only alphanumeric characters, periods (.), and underscores (_)." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_preshared_key
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_preshared_key'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter defines the pre-shared key used to authenticate the second VPN tunnel."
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





                                        {/* form-end-security */}
                                        
                                    </AccordionDetails>
                                </Accordion>

                                <Accordion expanded={tunnelAccoIsOpen} onChange={() => setTunnelAccoIsOpen((prev) => !prev)} ref={tunnelAccoRef}>
                            
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>Tunnel Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                                        <Tooltip title="The value must be a /30 CIDR block selected from the 169.254.0.0/16 address range." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_inside_cidr
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_inside_cidr'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the CIDR block used for the inside IP addresses of the first VPN tunnel."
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

                                        <Tooltip title="This setting is supported only with EC2 Transit Gateway and must be a /126 CIDR block selected from the local fd00::/8 range." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_inside_ipv6_cidr
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_inside_ipv6_cidr'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the IPv6 CIDR block used for the inside IP addresses of the first VPN tunnel."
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

                                        <Tooltip title="By default, the customer gateway initiates the IKE negotiation, but setting the value to start allows AWS to initiate the negotiation instead, with valid values being add or start." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_startup_action
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_startup_action'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter defines how the first VPN tunnel is initiated during tunnel establishment."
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

                                        <Tooltip title="The value must be a /30 CIDR block selected from the 169.254.0.0/16 address range." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_inside_cidr
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_inside_cidr'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter defines the CIDR block used for the inside IP addresses of the second VPN tunnel."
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

                                        <Tooltip title="It is supported only for EC2 Transit Gateway–based VPN connections and must be defined as a /126 CIDR block within the local fd00::/8 range." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_inside_ipv6_cidr
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_inside_ipv6_cidr'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter specifies the range of inside IPv6 addresses assigned to the second VPN tunnel."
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

                                        <Tooltip title="The default value is ipv4, and ipv6 is supported only when the VPN connection is associated with an EC2 Transit Gateway." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel_inside_ip_version
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel_inside_ip_version'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter specifies whether the VPN tunnels process IPv4 or IPv6 traffic."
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

                                        <Tooltip title="This parameter is optional and defaults to false." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_enable_tunnel_lifecycle_control
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_enable_tunnel_lifecycle_control'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            helperText="Turn on or off the tunnel endpoint lifecycle control feature for the first VPN tunnel."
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

                                        <Tooltip title="This parameter is optional and defaults to false." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_enable_tunnel_lifecycle_control
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_enable_tunnel_lifecycle_control'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            helperText="Enable or disable the tunnel endpoint lifecycle control feature for the second VPN tunnel."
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

                                        <Tooltip title="This parameter is optional, defaults to 30, and must be 30 seconds or higher." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_dpd_timeout_seconds
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_dpd_timeout_seconds'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the number of seconds after which a DPD timeout occurs for the first VPN tunnel."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 999999,
                                                onWheel: (e) => e.currentTarget.blur(),
                                                onKeyDown: (e) => {
                                                    if (['-', 'e', '+'].includes(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }
                                            }}
                                            rules={{
                                                min: {
                                                    value: 0,
                                                    message: 'The minimum value is 0.',
                                                },
                                                max: {
                                                    value: 999999,
                                                    message: 'The maximum value is 999999 seconds.'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        <Tooltip title="This parameter is optional and defaults to 30." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_dpd_timeout_seconds
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_dpd_timeout_seconds'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the number of seconds after which a DPD timeout occurs for the second VPN tunnel."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 999999,
                                                onWheel: (e) => e.currentTarget.blur(),
                                                onKeyDown: (e) => {
                                                    if (['-', 'e', '+'].includes(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }
                                            }}
                                            rules={{
                                                min: {
                                                    value: 0,
                                                    message: 'The minimum value is 0.',
                                                },
                                                max: {
                                                    value: 999999,
                                                    message: 'The maximum value is 999999 seconds.'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        <Tooltip title="Standard supports up to 1.25 Gbps per tunnel, while large supports up to 5 Gbps; this parameter is not supported when vpn_gateway_id is specified or enable_acceleration is true." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel_bandwidth
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel_bandwidth'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the desired bandwidth for the VPN tunnel, either standard or large."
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

                                        





                                        {/* form-end-tunnel */}
                                        
                                    </AccordionDetails>
                                </Accordion>

                                <Accordion expanded={ikeAccoIsOpen} onChange={() => setIKEAccoIsOpen((prev) => !prev)} ref={ikeAccoRef}>
                            
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>IKE Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                                        <Tooltip title="Valid actions include ending the IKE session (clear), taking no action (none), or restarting IKE initiation (restart), with clear as the default." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_dpd_timeout_action
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_dpd_timeout_action'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the action to be taken for the first VPN tunnel when a Dead Peer Detection (DPD) timeout occurs."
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

                                        <Tooltip title="It determines whether the IKE session is cleared, restarted, or left unchanged, with supported values being clear, none, or restart." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_dpd_timeout_action
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_dpd_timeout_action'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter specifies the action to be taken when a Dead Peer Detection (DPD) timeout occurs for the second VPN tunnel."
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

                                        <Tooltip title="By default, the customer gateway initiates the IKE negotiation (add), but setting the value to start allows AWS to initiate the negotiation instead." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_startup_action
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_startup_action'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter determines the action to be taken when establishing the second VPN tunnel, specifically controlling how the IKE negotiation is initiated."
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

                                        <Tooltip title="This parameter is optional, defaults to 28800 seconds, and must be between 900 and 28800 seconds." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_phase1_lifetime_seconds
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_phase1_lifetime_seconds'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the lifetime, in seconds, for phase 1 of the IKE negotiation for the first VPN tunnel."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 28800,
                                                onWheel: (e) => e.currentTarget.blur(),
                                                onKeyDown: (e) => {
                                                    if (['-', 'e', '+'].includes(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }
                                            }}
                                            rules={{
                                                min: {
                                                    value: 0,
                                                    message: 'The minimum value is 0.',
                                                },
                                                max: {
                                                    value: 28800,
                                                    message: 'The maximum value is 28800 seconds.'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        <Tooltip title="This parameter is optional, defaults to 3600 seconds, and must be between 900 and 3600 seconds." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_phase2_lifetime_seconds
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_phase2_lifetime_seconds'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the lifetime, in seconds, for phase 2 of the IKE negotiation for the first VPN tunnel."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 3600,
                                                onWheel: (e) => e.currentTarget.blur(),
                                                onKeyDown: (e) => {
                                                    if (['-', 'e', '+'].includes(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }
                                            }}
                                            rules={{
                                                min: {
                                                    value: 0,
                                                    message: 'The minimum value is 0.',
                                                },
                                                max: {
                                                    value: 3600,
                                                    message: 'The maximum value is 3600 seconds.'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        <Tooltip title="This parameter is optional, defaults to 1024, and must be between 64 and 2048." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_replay_window_size
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_replay_window_size'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the number of packets in the IKE replay window for the first VPN tunnel."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 2048,
                                                onWheel: (e) => e.currentTarget.blur(),
                                                onKeyDown: (e) => {
                                                    if (['-', 'e', '+'].includes(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }
                                            }}
                                            rules={{
                                                min: {
                                                    value: 0,
                                                    message: 'The minimum value is 0.',
                                                },
                                                max: {
                                                    value: 2048,
                                                    message: 'The maximum value is 2048 packets.'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        <Tooltip title="This parameter is optional, defaults to 28800 seconds, and must be between 900 and 28800 seconds." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_phase1_lifetime_seconds
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_phase1_lifetime_seconds'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the lifetime, in seconds, for phase 1 of the IKE negotiation for the second VPN tunnel."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 28800,
                                                onWheel: (e) => e.currentTarget.blur(),
                                                onKeyDown: (e) => {
                                                    if (['-', 'e', '+'].includes(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }
                                            }}
                                            rules={{
                                                min: {
                                                    value: 0,
                                                    message: 'The minimum value is 0.',
                                                },
                                                max: {
                                                    value: 28800,
                                                    message: 'The maximum value is 28800 seconds.'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        <Tooltip title="This parameter is optional, defaults to 3600 seconds, and must be between 900 and 3600 seconds." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_phase2_lifetime_seconds
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_phase2_lifetime_seconds'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the lifetime, in seconds, for phase 2 of the IKE negotiation for the second VPN tunnel."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 3600,
                                                onWheel: (e) => e.currentTarget.blur(),
                                                onKeyDown: (e) => {
                                                    if (['-', 'e', '+'].includes(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }
                                            }}
                                            rules={{
                                                min: {
                                                    value: 0,
                                                    message: 'The minimum value is 0.',
                                                },
                                                max: {
                                                    value: 3600,
                                                    message: 'The maximum value is 3600 seconds.'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        <Tooltip title="This parameter is optional, defaults to 1024, and must be between 64 and 2048." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_replay_window_size
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_replay_window_size'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the number of packets in the IKE replay window for the second VPN tunnel."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 2048,
                                                onWheel: (e) => e.currentTarget.blur(),
                                                onKeyDown: (e) => {
                                                    if (['-', 'e', '+'].includes(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }
                                            }}
                                            rules={{
                                                min: {
                                                    value: 0,
                                                    message: 'The minimum value is 0.',
                                                },
                                                max: {
                                                    value: 2048,
                                                    message: 'The maximum value is 2048 packets.'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        <Tooltip title="This parameter is optional, and valid values are ikev1 or ikev2." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_ike_versions
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        {
                                            tunnel1IkeVersionsFields.map((field, index) => (
                                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                    <ControlledTextField
                                                        name={`tunnel1_ike_versions.${index}.key`}
                                                        label='optional'
                                                        control={control}
                                                        onChange={(e) => {
                                                            tunnel1IkeVersionsInputValuesRef.current[index].key = e.target.value;
                                                        }}
                                                        onBlur={() => {
                                                            const value = tunnel1IkeVersionsInputValuesRef.current[index].key;
                                                        
                                                            handleFieldCommit([
                                                                { index, name: `tunnel1_ike_versions.${index}.key`, value: value || '', setter: setTunnel1IkeVersionsInputValues, ref: tunnel1IkeVersionsInputValuesRef }
                                                            ], setValue)
                                                        }}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                                e.preventDefault();
                                                                (e.target as HTMLInputElement).blur();
                                                            }
                                                        }}
                                                        helperText={index === tunnel1IkeVersionsLastIndex ? `Specify the IKE versions that are permitted for the first VPN tunnel. a maximum of 15 items is allowed. (up to ${15 - tunnel1IkeVersionsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                                
                                                            if (tunnel1IkeVersionsFields.length >= 2) {
                                                                tunnel1IkeVersionsRemove(index);
                                                                    
                                                                tunnel1IkeVersionsInputValuesRef.current.splice(index, 1);
                                                                    
                                                                setTunnel1IkeVersionsInputValues((prev) => {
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
                                                        disabled={tunnel1IkeVersionsFields.length === 1 || (index === 0 && tunnel1IkeVersionsFields.length >= 2)}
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
                                                if (tunnel1IkeVersionsFields.length < 15) {
                                                    tunnel1IkeVersionsAppend({ key: '', value: '' });
                                                    
                                                    tunnel1IkeVersionsInputValuesRef.current.push({ key: '', value: '' });
                                                        
                                                    setTunnel1IkeVersionsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                                }
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={tunnel1IkeVersionsFields.length === 15}
                                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                                        >
                                            Add
                                        </Button>

                                        <Tooltip title="This parameter is optional, and valid values are AES128, AES256, AES128-GCM-16, or AES256-GCM-16." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_phase1_encryption_algorithms
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        {
                                            tunnel1Phase1EncryptionAlgorithmsFields.map((field, index) => (
                                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                    <ControlledTextField
                                                        name={`tunnel1_phase1_encryption_algorithms.${index}.key`}
                                                        label='optional'
                                                        control={control}
                                                        onChange={(e) => {
                                                            tunnel1Phase1EncryptionAlgorithmsInputValuesRef.current[index].key = e.target.value;
                                                        }}
                                                        onBlur={() => {
                                                            const value = tunnel1Phase1EncryptionAlgorithmsInputValuesRef.current[index].key;
                                                        
                                                            handleFieldCommit([
                                                                { index, name: `tunnel1_phase1_encryption_algorithms.${index}.key`, value: value || '', setter: setTunnel1Phase1EncryptionAlgorithmsInputValues, ref: tunnel1Phase1EncryptionAlgorithmsInputValuesRef }
                                                            ], setValue)
                                                        }}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                                e.preventDefault();
                                                                (e.target as HTMLInputElement).blur();
                                                            }
                                                        }}
                                                        helperText={index === tunnel1Phase1EncryptionAlgorithmsLastIndex ? `Specify the encryption algorithms that are permitted for phase 1 IKE negotiations for the first VPN tunnel. a maximum of 15 items is allowed. (up to ${15 - tunnel1Phase1EncryptionAlgorithmsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                                
                                                            if (tunnel1Phase1EncryptionAlgorithmsFields.length >= 2) {
                                                                tunnel1Phase1EncryptionAlgorithmsRemove(index);
                                                                    
                                                                tunnel1Phase1EncryptionAlgorithmsInputValuesRef.current.splice(index, 1);
                                                                    
                                                                setTunnel1Phase1EncryptionAlgorithmsInputValues((prev) => {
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
                                                        disabled={tunnel1Phase1EncryptionAlgorithmsFields.length === 1 || (index === 0 && tunnel1Phase1EncryptionAlgorithmsFields.length >= 2)}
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
                                                if (tunnel1Phase1EncryptionAlgorithmsFields.length < 15) {
                                                    tunnel1Phase1EncryptionAlgorithmsAppend({ key: '', value: '' });
                                                    
                                                    tunnel1Phase1EncryptionAlgorithmsInputValuesRef.current.push({ key: '', value: '' });
                                                        
                                                    setTunnel1Phase1EncryptionAlgorithmsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                                }
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={tunnel1Phase1EncryptionAlgorithmsFields.length === 15}
                                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                                        >
                                            Add
                                        </Button>

                                        





                                        {/* form-end-ike */}
                                        
                                    </AccordionDetails>
                                </Accordion>

                                <Accordion expanded={rekeyAccoIsOpen} onChange={() => setRekeyAccoIsOpen((prev) => !prev)} ref={rekeyAccoRef}>
                            
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>Rekey Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                                        <Tooltip title="This parameter is optional, defaults to 100, and must be between 0 and 100." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_rekey_fuzz_percentage
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_rekey_fuzz_percentage'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the percentage of the rekey window during which the rekey time for the first VPN tunnel is randomly selected."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 100,
                                                onWheel: (e) => e.currentTarget.blur(),
                                                onKeyDown: (e) => {
                                                    if (['-', 'e', '+'].includes(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }
                                            }}
                                            rules={{
                                                min: {
                                                    value: 0,
                                                    message: 'The minimum value is 0.',
                                                },
                                                max: {
                                                    value: 100,
                                                    message: 'The maximum value is 100 percent (%).'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        <Tooltip title="The exact rekey time is randomly selected based on the value of tunnel1_rekey_fuzz_percentage; this parameter is optional, defaults to 540 seconds, and must be between 60 and half of tunnel1_phase2_lifetime_seconds." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_rekey_margin_time_seconds
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_rekey_margin_time_seconds'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the margin time, in seconds, before the phase 2 lifetime expires during which the AWS side of the first VPN connection performs an IKE rekey."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 3333,
                                                onWheel: (e) => e.currentTarget.blur(),
                                                onKeyDown: (e) => {
                                                    if (['-', 'e', '+'].includes(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }
                                            }}
                                            rules={{
                                                min: {
                                                    value: 0,
                                                    message: 'The minimum value is 0.',
                                                },
                                                max: {
                                                    value: 3333,
                                                    message: 'The maximum value is 3333 seconds.'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        <Tooltip title="This parameter is optional, defaults to 100, and must be between 0 and 100." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_rekey_fuzz_percentage
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_rekey_fuzz_percentage'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the percentage of the rekey window during which the rekey time for the second VPN tunnel is randomly selected."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 100,
                                                onWheel: (e) => e.currentTarget.blur(),
                                                onKeyDown: (e) => {
                                                    if (['-', 'e', '+'].includes(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }
                                            }}
                                            rules={{
                                                min: {
                                                    value: 0,
                                                    message: 'The minimum value is 0.',
                                                },
                                                max: {
                                                    value: 100,
                                                    message: 'The maximum value is 100 percent (%).'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        <Tooltip title="The exact rekey time is randomly selected based on tunnel2_rekey_fuzz_percentage; this parameter is optional, defaults to 540 seconds, and must be between 60 and half of tunnel2_phase2_lifetime_seconds." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_rekey_margin_time_seconds
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_rekey_margin_time_seconds'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specify the margin time, in seconds, before the phase 2 lifetime expires during which the AWS side of the second VPN connection performs an IKE rekey."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 3333,
                                                onWheel: (e) => e.currentTarget.blur(),
                                                onKeyDown: (e) => {
                                                    if (['-', 'e', '+'].includes(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }
                                            }}
                                            rules={{
                                                min: {
                                                    value: 0,
                                                    message: 'The minimum value is 0.',
                                                },
                                                max: {
                                                    value: 3333,
                                                    message: 'The maximum value is 3333 seconds.'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />





                                        {/* form-end-rekey */}
                                        
                                    </AccordionDetails>
                                </Accordion>

                                <Accordion expanded={loggingAccoIsOpen} onChange={() => setLoggingAccoIsOpen((prev) => !prev)} ref={loggingAccoRef}>
                            
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>Logging Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                                        <Tooltip title="It defines the destination used for storing and monitoring VPN tunnel log data in Amazon CloudWatch." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_log_group_arn
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_log_group_arn'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter specifies the Amazon Resource Name (ARN) of the CloudWatch Log Group to which VPN logs are delivered."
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

                                        <Tooltip title="The default format is json, but text is also supported as an alternative output format." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_log_output_format
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_log_output_format'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter specifies the format in which VPN logs are generated."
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

                                        <Tooltip title="It defines the destination used for storing and monitoring VPN tunnel log data in Amazon CloudWatch." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_log_group_arn
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_log_group_arn'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter specifies the Amazon Resource Name (ARN) of the CloudWatch Log Group where VPN logs are sent."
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

                                        <Tooltip title="The default format is json, but text is also supported as an alternative output format." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_log_output_format
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_log_output_format'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="This parameter specifies the format in which VPN logs are generated."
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

                                        <Tooltip title="This parameter is optional and defaults to false." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel1_log_enabled
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel1_log_enabled'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            helperText="Enable or disable the VPN tunnel logging feature."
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

                                        <Tooltip title="This parameter is optional and defaults to false." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    tunnel2_log_enabled
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='tunnel2_log_enabled'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            helperText="Enable or disable logging for the VPN tunnel."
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





                                        {/* form-end-logging */}
                                        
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
                    )
                    :
                    ('🚫 ECS Task Definition resources support creation only.')
            }

        </>
    );
}, (prevProps, nextProps) => {
    return prevProps.formId === nextProps.formId;
});

export default AwsVpnConnectionCreateForm;
