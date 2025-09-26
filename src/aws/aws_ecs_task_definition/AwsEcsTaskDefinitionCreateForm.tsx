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

import { GlobalContext } from '../../context/GlobalContext';
import { ToastContext } from '../../context/ToastContext';
import { ParsingContext } from '../../context/ParsingContext';
import { FormattingContext } from '../../context/FormattingContext';
import { FormFieldHandleContext } from '../../context/FormFieldHandleContext';

import { ControlledTextField } from '../../component/FormFields'

const AwsEcsTaskDefinitionCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

    const location = useLocation();

    const { 
        createFormDataMap,
        setCreateFormDataMap,

        selectedAccount,
        selectedRegion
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

    {/** Accordion IsOpen */}
    const [baseAccoIsOpen, setBaseAccoIsOpen]         = React.useState<boolean>(false);
    const [taskAccoIsOpen, setTaskAccoIsOpen]         = React.useState<boolean>(false);
    const [networkAccoIsOpen, setNetworkAccoIsOpen]   = React.useState<boolean>(false);
    const [securityAccoIsOpen, setSecurityAccoIsOpen] = React.useState<boolean>(false);
    const [storageAccoIsOpen, setStorageAccoIsOpen]   = React.useState<boolean>(false);
    const [advancedAccoIsOpen, setAdvancedAccoIsOpen] = React.useState<boolean>(false);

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

            ...(location.pathname === '/aws/resource/create' && {task_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            expression: filterKeepEmpty(serializeKeyParams(formData?.expression)),
            constraints_type: isDuplicateMode || constraintsTypeSwitchValues ?
                filterParams(serializeKeyParams(formData?.constraints_type)) : [],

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
                return Object.keys(value).length !== 0;
            }
            return true;
        };

        const parseBoolean = (value: any): boolean => {
            return value === true || value === 'true';
        };
          
        return {
            ...formData,

            /** Transform into {...}[] format, validate whether the parameter for switchValues is empty, and assign an appropriate value to switchValues. */

            expression: parseKeyValueParams(formData?.expression),
            constraints_type: parseKeyValueParams(formData?.constraints_type),
            constraints_type_for_trigger: formData?.constraints_type.some((value: any) => isMeaningfulValue(value)),

            /** Convert to boolean value (due to a library issue) */

            enable_fault_injection: parseBoolean(formData.enable_fault_injection),

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: Object.keys(formData?.tags).some((value: any) => isMeaningfulValue(value))
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {

            /** Accepted types include: string, boolean, list, and object */

            container_definitions: '',
            cpu: '',
            enable_fault_injection: false,
            size_in_gib: '',
            execution_role_arn: '',
            family: '',
            ipc_mode: '',
            memory: '',
            network_mode: '',
            pid_mode: '',
            expression: [''],
            constraints_type: [''],


            container_name: '',  // {{__start__}}
            proxy_type: '',
            AppPorts: '',
            EgressIgnoredIPs: '',
            IgnoredUID: '',
            ProxyEgressPort: '',
            ProxyIngressPort: '',
            region: '',
            requires_compatibilities: [''],
            operating_system_family: '',
            cpu_architecture: '',
            skip_destroy: false,
            task_role_arn: '',
            track_latest: false,
            volume_name: [''],
            host_path: [''],
            configure_at_launch: [''],
            autoprovision: [''],
            driver: [''],
            scope: [''],
            labels: [''],
            driver_opts: [''],
            efs_file_system_id: [''],
            efs_root_directory: [''],
            transit_encryption: [''],
            transit_encryption_port: [''],
            access_point_id: [''],
            iam: [''],
            fsx_file_system_id: [''],
            fsx_root_directory: [''],
            credentials_parameter: [''],
            domain: [''],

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
        fields: expressionFields,
        append: expressionAppend,
        remove: expressionRemove
    } = useFieldArray({
        control,
        name: 'expression'
    });
    
    const expressionLastIndex      = expressionFields.length - 1;
    const expressionInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.expression || [{ key: '', value: '' }]);
    const [expressionInputValues, setExpressionInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.expression || [{ key: '', value: '' }]);

    const { 
        fields: constraintsTypeFields,
        append: constraintsTypeAppend,
        remove: constraintsTypeRemove
    } = useFieldArray({
        control,
        name: 'constraints_type'
    });
        
    const constraintsTypeLastIndex      = constraintsTypeFields.length - 1;
    const constraintsTypeInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.constraints_type || [{ key: '', value: '' }]);
    const [constraintsTypeInputValues, setConstraintsTypeInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.constraints_type || [{ key: '', value: '' }]);
    const [constraintsTypeSwitchValues, setConstraintsTypeSwitchValues] = React.useState<boolean>(defaultFormValues?.constraints_type_for_trigger || false);
        
    const constraintsTypeConditionalFields = (formData: any) => {
        return constraintsTypeSwitchValues ? 
            [
                ...formData.constraints_type.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `constraints_type.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setAdvancedAccoIsOpen
                }))
            ]
            :
            []
    }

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

    /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields */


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

                { field: formData.container_definitions, name: 'container_definitions', type: 'manual', message: 'value is required.', accoSetter: setTaskAccoIsOpen },
                { field: formData.family, name: 'family', type: 'manual', message: 'value is required.', accoSetter: setTaskAccoIsOpen }
                
            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                ...constraintsTypeConditionalFields(formData),

                /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields */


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

    return (
        <form onSubmit={handleSubmit(handleFormSubmit, handleFormInvalid)} className="aws-resource-create-page-accordion-wrapper">

            {/** Declaration section - Accordion */}

            <Accordion expanded={baseAccoIsOpen} onChange={() => setBaseAccoIsOpen((prev) => !prev)}>

                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Default Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    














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
                </AccordionDetails>
            </Accordion>

            <Accordion expanded={taskAccoIsOpen} onChange={() => setTaskAccoIsOpen((prev) => !prev)}>
                
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Task Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>
                    
                    <Tooltip title="Please note that you should only provide values that are part of the container definition document." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                container_definitions
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='container_definitions'
                        label='required'
                        control={control}
                        multiline={true}
                        rows={4}
                        onKeyDown={(e) => {
                            if (e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="A list of valid container definitions provided as a single valid JSON document."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiInputBase-input': {
                                resize: 'vertical'
                            },
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="If the requires_compatibilities is FARGATE this field is required." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                cpu
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='cpu'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Number of cpu units used by the task."
                        idPrefix={formId.toString()}
                        type="number"
                        htmlInputProps={{ 
                            min: 0, 
                            max: 20000,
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
                                value: 20000,
                                message: 'The maximum value is 20,000.'
                            }
                        }}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="Must be unique within your account and region." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                family
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='family'
                        label='required'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="A unique name for your task definition."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="If the requires_compatibilities is FARGATE this field is required." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                memory
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='memory'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Amount (in MiB) of memory used by the task."
                        idPrefix={formId.toString()}
                        type="number"
                        htmlInputProps={{ 
                            min: 0, 
                            max: 200000,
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
                                value: 200000,
                                message: 'The maximum value is 200,000.'
                            }
                        }}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="The valid values are host and task." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                pid_mode
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='pid_mode'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Process namespace to use for the containers in the task."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />


















                </AccordionDetails>
            </Accordion>

            <Accordion expanded={networkAccoIsOpen} onChange={() => setNetworkAccoIsOpen((prev) => !prev)}>
                
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Network Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>
                    
                    <Tooltip title="The valid values are host, task, and none." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                ipc_mode
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='ipc_mode'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="IPC resource namespace to be used for the containers in the task."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="Valid values are none, bridge, awsvpc, and host." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                network_mode
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='network_mode'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Docker networking mode to use for the containers in the task."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />





















                </AccordionDetails>                
            </Accordion>

            <Accordion expanded={securityAccoIsOpen} onChange={() => setSecurityAccoIsOpen((prev) => !prev)}>
                
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Security Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>
                    
                    <Tooltip title="Grants permissions to pull images and publish logs." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                execution_role_arn
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='execution_role_arn'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="ARN of the task execution role that the Amazon ECS container agent and the Docker daemon can assume."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />



















                </AccordionDetails>
            </Accordion>

            <Accordion expanded={storageAccoIsOpen} onChange={() => setStorageAccoIsOpen((prev) => !prev)}>
                
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Storage Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>
                    
                    <Tooltip title="The minimum supported value is 21 GiB and the maximum supported value is 200 GiB." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                size_in_gib
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                    
                    <ControlledTextField
                        name='size_in_gib'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="The total amount, in GiB, of ephemeral storage to set for the task."
                        idPrefix={formId.toString()}
                        type="number"
                        htmlInputProps={{ 
                            min: 21, 
                            max: 200,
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
                                value: 21,
                                message: 'The minimum value is 21.',
                            },
                            max: {
                                value: 200,
                                message: 'The maximum value is 200.'
                            }
                        }}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />













                </AccordionDetails>
            </Accordion>

            <Accordion expanded={advancedAccoIsOpen} onChange={() => setAdvancedAccoIsOpen((prev) => !prev)}>
                
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Advanced Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>
                    
                    <Tooltip title="Default is false." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                enable_fault_injection
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='enable_fault_injection'
                        label='optional'
                        control={control}
                        helperText="Enables fault injection and allows for fault injection requests to be accepted from the task's containers."
                        type='switch'
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="Specifies a CQL expression used to place tasks based on specific conditions in ECS." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                expression
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    {
                        expressionFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`expression.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        expressionInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = expressionInputValuesRef.current[index].key;
                                    
                                        handleFieldCommit([
                                            { index, name: `expression.${index}.key`, value: value || '', setter: setExpressionInputValues, ref: expressionInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === expressionLastIndex ? `Cluster Query Language expression to apply to the constraint. a maximum of 10 items is allowed. (up to ${10 - expressionInputValuesRef.current.length} more items can be added)` : undefined}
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
                                            
                                        if (expressionFields.length >= 2) {
                                            expressionRemove(index);
                                                
                                            expressionInputValuesRef.current.splice(index, 1);
                                                
                                            setExpressionInputValues((prev) => {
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
                                    disabled={expressionFields.length === 1 || (index === 0 && expressionFields.length >= 2)}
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
                            if (expressionFields.length < 10) {
                                expressionAppend({ key: '', value: '' });
                                
                                expressionInputValuesRef.current.push({ key: '', value: '' });
                                    
                                setExpressionInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={expressionFields.length === 10}
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                    >
                        Add
                    </Button>

                    <Tooltip title="Use memberOf to restrict selection to a group of valid candidates. distinctInstance is unsupported." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                constraints_type
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='constraints_type_for_trigger'
                        label='Placement constraints type setting'
                        control={control}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setConstraintsTypeSwitchValues(e.target.checked);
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
                        constraintsTypeSwitchValues ? (
                            <>
                                {
                                    constraintsTypeFields.map((field, index) => (
                                        <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                            <ControlledTextField
                                                name={`constraints_type.${index}.key`}
                                                label='required'
                                                control={control}
                                                onChange={(e) => {
                                                    constraintsTypeInputValuesRef.current[index].key = e.target.value;
                                                }}
                                                onBlur={() => {
                                                    const value = constraintsTypeInputValuesRef.current[index].key;
                            
                                                    handleFieldCommit([
                                                        { index, name: `constraints_type.${index}.key`, value: value || '', setter: setConstraintsTypeInputValues, ref: constraintsTypeInputValuesRef }
                                                    ], setValue)
                                                }}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }}
                                                helperText={index === constraintsTypeLastIndex ? `Type of constraint. A maximum of 10 items is allowed. (up to ${10 - constraintsTypeInputValuesRef.current.length} more items can be added)` : undefined}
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
                                    
                                                    if (constraintsTypeFields.length >= 2) {
                                                        constraintsTypeRemove(index);
                            
                                                        constraintsTypeInputValuesRef.current.splice(index, 1);
                            
                                                        setConstraintsTypeInputValues((prev) => {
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
                                                disabled={constraintsTypeFields.length === 1 || (index === 0 && constraintsTypeFields.length >= 2)}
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
                                        if (constraintsTypeFields.length < 10) {
                                            constraintsTypeAppend({ key: '', value: '' });
                                    
                                            constraintsTypeInputValuesRef.current.push({ key: '', value: '' });
                                                
                                            setConstraintsTypeInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                        }
                                        setTimeout(() => {
                                            if (activeElement) {
                                                activeElement.focus();
                                            }
                                        }, 0);
                                    }}
                                    disabled={constraintsTypeFields.length === 10}
                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                                >
                                    Add
                                </Button>
                            </>
                        )
                        : 
                        <><Box></Box></>
                    }





















                </AccordionDetails>
            </Accordion>

            <div style={{ display: 'flex', gap: 25, marginTop: 16, justifyContent: 'center' }}>
                <Button type="submit" variant="outlined" aria-label="save form" sx={{ textTransform: 'none', minWidth: 80 }}>Save</Button>
                <Button variant="outlined" color="error" onClick={handleFormDelete} sx={{ textTransform: 'none', minWidth: 80 }}>Delete</Button>
            </div>
        </form>
    );
}, (prevProps, nextProps) => {
    return prevProps.formId === nextProps.formId;
});

export default AwsEcsTaskDefinitionCreateForm;
