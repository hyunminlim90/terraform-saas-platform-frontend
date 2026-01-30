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

const AwsRouteCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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
    const [baseAccoIsOpen, setBaseAccoIsOpen]               = React.useState<boolean>(false);
    const [destinationAccoIsOpen, setDestinationAccoIsOpen] = React.useState<boolean>(false);
    const [targetAccoIsOpen, setTargetAccoIsOpen] = React.useState<boolean>(false);
    const [advancedAccoIsOpen, setAdvancedAccoIsOpen] = React.useState<boolean>(false);

    {/** Accordion Dom Ref */}

    const baseAccoRef        = React.useRef<HTMLDivElement>(null);
    const destinationAccoRef = React.useRef<HTMLDivElement>(null);
    const targetAccoRef = React.useRef<HTMLDivElement>(null);
    const advancedAccoRef = React.useRef<HTMLDivElement>(null);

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

            ...(location.pathname === '/aws/resource/create' && {route_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            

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

            

            /** Convert to boolean value (due to a library issue) */

            

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: safeArray(formData?.tags).some((value: any) => isMeaningfulValue(value))
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {

            /** Accepted types include: string, boolean, list, and object */

            carrier_gateway_id: '',
            core_network_arn: '',
            destination_cidr_block: '',
            destination_ipv6_cidr_block: '',
            destination_prefix_list_id: '',
            egress_only_gateway_id: '',
            gateway_id: '',
            local_gateway_id: '',
            nat_gateway_id: '',
            network_interface_id: '',
            region: '',
            route_table_id: '',
            transit_gateway_id: '',
            vpc_endpoint_id: '',
            vpc_peering_connection_id: '',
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

    


    /** form-end-usefieldarray */



    /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields (Logic) */

    const destinationConditionalFields = (formData: any) => {

        if (formData.destination_ipv6_cidr_block.trim() === '' && formData.destination_prefix_list_id.trim() === '' && formData.destination_cidr_block.trim() === '') {
            return [
                { field: '', name: 'destination_ipv6_cidr_block', type: 'manual', message: 'One of destination_ipv6_cidr_block, destination_prefix_list_id, or destination_cidr_block must be specified.', accoSetter: setDestinationAccoIsOpen },
                { field: '', name: 'destination_prefix_list_id', type: 'manual', message: 'One of destination_ipv6_cidr_block, destination_prefix_list_id, or destination_cidr_block must be specified.', accoSetter: setDestinationAccoIsOpen },
                { field: '', name: 'destination_cidr_block', type: 'manual', message: 'One of destination_ipv6_cidr_block, destination_prefix_list_id, or destination_cidr_block must be specified.', accoSetter: setDestinationAccoIsOpen }
            ]
        }
        return [];
    }

    const targetConditionalFields = (formData: any) => {

        if (
            formData.carrier_gateway_id.trim() === '' &&
            formData.core_network_arn.trim() === '' &&
            formData.egress_only_gateway_id.trim() === '' &&
            formData.gateway_id.trim() === '' &&
            formData.local_gateway_id.trim() === '' &&
            formData.nat_gateway_id.trim() === '' &&
            formData.network_interface_id.trim() === '' &&
            formData.transit_gateway_id.trim() === '' &&
            formData.vpc_endpoint_id.trim() === '' &&
            formData.vpc_peering_connection_id.trim() === '' 
        ) {
            return [
                { field: '', name: 'carrier_gateway_id', type: 'manual', message: 'One of carrier_gateway_id, core_network_arn, egress_only_gateway_id, gateway_id, local_gateway_id, nat_gateway_id, network_interface_id, transit_gateway_id, vpc_endpoint_id, vpc_peering_connection_id must be specified.', accoSetter: setTargetAccoIsOpen },
                { field: '', name: 'core_network_arn', type: 'manual', message: 'One of carrier_gateway_id, core_network_arn, egress_only_gateway_id, gateway_id, local_gateway_id, nat_gateway_id, network_interface_id, transit_gateway_id, vpc_endpoint_id, vpc_peering_connection_id must be specified.', accoSetter: setTargetAccoIsOpen },
                { field: '', name: 'egress_only_gateway_id', type: 'manual', message: 'One of carrier_gateway_id, core_network_arn, egress_only_gateway_id, gateway_id, local_gateway_id, nat_gateway_id, network_interface_id, transit_gateway_id, vpc_endpoint_id, vpc_peering_connection_id must be specified.', accoSetter: setTargetAccoIsOpen },
                { field: '', name: 'gateway_id', type: 'manual', message: 'One of carrier_gateway_id, core_network_arn, egress_only_gateway_id, gateway_id, local_gateway_id, nat_gateway_id, network_interface_id, transit_gateway_id, vpc_endpoint_id, vpc_peering_connection_id must be specified.', accoSetter: setTargetAccoIsOpen },
                { field: '', name: 'local_gateway_id', type: 'manual', message: 'One of carrier_gateway_id, core_network_arn, egress_only_gateway_id, gateway_id, local_gateway_id, nat_gateway_id, network_interface_id, transit_gateway_id, vpc_endpoint_id, vpc_peering_connection_id must be specified.', accoSetter: setTargetAccoIsOpen },
                { field: '', name: 'nat_gateway_id', type: 'manual', message: 'One of carrier_gateway_id, core_network_arn, egress_only_gateway_id, gateway_id, local_gateway_id, nat_gateway_id, network_interface_id, transit_gateway_id, vpc_endpoint_id, vpc_peering_connection_id must be specified.', accoSetter: setTargetAccoIsOpen },
                { field: '', name: 'network_interface_id', type: 'manual', message: 'One of carrier_gateway_id, core_network_arn, egress_only_gateway_id, gateway_id, local_gateway_id, nat_gateway_id, network_interface_id, transit_gateway_id, vpc_endpoint_id, vpc_peering_connection_id must be specified.', accoSetter: setTargetAccoIsOpen },
                { field: '', name: 'transit_gateway_id', type: 'manual', message: 'One of carrier_gateway_id, core_network_arn, egress_only_gateway_id, gateway_id, local_gateway_id, nat_gateway_id, network_interface_id, transit_gateway_id, vpc_endpoint_id, vpc_peering_connection_id must be specified.', accoSetter: setTargetAccoIsOpen },
                { field: '', name: 'vpc_endpoint_id', type: 'manual', message: 'One of carrier_gateway_id, core_network_arn, egress_only_gateway_id, gateway_id, local_gateway_id, nat_gateway_id, network_interface_id, transit_gateway_id, vpc_endpoint_id, vpc_peering_connection_id must be specified.', accoSetter: setTargetAccoIsOpen },
                { field: '', name: 'vpc_peering_connection_id', type: 'manual', message: 'One of carrier_gateway_id, core_network_arn, egress_only_gateway_id, gateway_id, local_gateway_id, nat_gateway_id, network_interface_id, transit_gateway_id, vpc_endpoint_id, vpc_peering_connection_id must be specified.', accoSetter: setTargetAccoIsOpen }
            ]
        }
        return [];
    }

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

                { field: formData.route_table_id, name: 'route_table_id', type: 'manual', message: 'value is required.', accoSetter: setBaseAccoIsOpen },

            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                

                /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields (Configuration) */

                ...destinationConditionalFields(formData),
                ...targetConditionalFields(formData)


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
                                    setDestinationAccoIsOpen(true);
                                    scrollTo(destinationAccoRef);
                                }}
                            >
                                Destination
                            </button>
                            <button
                                onClick={() => {  
                                    setTargetAccoIsOpen(true);
                                    scrollTo(targetAccoRef);
                                }}
                            >
                                Target
                            </button>
                            <button
                            onClick={() => {  
                                    setAdvancedAccoIsOpen(true);
                                    scrollTo(advancedAccoRef);
                                }}
                            >
                                Advanced
                            </button>
                            


                            
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Expand ALL Button */

                                    setBaseAccoIsOpen(true);
                                    setDestinationAccoIsOpen(true);
                                    setTargetAccoIsOpen(true);
                                    setAdvancedAccoIsOpen(true);
                                    
                                }}
                            >
                                Expand ALL
                            </button>
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Collapse ALL Button */

                                    setBaseAccoIsOpen(false);
                                    setDestinationAccoIsOpen(false);
                                    setTargetAccoIsOpen(false);
                                    setAdvancedAccoIsOpen(false);
                                    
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
                        title="Notice: Route"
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

                                        <Tooltip title="This attribute is required to determine where the route entry will be created." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    route_table_id
                                                </Box>
                                                <RefreshIcon
                                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                    fontSize="small"
                                                    onClick={() => { handleLoadResource('awsRouteTable'); }}
                                                    titleAccess="Refresh resources"
                                                />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='route_table_id'
                                            control={control}
                                            type='select'
                                            helperText="Specifies the identifier of the route table to which this route is associated."
                                            idPrefix={formId.toString()}
                                            options={
                                                [
                                                    { id: '', name: 'None' },
                                                    ...(defaultValues?.route_table_id ? [{ id: defaultValues.route_table_id, name: 'init' }] : []),
                                                    ...(refreshResource?.awsRouteTable ?? []).map((entity: any) => (
                                                        { id: entity?.route_table_id || '', name: entity?.tags?.Name || 'No Name' }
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
                                                    // marginBottom: '10px',
                                                    marginBottom: '20px',
                                                    fontSize: '0.65rem'
                                                }
                                            }}
                                        />

                                        {/* form-end-default */}

                                    </AccordionDetails>
                                </Accordion>

                                <Accordion expanded={destinationAccoIsOpen} onChange={() => setDestinationAccoIsOpen((prev) => !prev)} ref={destinationAccoRef}>
                                        
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>Destination Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                                        <Tooltip title="This attribute is typically used to route traffic to IPv4 network ranges, such as 0.0.0.0/0 for default routes." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    destination_cidr_block
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='destination_cidr_block'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the IPv4 CIDR block that defines the destination for the route."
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

                                        <Tooltip title="This attribute is used to route traffic to IPv6 network ranges within the routing table." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    destination_ipv6_cidr_block
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='destination_ipv6_cidr_block'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the IPv6 CIDR block that defines the destination for the route."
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

                                        <Tooltip title="This attribute is commonly used to reference AWS-managed service prefix lists, such as those for Amazon S3 or DynamoDB." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    destination_prefix_list_id
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='destination_prefix_list_id'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the identifier of the managed prefix list that defines the route destination."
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

                                        {/* form-end-destination */}
                                        
                                    </AccordionDetails>
                                </Accordion>

                                <Accordion expanded={targetAccoIsOpen} onChange={() => setTargetAccoIsOpen((prev) => !prev)} ref={targetAccoRef}>
                                        
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>Target Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                                        <Tooltip title="This attribute is applicable only when the VPC includes at least one subnet associated with a Wavelength Zone." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    carrier_gateway_id
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='carrier_gateway_id'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the identifier of a carrier gateway used as the route target."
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

                                        <Tooltip title="This attribute is typically used to enable outbound-only IPv6 internet access from a VPC." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    egress_only_gateway_id
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='egress_only_gateway_id'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the identifier of a VPC Egress Only Internet Gateway used as the route target."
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

                                        <Tooltip title="The value local may be specified only when updating a previously imported local route." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    gateway_id
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='gateway_id'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the identifier of a VPC Internet Gateway or Virtual Private Gateway used as the route target."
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

                                        <Tooltip title="This attribute is applicable only when the route is associated with an AWS Outposts–based network environment." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    local_gateway_id
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='local_gateway_id'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the identifier of an Outposts local gateway used as the route target."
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

                                        <Tooltip title="This attribute is commonly used to enable outbound internet access for resources in private subnets." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    nat_gateway_id
                                                </Box>
                                                <RefreshIcon
                                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                    fontSize="small"
                                                    onClick={() => { handleLoadResource('awsNatGateway'); }}
                                                    titleAccess="Refresh resources"
                                                />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='nat_gateway_id'
                                            control={control}
                                            type='select'
                                            helperText="Specifies the identifier of a VPC NAT Gateway used as the route target."
                                            idPrefix={formId.toString()}
                                            options={
                                                [
                                                    { id: '', name: 'None' },
                                                    ...(defaultValues?.nat_gateway_id ? [{ id: defaultValues.nat_gateway_id, name: 'init' }] : []),
                                                    ...(refreshResource?.awsNatGateway ?? []).map((entity: any) => (
                                                        { id: entity?.nat_gateway_id || '', name: entity?.tags?.Name || 'No Name' }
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

                                        <Tooltip title="This attribute is typically used to route traffic through a specific interface, such as a firewall or network appliance." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    network_interface_id
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='network_interface_id'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the identifier of an EC2 network interface used as the route target."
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

                                        <Tooltip title="This attribute is commonly used to route traffic between VPCs or on-premises networks through a centralized gateway." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    transit_gateway_id
                                                </Box>
                                                <RefreshIcon
                                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                    fontSize="small"
                                                    onClick={() => { handleLoadResource('awsEc2TransitGateway'); }}
                                                    titleAccess="Refresh resources"
                                                />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='transit_gateway_id'
                                            control={control}
                                            type='select'
                                            helperText="Specifies the identifier of an EC2 Transit Gateway used as the route target."
                                            idPrefix={formId.toString()}
                                            options={
                                                [
                                                    { id: '', name: 'None' },
                                                    ...(defaultValues?.transit_gateway_id ? [{ id: defaultValues.transit_gateway_id, name: 'init' }] : []),
                                                    ...(refreshResource?.awsEc2TransitGateway ?? []).map((entity: any) => (
                                                        { id: entity?.ec2_transit_gateway_id || '', name: entity?.tags?.Name || 'No Name' }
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

                                        <Tooltip title="This attribute is typically used to route traffic to AWS services through a private VPC endpoint." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    vpc_endpoint_id
                                                </Box>
                                                <RefreshIcon
                                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                    fontSize="small"
                                                    onClick={() => { handleLoadResource('awsVpcEndpoint'); }}
                                                    titleAccess="Refresh resources"
                                                />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='vpc_endpoint_id'
                                            control={control}
                                            type='select'
                                            helperText="Specifies the identifier of a VPC Endpoint used as the route target."
                                            idPrefix={formId.toString()}
                                            options={
                                                [
                                                    { id: '', name: 'None' },
                                                    ...(defaultValues?.vpc_endpoint_id ? [{ id: defaultValues.vpc_endpoint_id, name: 'init' }] : []),
                                                    ...(refreshResource?.awsVpcEndpoint ?? []).map((entity: any) => (
                                                        { 
                                                            id: entity?.vpc_endpoint_id || '',
                                                            name: entity?.tags?.Name || 'No Name',
                                                            label: entity?.vpc_endpoint_type ?? ''
                                                        }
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
                                                .filter((option: any) => option.label === 'Gateway' || option.name === 'None')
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

                                        <Tooltip title="This attribute is commonly used to enable routing between peered VPCs." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    vpc_peering_connection_id
                                                </Box>
                                                <RefreshIcon
                                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                    fontSize="small"
                                                    onClick={() => { handleLoadResource('awsVpcPeeringConnection'); }}
                                                    titleAccess="Refresh resources"
                                                />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='vpc_peering_connection_id'
                                            control={control}
                                            type='select'
                                            helperText="Specifies the identifier of a VPC peering connection used as the route target."
                                            idPrefix={formId.toString()}
                                            options={
                                                [
                                                    { id: '', name: 'None' },
                                                    ...(defaultValues?.vpc_peering_connection_id ? [{ id: defaultValues.vpc_peering_connection_id, name: 'init' }] : []),
                                                    ...(refreshResource?.awsVpcPeeringConnection ?? []).map((entity: any) => (
                                                        { id: entity?.vpc_peering_connection_id || '', name: entity?.tags?.Name || 'No Name' }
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

                                        {/* form-end-target */}
                                        
                                    </AccordionDetails>
                                </Accordion>

                                <Accordion expanded={advancedAccoIsOpen} onChange={() => setAdvancedAccoIsOpen((prev) => !prev)} ref={advancedAccoRef}>
                                        
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                                            <Typography sx={{ fontWeight: 'bold' }}>Advanced Settings</Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                                        <Tooltip title="This attribute is intended for use with AWS Cloud WAN–based network architectures." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    core_network_arn
                                                </Box>
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                            </Box>
                                        </Tooltip>
                                            
                                        <ControlledTextField
                                            name='core_network_arn'
                                            // label='required'
                                            label='optional'
                                            control={control}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }}
                                            helperText="Specifies the Amazon Resource Name (ARN) of the core network used as the route target."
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

                                        {/* form-end-advanced */}
                                        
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
                    ('🚫 Route resources support creation only.')
            }

        </>
    );
}, (prevProps, nextProps) => {
    return prevProps.formId === nextProps.formId;
});

export default AwsRouteCreateForm;
