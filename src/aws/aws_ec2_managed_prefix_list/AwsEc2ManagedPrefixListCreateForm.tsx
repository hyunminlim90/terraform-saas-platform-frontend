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

const AwsEc2ManagedPrefixListCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

    const location = useLocation();

    const { 
        createFormDataMap,
        setCreateFormDataMap,

        selectedAccount,
        selectedRegion,

        stickySideAccoOpen,
        setStickySideAccoOpen,

        refreshResource,
        setRefreshResource,

        tab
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
    const [entriesAccoIsOpen, setEntriesAccoIsOpen] = React.useState<boolean>(false);




    {/** Accordion Dom Ref */}

    const baseAccoRef     = React.useRef<HTMLDivElement>(null);
    const entriesAccoRef = React.useRef<HTMLDivElement>(null);
    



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

            ...(location.pathname === '/aws/resource/create' && {ec2_managed_prefix_list_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            cidr: filterKeepEmpty(serializeKeyParams(formData?.cidr)),
            description: filterKeepEmpty(serializeKeyParams(formData?.description)),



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

            cidr: parseKeyValueParams(formData?.cidr),
            description: parseKeyValueParams(formData?.description),



            /** Convert to boolean value (due to a library issue) */

            

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: safeArray(formData?.tags).some((value: any) => isMeaningfulValue(value))
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {

            /** Accepted types include: string, boolean, list, and object */

            address_family: '',
            ec2_managed_prefix_list_name: '',
            region: '',
            max_entries: '',
            cidr: [''],
            description: [''],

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
        fields: cidrFields,
        append: cidrAppend,
        remove: cidrRemove
    } = useFieldArray({
        control,
        name: 'cidr'
    });
        
    const cidrLastIndex      = cidrFields.length - 1;
    const cidrInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.cidr || [{ key: '', value: '' }]);
    const [cidrInputValues, setCidrInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.cidr || [{ key: '', value: '' }]);

    // const cidrConditionalFields = (formData: any) => {
    //     return cidrSwitchValues ? 
    //         [
    //             ...formData.cidr.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `cidr.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setEntriesAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: descriptionFields,
        append: descriptionAppend,
        remove: descriptionRemove
    } = useFieldArray({
        control,
        name: 'description'
    });
        
    const descriptionLastIndex      = descriptionFields.length - 1;
    const descriptionInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.description || [{ key: '', value: '' }]);
    const [descriptionInputValues, setDescriptionInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.description || [{ key: '', value: '' }]);

    // const descriptionConditionalFields = (formData: any) => {
    //     return descriptionSwitchValues ? 
    //         [
    //             ...formData.description.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `description.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setEntriesAccoIsOpen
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

    React.useEffect(() => {
        setRefreshResource(null);
    }, [selectedAccount, selectedRegion, tab]);

    const handleFormSubmit = (formData: any) => {

        const isRequiredValid = validateFormErrors('required',
            [
                /** Validation Checklist for Required Fields Using Falsy Value Checks */

                { field: formData.max_entries, name: 'max_entries', type: 'manual', message: 'value is required.', accoSetter: setBaseAccoIsOpen },
                { field: formData.ec2_managed_prefix_list_name, name: 'ec2_managed_prefix_list_name', type: 'manual', message: 'value is required.', accoSetter: setBaseAccoIsOpen },
                { field: formData.address_family, name: 'address_family', type: 'manual', message: 'value is required.', accoSetter: setBaseAccoIsOpen },



            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                // ...cidrConditionalFields(formData),
                // ...descriptionConditionalFields(formData),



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
                                    setEntriesAccoIsOpen(true);
                                    scrollTo(entriesAccoRef);
                                }}
                            >
                                Entries
                            </button>
                            


                            
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Expand ALL Button */

                                    setBaseAccoIsOpen(true);
                                    setEntriesAccoIsOpen(true);
                                    
                                }}
                            >
                                Expand ALL
                            </button>
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Collapse ALL Button */

                                    setBaseAccoIsOpen(false);
                                    setEntriesAccoIsOpen(false);
                                    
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
                        title="Notice: Managed Prefix List"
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

                        <Tooltip title="Changing this value forces the resource to be recreated." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    address_family
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='address_family'
                            label='required'
                            // label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="The address_family field is required and determines whether the prefix list uses IPv4 or IPv6."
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

                        <Tooltip title="The name must not start with com.amazonaws." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ec2_managed_prefix_list_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='ec2_managed_prefix_list_name'
                            label='required'
                            // label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="The name field is required and specifies the name of this resource."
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

                        <Tooltip title="This value determines the capacity limit of the prefix list." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    max_entries
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='max_entries'
                            label='required'
                            // label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="The max_entries field is required and defines the maximum number of entries allowed in this prefix list."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 1000,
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
                                    value: 1000,
                                    message: 'The maximum value is 1000 entries.'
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

                <Accordion expanded={entriesAccoIsOpen} onChange={() => setEntriesAccoIsOpen((prev) => !prev)} ref={entriesAccoRef}>
                                    
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Entries Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="This value defines the IP address range associated with the entry." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    cidr
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            cidrFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`cidr.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            cidrInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = cidrInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `cidr.${index}.key`, value: value || '', setter: setCidrInputValues, ref: cidrInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === cidrLastIndex ? `The CIDR block must be specified for this entry. a maximum of 1000 items is allowed. (up to ${1000 - cidrInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (cidrFields.length >= 2) {
                                                cidrRemove(index);
                                                    
                                                cidrInputValuesRef.current.splice(index, 1);
                                                    
                                                setCidrInputValues((prev) => {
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
                                        disabled={cidrFields.length === 1 || (index === 0 && cidrFields.length >= 2)}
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
                                if (cidrFields.length < 1000) {
                                    cidrAppend({ key: '', value: '' });
                                    
                                    cidrInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setCidrInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={cidrFields.length === 1000}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Due to API limitations, updating only the description requires temporarily removing and re-adding the entry." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    description
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            descriptionFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`description.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            descriptionInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = descriptionInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `description.${index}.key`, value: value || '', setter: setDescriptionInputValues, ref: descriptionInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === descriptionLastIndex ? `The description specifies optional descriptive text for this entry. a maximum of 1000 items is allowed. (up to ${1000 - descriptionInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (descriptionFields.length >= 2) {
                                                descriptionRemove(index);
                                                    
                                                descriptionInputValuesRef.current.splice(index, 1);
                                                    
                                                setDescriptionInputValues((prev) => {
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
                                        disabled={descriptionFields.length === 1 || (index === 0 && descriptionFields.length >= 2)}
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
                                if (descriptionFields.length < 1000) {
                                    descriptionAppend({ key: '', value: '' });
                                    
                                    descriptionInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setDescriptionInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={descriptionFields.length === 1000}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                        >
                            Add
                        </Button>

                        {/* form-end-entries */}
                        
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

export default AwsEc2ManagedPrefixListCreateForm;
