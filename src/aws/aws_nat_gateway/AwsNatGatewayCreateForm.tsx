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

const AwsNatGatewayCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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
    const [connectivityAccoIsOpen, setConnectivityAccoIsOpen] = React.useState<boolean>(false);
    const [assignmentAccoIsOpen, setAssignmentAccoIsOpen] = React.useState<boolean>(false);




    {/** Accordion Dom Ref */}

    const baseAccoRef     = React.useRef<HTMLDivElement>(null);
    const networkAccoRef = React.useRef<HTMLDivElement>(null);
    const connectivityAccoRef = React.useRef<HTMLDivElement>(null);
    const assignmentAccoRef = React.useRef<HTMLDivElement>(null);
    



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

            ...(location.pathname === '/aws/resource/create' && {nat_gateway_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            secondary_allocation_ids: filterParams(serializeKeyParams(formData?.secondary_allocation_ids)),
            secondary_private_ip_addresses: filterParams(serializeKeyParams(formData?.secondary_private_ip_addresses)),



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

            secondary_allocation_ids: parseKeyValueParams(formData?.secondary_allocation_ids),
            secondary_private_ip_addresses: parseKeyValueParams(formData?.secondary_private_ip_addresses),



            /** Convert to boolean value (due to a library issue) */

            

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: safeArray(formData?.tags).some((value: any) => isMeaningfulValue(value))
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {

            /** Accepted types include: string, boolean, list, and object */

            allocation_id: '',
            connectivity_type: '',
            private_ip: '',
            region: '',
            secondary_allocation_ids: [''],
            secondary_private_ip_address_count: '',
            secondary_private_ip_addresses: [''],
            subnet_id: '',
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
        fields: secondaryAllocationIdsFields,
        append: secondaryAllocationIdsAppend,
        remove: secondaryAllocationIdsRemove
    } = useFieldArray({
        control,
        name: 'secondary_allocation_ids'
    });
        
    const secondaryAllocationIdsLastIndex      = secondaryAllocationIdsFields.length - 1;
    const secondaryAllocationIdsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.secondary_allocation_ids || [{ key: '', value: '' }]);
    const [secondaryAllocationIdsInputValues, setSecondaryAllocationIdsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.secondary_allocation_ids || [{ key: '', value: '' }]);

    // const secondaryAllocationIdsConditionalFields = (formData: any) => {
    //     return secondaryAllocationIdsSwitchValues ? 
    //         [
    //             ...formData.secondary_allocation_ids.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `secondary_allocation_ids.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setAssignmentAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: secondaryPrivateIpAddressesFields,
        append: secondaryPrivateIpAddressesAppend,
        remove: secondaryPrivateIpAddressesRemove
    } = useFieldArray({
        control,
        name: 'secondary_private_ip_addresses'
    });
        
    const secondaryPrivateIpAddressesLastIndex      = secondaryPrivateIpAddressesFields.length - 1;
    const secondaryPrivateIpAddressesInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.secondary_private_ip_addresses || [{ key: '', value: '' }]);
    const [secondaryPrivateIpAddressesInputValues, setSecondaryPrivateIpAddressesInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.secondary_private_ip_addresses || [{ key: '', value: '' }]);

    // const secondaryPrivateIpAddressesConditionalFields = (formData: any) => {
    //     return secondaryPrivateIpAddressesSwitchValues ? 
    //         [
    //             ...formData.secondary_private_ip_addresses.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `secondary_private_ip_addresses.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setAssignmentAccoIsOpen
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

                { field: formData.subnet_id, name: 'subnet_id', type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen },


            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                // ...secondaryAllocationIdsConditionalFields(formData),
                // ...secondaryPrivateIpAddressesConditionalFields(formData),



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
                                    setConnectivityAccoIsOpen(true);
                                    scrollTo(connectivityAccoRef);
                                }}
                            >
                                Connectivity
                            </button>
                            <button
                                onClick={() => {  
                                    setAssignmentAccoIsOpen(true);
                                    scrollTo(assignmentAccoRef);
                                }}
                            >
                                Assignment
                            </button>
                            


                            
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Expand ALL Button */

                                    setBaseAccoIsOpen(true);
                                    setNetworkAccoIsOpen(true);
                                    setConnectivityAccoIsOpen(true);
                                    setAssignmentAccoIsOpen(true);
                                    
                                }}
                            >
                                Expand ALL
                            </button>
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Collapse ALL Button */

                                    setBaseAccoIsOpen(false);
                                    setNetworkAccoIsOpen(false);
                                    setConnectivityAccoIsOpen(false);
                                    setAssignmentAccoIsOpen(false);
                                    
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
                        title="Notice: Nat Gateway"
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

                <Accordion expanded={networkAccoIsOpen} onChange={() => setNetworkAccoIsOpen((prev) => !prev)} ref={networkAccoRef}>
                        
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Network Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="This argument is required when availability_mode is set to zonal and must not be specified when availability_mode is set to regional." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    subnet_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='subnet_id'
                            label='required'
                            // label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="subnet_id specifies the subnet in which the NAT Gateway will be placed."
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

                        {/* form-end-network */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={connectivityAccoIsOpen} onChange={() => setConnectivityAccoIsOpen((prev) => !prev)} ref={connectivityAccoRef}>
                        
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Connectivity Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="When the availability mode is set to regional, only public connectivity is supported and this argument must be set accordingly." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    connectivity_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='connectivity_type'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="connectivity_type defines whether the NAT Gateway provides public or private connectivity and defaults to public."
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

                        {/* form-end-connectivity */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={assignmentAccoIsOpen} onChange={() => setAssignmentAccoIsOpen((prev) => !prev)} ref={assignmentAccoRef}>
                        
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Assignment Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="When the availability mode is regional, this argument must not be specified; instead, Elastic IPs must be defined per Availability Zone using the availability_zone_address block." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    allocation_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='allocation_id'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="allocation_id specifies the Elastic IP allocation to be assigned to a zonal NAT Gateway and is required when the connectivity type is set to public and the availability mode is zonal."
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

                        <Tooltip title="If this argument is not provided, a private IPv4 address is automatically assigned." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    private_ip
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='private_ip'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="private_ip specifies the private IPv4 address to be assigned to a zonal NAT Gateway."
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

                        <Tooltip title="Specifying an empty list removes all secondary Elastic IP allocations from the NAT Gateway." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    secondary_allocation_ids
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            secondaryAllocationIdsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`secondary_allocation_ids.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            secondaryAllocationIdsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = secondaryAllocationIdsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `secondary_allocation_ids.${index}.key`, value: value || '', setter: setSecondaryAllocationIdsInputValues, ref: secondaryAllocationIdsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === secondaryAllocationIdsLastIndex ? `secondary_allocation_ids specifies a list of secondary Elastic IP allocation IDs to be associated with a zonal NAT Gateway. a maximum of 15 items is allowed. (up to ${15 - secondaryAllocationIdsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (secondaryAllocationIdsFields.length >= 2) {
                                                secondaryAllocationIdsRemove(index);
                                                    
                                                secondaryAllocationIdsInputValuesRef.current.splice(index, 1);
                                                    
                                                setSecondaryAllocationIdsInputValues((prev) => {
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
                                        disabled={secondaryAllocationIdsFields.length === 1 || (index === 0 && secondaryAllocationIdsFields.length >= 2)}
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
                                if (secondaryAllocationIdsFields.length < 15) {
                                    secondaryAllocationIdsAppend({ key: '', value: '' });
                                    
                                    secondaryAllocationIdsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setSecondaryAllocationIdsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={secondaryAllocationIdsFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This argument is applicable only to zonal and private NAT Gateways." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    secondary_private_ip_address_count
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='secondary_private_ip_address_count'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="secondary_private_ip_address_count specifies the number of secondary private IPv4 addresses to be assigned to the NAT Gateway."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 40,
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
                                    value: 40,
                                    message: 'The maximum value is 40 count.'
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

                        <Tooltip title="Providing an empty list removes all secondary private IPv4 addresses from the NAT Gateway." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    secondary_private_ip_addresses
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            secondaryPrivateIpAddressesFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`secondary_private_ip_addresses.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            secondaryPrivateIpAddressesInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = secondaryPrivateIpAddressesInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `secondary_private_ip_addresses.${index}.key`, value: value || '', setter: setSecondaryPrivateIpAddressesInputValues, ref: secondaryPrivateIpAddressesInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === secondaryPrivateIpAddressesLastIndex ? `secondary_private_ip_addresses specifies the list of secondary private IPv4 addresses to be assigned to the NAT Gateway. a maximum of 40 items is allowed. (up to ${40 - secondaryPrivateIpAddressesInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (secondaryPrivateIpAddressesFields.length >= 2) {
                                                secondaryPrivateIpAddressesRemove(index);
                                                    
                                                secondaryPrivateIpAddressesInputValuesRef.current.splice(index, 1);
                                                    
                                                setSecondaryPrivateIpAddressesInputValues((prev) => {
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
                                        disabled={secondaryPrivateIpAddressesFields.length === 1 || (index === 0 && secondaryPrivateIpAddressesFields.length >= 2)}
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
                                if (secondaryPrivateIpAddressesFields.length < 40) {
                                    secondaryPrivateIpAddressesAppend({ key: '', value: '' });
                                    
                                    secondaryPrivateIpAddressesInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setSecondaryPrivateIpAddressesInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={secondaryPrivateIpAddressesFields.length === 40}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                        >
                            Add
                        </Button>

                        {/* form-end-assignment */}
                        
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

export default AwsNatGatewayCreateForm;
