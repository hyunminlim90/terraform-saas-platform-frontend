import React from 'react';
import { toast } from 'react-toastify';
import { useForm, useFieldArray } from 'react-hook-form';
import { Accordion, AccordionSummary, AccordionDetails, Button, Tooltip, Typography, Box } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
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
import { AwsHandleContext } from '../../context/AwsHandleContext';

import { ControlledTextField } from '../../component/FormFields'
import InfoDialog from '../../component/InfoDialog';

const AwsSecurityGroupRuleCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

    const location = useLocation();

    const { 
        createFormDataMap,
        setCreateFormDataMap,

        selectedAccount,
        selectedRegion,

        stickySideAccoOpen,
        setStickySideAccoOpen,

        refreshResource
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

    const {
        handleLoadResource
    } = React.useContext(AwsHandleContext);

    {/** Accordion IsOpen */}
    const [baseAccoIsOpen, setBaseAccoIsOpen]         = React.useState<boolean>(false);
    const [networkAccoIsOpen, setNetworkAccoIsOpen] = React.useState<boolean>(false);
    const [securityAccoIsOpen, setSecurityAccoIsOpen] = React.useState<boolean>(false);
    const [associationAccoIsOpen, setAssociationAccoIsOpen] = React.useState<boolean>(false);




    {/** Accordion Dom Ref */}

    const baseAccoRef     = React.useRef<HTMLDivElement>(null);
    const networkAccoRef = React.useRef<HTMLDivElement>(null);
    const securityAccoRef = React.useRef<HTMLDivElement>(null);
    const associationAccoRef = React.useRef<HTMLDivElement>(null);
    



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

            ...(location.pathname === '/aws/resource/create' && {security_group_rule_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            cidr_blocks: filterParams(serializeKeyParams(formData?.cidr_blocks)),
            ipv6_cidr_blocks: filterParams(serializeKeyParams(formData?.ipv6_cidr_blocks)),
            prefix_list_ids: filterParams(serializeKeyParams(formData?.prefix_list_ids)),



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

            cidr_blocks: parseKeyValueParams(formData?.cidr_blocks),
            ipv6_cidr_blocks: parseKeyValueParams(formData?.ipv6_cidr_blocks),
            prefix_list_ids: parseKeyValueParams(formData?.prefix_list_ids),



            /** Convert to boolean value (due to a library issue) */

            

        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {

            /** Accepted types include: string, boolean, list, and object */

            description: '',
            protocol: '',
            region: '',
            security_group_id: '',
            source_security_group_id: '',
            type: '',
            from_port: '',
            to_port: '',
            self: false,
            cidr_blocks: [''],
            ipv6_cidr_blocks: [''],
            prefix_list_ids: [''],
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
        fields: cidrBlocksFields,
        append: cidrBlocksAppend,
        remove: cidrBlocksRemove
    } = useFieldArray({
        control,
        name: 'cidr_blocks'
    });
        
    const cidrBlocksLastIndex      = cidrBlocksFields.length - 1;
    const cidrBlocksInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.cidr_blocks || [{ key: '', value: '' }]);
    const [cidrBlocksInputValues, setCidrBlocksInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.cidr_blocks || [{ key: '', value: '' }]);

    // const cidrBlocksConditionalFields = (formData: any) => {
    //     return cidrBlocksSwitchValues ? 
    //         [
    //             ...formData.cidr_blocks.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `cidr_blocks.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setSecurityAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ipv6CidrBlocksFields,
        append: ipv6CidrBlocksAppend,
        remove: ipv6CidrBlocksRemove
    } = useFieldArray({
        control,
        name: 'ipv6_cidr_blocks'
    });
        
    const ipv6CidrBlocksLastIndex      = ipv6CidrBlocksFields.length - 1;
    const ipv6CidrBlocksInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ipv6_cidr_blocks || [{ key: '', value: '' }]);
    const [ipv6CidrBlocksInputValues, setIpv6CidrBlocksInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ipv6_cidr_blocks || [{ key: '', value: '' }]);

    // const ipv6CidrBlocksConditionalFields = (formData: any) => {
    //     return ipv6CidrBlocksSwitchValues ? 
    //         [
    //             ...formData.ipv6_cidr_blocks.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ipv6_cidr_blocks.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setSecurityAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: prefixListIdsFields,
        append: prefixListIdsAppend,
        remove: prefixListIdsRemove
    } = useFieldArray({
        control,
        name: 'prefix_list_ids'
    });
        
    const prefixListIdsLastIndex      = prefixListIdsFields.length - 1;
    const prefixListIdsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.prefix_list_ids || [{ key: '', value: '' }]);
    const [prefixListIdsInputValues, setPrefixListIdsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.prefix_list_ids || [{ key: '', value: '' }]);

    // const prefixListIdsConditionalFields = (formData: any) => {
    //     return prefixListIdsSwitchValues ? 
    //         [
    //             ...formData.prefix_list_ids.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `prefix_list_ids.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setSecurityAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }


    /** form-end-usefieldarray */

    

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

                { field: formData.security_group_id, name: 'security_group_id', type: 'manual', message: 'value is required.', accoSetter: setAssociationAccoIsOpen },
                { field: formData.type, name: 'type', type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen },
                { field: formData.from_port, name: 'from_port', type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen },
                { field: formData.to_port, name: 'to_port', type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen },
                { field: formData.protocol, name: 'protocol', type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen },



            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                // ...cidrBlocksConditionalFields(formData),
                // ...ipv6CidrBlocksConditionalFields(formData),
                // ...prefixListIdsConditionalFields(formData),



                /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields (Configuration) */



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
                                    setAssociationAccoIsOpen(true);
                                    scrollTo(associationAccoRef);
                                }}
                            >
                                Association
                            </button>
                            


                            
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Expand ALL Button */

                                    setBaseAccoIsOpen(true);
                                    setNetworkAccoIsOpen(true);
                                    setSecurityAccoIsOpen(true);
                                    setAssociationAccoIsOpen(true);
                                    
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
                                    setAssociationAccoIsOpen(false);
                                    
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
                        title="Notice: Security Group Rule"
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

                                        <Tooltip title="This description is intended for administrative clarity and does not affect the behavior of the rule." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    description
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='description'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Provides a human-readable description that explains the purpose of the security group rule."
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
                                                    marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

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

                                        <Tooltip title="If the protocol is not icmp, icmpv6, tcp, udp, or all, the corresponding protocol number must be provided." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    protocol
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='protocol'
                                            label='required'
                                            // label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the network protocol to which the security group rule applies."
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

                                        <Tooltip title="This setting determines the direction in which the security group rule is evaluated." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    type
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='type'
                                            label='required'
                                            // label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Defines whether the rule applies to inbound (ingress) or outbound (egress) traffic."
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

                                        <Tooltip title="When the protocol is set to icmp or icmpv6, this value represents the ICMP type number instead of a port." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    from_port
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='from_port'
                                            label='required'
                                            // label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the starting port number to which the security group rule applies."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 65535,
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
                                                    value: 65535,
                                                    message: 'The maximum value is 65535 Port.'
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

                                        <Tooltip title="When the protocol is set to icmp, this value represents the ICMP code rather than a port number." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    to_port
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='to_port'
                                            label='required'
                                            // label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the ending port number to which the security group rule applies."
                                            idPrefix={formId.toString()}
                                            type="number"
                                            htmlInputProps={{ 
                                                min: 0, 
                                                max: 65535,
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
                                                    value: 65535,
                                                    message: 'The maximum value is 65535 Port.'
                                                }
                                            }}
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    // marginBottom: '10px',
                                                    marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />  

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

                                        <Tooltip title="This argument is mutually exclusive with cidr_blocks, ipv6_cidr_blocks, and self." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    source_security_group_id
                                                </Box>
                                                <RefreshIcon
                                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                    fontSize="small"
                                                    onClick={() => { handleLoadResource('awsSecurityGroup'); }}
                                                    titleAccess="Refresh resources"
                                                />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='source_security_group_id'
                                            control={control}
                                            type='select'
                                            helperText="Specifies the security group ID that is allowed to send or receive traffic, depending on the rule type."
                                            idPrefix={formId.toString()}
                                            options={
                                                [
                                                    { id: '', name: 'None' },
                                                    ...(defaultValues?.source_security_group_id ? [{ id: defaultValues.source_security_group_id, name: 'init' }] : []),
                                                    ...(refreshResource?.awsSecurityGroup ?? []).map((entity: any) => (
                                                        { id: entity?.security_group_id || '', name: entity?.tags?.Name || 'No Name' }
                                                    ))
                                                ]
                                                .map((option, index, self) => {
                                                    const hasDuplicate = self.some(
                                                        (o, i) => i !== index && o.id === option.id && o.name !== 'init'
                                                    );
                                                    if (option.name === 'init' && hasDuplicate) { return null; }
                                                    return option;
                                                })
                                                .filter(Boolean)
                                            }
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    marginBottom: '10px',
                                                    // marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        <Tooltip title="This argument is mutually exclusive with cidr_blocks, ipv6_cidr_blocks, and source_security_group_id." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    self
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='self'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            helperText="Indicates whether the security group itself is allowed as the source of traffic for this ingress rule."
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

                                        <Tooltip title="This argument cannot be used together with source_security_group_id or self." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    cidr_blocks
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        {
                                            cidrBlocksFields.map((field, index) => (
                                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                    <ControlledTextField
                                                        name={`cidr_blocks.${index}.key`}
                                                        label='optional'
                                                        control={control}
                                                        onChange={(e) => {
                                                            cidrBlocksInputValuesRef.current[index].key = e.target.value;
                                                        }}
                                                        onBlur={() => {
                                                            const value = cidrBlocksInputValuesRef.current[index].key;
                                                        
                                                            handleFieldCommit([
                                                                { index, name: `cidr_blocks.${index}.key`, value: value || '', setter: setCidrBlocksInputValues, ref: cidrBlocksInputValuesRef }
                                                            ], setValue)
                                                        }}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                                e.preventDefault();
                                                                (e.target as HTMLInputElement).blur();
                                                            }
                                                        }}
                                                        helperText={index === cidrBlocksLastIndex ? `Specifies a list of IPv4 CIDR blocks that are allowed as the traffic source or destination for the rule. a maximum of 70 items is allowed. (up to ${70 - cidrBlocksInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                                
                                                            if (cidrBlocksFields.length >= 2) {
                                                                cidrBlocksRemove(index);
                                                                    
                                                                cidrBlocksInputValuesRef.current.splice(index, 1);
                                                                    
                                                                setCidrBlocksInputValues((prev) => {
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
                                                        disabled={cidrBlocksFields.length === 1 || (index === 0 && cidrBlocksFields.length >= 2)}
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
                                                if (cidrBlocksFields.length < 70) {
                                                    cidrBlocksAppend({ key: '', value: '' });
                                                    
                                                    cidrBlocksInputValuesRef.current.push({ key: '', value: '' });
                                                        
                                                    setCidrBlocksInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                                }
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={cidrBlocksFields.length === 70}
                                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                                        >
                                            Add
                                        </Button>

                                        <Tooltip title="This parameter is mutually exclusive with source_security_group_id and self." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    ipv6_cidr_blocks
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        {
                                            ipv6CidrBlocksFields.map((field, index) => (
                                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                    <ControlledTextField
                                                        name={`ipv6_cidr_blocks.${index}.key`}
                                                        label='optional'
                                                        control={control}
                                                        onChange={(e) => {
                                                            ipv6CidrBlocksInputValuesRef.current[index].key = e.target.value;
                                                        }}
                                                        onBlur={() => {
                                                            const value = ipv6CidrBlocksInputValuesRef.current[index].key;
                                                        
                                                            handleFieldCommit([
                                                                { index, name: `ipv6_cidr_blocks.${index}.key`, value: value || '', setter: setIpv6CidrBlocksInputValues, ref: ipv6CidrBlocksInputValuesRef }
                                                            ], setValue)
                                                        }}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                                e.preventDefault();
                                                                (e.target as HTMLInputElement).blur();
                                                            }
                                                        }}
                                                        helperText={index === ipv6CidrBlocksLastIndex ? `Specifies a list of IPv6 CIDR blocks that are permitted as the traffic source or destination for this rule. a maximum of 70 items is allowed. (up to ${70 - ipv6CidrBlocksInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                                
                                                            if (ipv6CidrBlocksFields.length >= 2) {
                                                                ipv6CidrBlocksRemove(index);
                                                                    
                                                                ipv6CidrBlocksInputValuesRef.current.splice(index, 1);
                                                                    
                                                                setIpv6CidrBlocksInputValues((prev) => {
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
                                                        disabled={ipv6CidrBlocksFields.length === 1 || (index === 0 && ipv6CidrBlocksFields.length >= 2)}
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
                                                if (ipv6CidrBlocksFields.length < 70) {
                                                    ipv6CidrBlocksAppend({ key: '', value: '' });
                                                    
                                                    ipv6CidrBlocksInputValuesRef.current.push({ key: '', value: '' });
                                                        
                                                    setIpv6CidrBlocksInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                                }
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={ipv6CidrBlocksFields.length === 70}
                                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                                        >
                                            Add
                                        </Button>

                                        <Tooltip title="Prefix lists are typically used to reference AWS-managed network ranges, such as those for VPC endpoints or AWS services." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    prefix_list_ids
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        {
                                            prefixListIdsFields.map((field, index) => (
                                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                    <ControlledTextField
                                                        name={`prefix_list_ids.${index}.key`}
                                                        label='optional'
                                                        control={control}
                                                        onChange={(e) => {
                                                            prefixListIdsInputValuesRef.current[index].key = e.target.value;
                                                        }}
                                                        onBlur={() => {
                                                            const value = prefixListIdsInputValuesRef.current[index].key;
                                                        
                                                            handleFieldCommit([
                                                                { index, name: `prefix_list_ids.${index}.key`, value: value || '', setter: setPrefixListIdsInputValues, ref: prefixListIdsInputValuesRef }
                                                            ], setValue)
                                                        }}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                                e.preventDefault();
                                                                (e.target as HTMLInputElement).blur();
                                                            }
                                                        }}
                                                        helperText={index === prefixListIdsLastIndex ? `Specifies a list of prefix list IDs that are allowed as the traffic source or destination for the rule. a maximum of 70 items is allowed. (up to ${70 - prefixListIdsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                                
                                                            if (prefixListIdsFields.length >= 2) {
                                                                prefixListIdsRemove(index);
                                                                    
                                                                prefixListIdsInputValuesRef.current.splice(index, 1);
                                                                    
                                                                setPrefixListIdsInputValues((prev) => {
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
                                                        disabled={prefixListIdsFields.length === 1 || (index === 0 && prefixListIdsFields.length >= 2)}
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
                                                if (prefixListIdsFields.length < 70) {
                                                    prefixListIdsAppend({ key: '', value: '' });
                                                    
                                                    prefixListIdsInputValuesRef.current.push({ key: '', value: '' });
                                                        
                                                    setPrefixListIdsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                                }
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={prefixListIdsFields.length === 70}
                                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                                        >
                                            Add
                                        </Button>

                                        {/* form-end-security */}
                                        
                                    </AccordionDetails>
                                </Accordion>

                                <Accordion expanded={associationAccoIsOpen} onChange={() => setAssociationAccoIsOpen((prev) => !prev)} ref={associationAccoRef}>
                                    
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>Association Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>                                        

                                        <Tooltip title="The specified security group determines where the rule is enforced within the network configuration." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    security_group_id
                                                </Box>
                                                <RefreshIcon
                                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                    fontSize="small"
                                                    onClick={() => { handleLoadResource('awsSecurityGroup'); }}
                                                    titleAccess="Refresh resources"
                                                />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='security_group_id'
                                            control={control}
                                            type='select'
                                            helperText="Identifies the security group to which this rule is applied."
                                            idPrefix={formId.toString()}
                                            options={
                                                [
                                                    { id: '', name: 'None' },
                                                    ...(defaultValues?.security_group_id ? [{ id: defaultValues.security_group_id, name: 'init' }] : []),
                                                    ...(refreshResource?.awsSecurityGroup ?? []).map((entity: any) => (
                                                        { id: entity?.security_group_id || '', name: entity?.tags?.Name || 'No Name' }
                                                    ))
                                                ]
                                                .map((option, index, self) => {
                                                    const hasDuplicate = self.some(
                                                        (o, i) => i !== index && o.id === option.id && o.name !== 'init'
                                                    );
                                                    if (option.name === 'init' && hasDuplicate) { return null; }
                                                    return option;
                                                })
                                                .filter(Boolean)
                                            }
                                            sx={{
                                                '& .MuiFormHelperText-root': {
                                                    marginTop: '10px',
                                                    // marginBottom: '10px',
                                                    marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        {/* form-end-association */}
                                        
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
                    ('🚫 Security Group Rule resources support creation only.')
            }

        </>
    );
}, (prevProps, nextProps) => {
    return prevProps.formId === nextProps.formId;
});

export default AwsSecurityGroupRuleCreateForm;
