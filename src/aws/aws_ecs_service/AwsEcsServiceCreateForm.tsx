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

const AwsEcsServiceCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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
    const [deploymentAccoIsOpen, setDeploymentAccoIsOpen] = React.useState<boolean>(false);
    const [computeAccoIsOpen, setComputeAccoIsOpen] = React.useState<boolean>(false);
    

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

            ...(location.pathname === '/aws/resource/create' && {ecs_service_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            alarm_names: filterParams(serializeKeyParams(formData?.alarm_names)),
            base: filterKeepEmpty(serializeKeyParams(formData?.base)),
            capacity_provider: filterKeepEmpty(serializeKeyParams(formData?.capacity_provider)),
            weight: filterKeepEmpty(serializeKeyParams(formData?.weight)),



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

        const formatJsonForTextarea = (value: any): string => {
            if (!value) { return '' };
            return typeof value === 'string' ? value : JSON.stringify(value, null, 4)
        };

        return {
            ...formData,

            /** Transform into {...}[] format, validate whether the parameter for switchValues is empty, and assign an appropriate value to switchValues. */

            alarm_names: parseKeyValueParams(formData?.alarm_names),
            base: parseKeyValueParams(formData?.base),
            capacity_provider: parseKeyValueParams(formData?.capacity_provider),
            weight: parseKeyValueParams(formData?.weight),



            /** Convert to boolean value (due to a library issue) */

            enable_fault_injection: parseBoolean(formData.enable_fault_injection),

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: Object.keys(formData?.tags).some((value: any) => isMeaningfulValue(value))
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {

            /** Accepted types include: string, boolean, list, and object */

            alarm_names: [''],
            alarm_enable: false,
            alarm_rollback: false,
            availability_zone_rebalancing: '',
            base: [''],
            capacity_provider: [''],
            weight: [''],
            ecs_cluster: '',
            circuit_breaker_enable: false,
            circuit_breaker_rollback: false,
            strategy: '',
            bake_time_in_minutes: '',
            hook_details: [''],
            hook_target_arn: [''],
            lifecycle_stages: [['']],
            lifecycle_hook_role_arn: [''],
            deployment_controller_type: '',
            deployment_maximum_percent: '',
            deployment_minimum_healthy_percent: '',
            desired_count: '',
            enable_ecs_managed_tags: false,
            enable_execute_command: false,
            force_delete: false,
            force_new_deployment: false,
            health_check_grace_period_seconds: '',
            iam_role: '',
            launch_type: '',
            lb_container_name: [''],
            lb_container_port: [''],
            elb_name: [''],
            lb_target_group_arn: [''],
            alternate_target_group_arn: [''],
            production_listener_rule: [''],
            lb_advanced_role_arn: [''],
            test_listener_rule: [''],
            ecs_service_name: '',
            assign_public_ip: false,
            security_groups: [''],
            subnets: [''],
            field: [''],
            ordered_placement_type: [''],
            expression: [''],
            placement_constraint_type: [''],
            platform_version: '',
            propagate_tags: '',
            region: '',
            scheduling_strategy: '',
            service_connect_enabled: false,
            namespace: '',
            log_driver: '',
            options: {'': ''},
            secret_option_name: [''],
            value_from: [''],
            discovery_name: [''],
            ingress_port_override: [''],
            service_port_name: [''],
            dns_name: [''],
            client_alias_port: [''],
            header_name: [''],
            exact: [''],
            idle_timeout_seconds: [''],
            per_request_timeout_seconds: [''],
            tls_role_arn: [''],
            kms_key: [''],
            aws_pca_authority_arn: [''],
            registry_container_name: '',
            registry_container_port: '',
            registry_port: '',
            registry_arn: '',
            sigint_rollback: false,
            task_definition: '',
            triggers: {'': ''},
            volume_name: '',
            encrypted: false,
            file_system_type: '',
            iops: '',
            kms_key_id: '',
            volume_role_arn: '',
            size_in_gb: '',
            snapshot_id: '',
            throughput: '',
            volume_initialization_rate: '',
            volume_type: '',
            volume_propagate_tags: [''],
            resource_type: [''],
            volume_tags: [''],
            vpc_lattice_port_name: [''],
            vpc_lattice_role_arn: [''],
            vpc_lattice_target_group_arn: [''],
            wait_for_steady_state: false,
            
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
        fields: alarmNamesFields,
        append: alarmNamesAppend,
        remove: alarmNamesRemove
    } = useFieldArray({
        control,
        name: 'alarm_names'
    });
        
    const alarmNamesLastIndex      = alarmNamesFields.length - 1;
    const alarmNamesInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.alarm_names || [{ key: '', value: '' }]);
    const [alarmNamesInputValues, setAlarmNamesInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.alarm_names || [{ key: '', value: '' }]);

    const { 
        fields: baseFields,
        append: baseAppend,
        remove: baseRemove
    } = useFieldArray({
        control,
        name: 'base'
    });
        
    const baseLastIndex      = baseFields.length - 1;
    const baseInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.base || [{ key: '', value: '' }]);
    const [baseInputValues, setBaseInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.base || [{ key: '', value: '' }]);

    const { 
        fields: capacityProviderFields,
        append: capacityProviderAppend,
        remove: capacityProviderRemove
    } = useFieldArray({
        control,
        name: 'capacity_provider'
    });
        
    const capacityProviderLastIndex      = capacityProviderFields.length - 1;
    const capacityProviderInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.capacity_provider || [{ key: '', value: '' }]);
    const [capacityProviderInputValues, setCapacityProviderInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.capacity_provider || [{ key: '', value: '' }]);

    const { 
        fields: weightFields,
        append: weightAppend,
        remove: weightRemove
    } = useFieldArray({
        control,
        name: 'weight'
    });
        
    const weightLastIndex      = weightFields.length - 1;
    const weightInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.weight || [{ key: '', value: '' }]);
    const [weightInputValues, setWeightInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.weight || [{ key: '', value: '' }]);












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

    return (
        <form onSubmit={handleSubmit(handleFormSubmit, handleFormInvalid)} className="aws-resource-create-page-accordion-wrapper">

            {/** Declaration section - Accordion */}


{/* 




[순수파라미터]










hook_details
hook_target_arn
lifecycle_stages
lifecycle_hook_role_arn
deployment_controller_type
deployment_maximum_percent
deployment_minimum_healthy_percent
desired_count
enable_ecs_managed_tags
enable_execute_command
force_delete
force_new_deployment
health_check_grace_period_seconds
iam_role
launch_type
lb_container_name
lb_container_port
elb_name
lb_target_group_arn
alternate_target_group_arn
production_listener_rule
lb_advanced_role_arn
test_listener_rule
ecs_service_name
assign_public_ip
security_groups
subnets
field
ordered_placement_type
expression
placement_constraint_type
platform_version
propagate_tags
region
scheduling_strategy
service_connect_enabled
namespace
log_driver
options
secret_option_name
value_from
discovery_name
ingress_port_override
service_port_name
dns_name
client_alias_port
header_name
exact
idle_timeout_seconds
per_request_timeout_seconds
tls_role_arn
kms_key
aws_pca_authority_arn
registry_container_name
registry_container_port
registry_port
registry_arn
sigint_rollback
task_definition
triggers
volume_name
encrypted
file_system_type
iops
kms_key_id
volume_role_arn
size_in_gb
snapshot_id
throughput
volume_initialization_rate
volume_type
volume_propagate_tags
resource_type
volume_tags
vpc_lattice_port_name
vpc_lattice_role_arn
vpc_lattice_target_group_arn
wait_for_steady_state 

*/}





            <Accordion expanded={baseAccoIsOpen} onChange={() => setBaseAccoIsOpen((prev) => !prev)}>

                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Default Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="Specifies the ECS cluster where the service or resource will be deployed. Must reference an existing cluster ARN." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                ecs_cluster
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='ecs_cluster'
                        // label='required'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="ARN of an ECS cluster."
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













            <Accordion expanded={computeAccoIsOpen} onChange={() => setComputeAccoIsOpen((prev) => !prev)}>
                                                
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Compute Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="Within a capacity provider strategy, only one capacity provider can be assigned a base value." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                base
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    {
                        baseFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`base.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        baseInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = baseInputValuesRef.current[index].key;
                                    
                                        handleFieldCommit([
                                            { index, name: `base.${index}.key`, value: value || '', setter: setBaseInputValues, ref: baseInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === baseLastIndex ? `The base sets the minimum tasks on the capacity provider. a maximum of 30 items is allowed. (up to ${30 - baseInputValuesRef.current.length} more items can be added)` : undefined}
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
                                            
                                        if (baseFields.length >= 2) {
                                            baseRemove(index);
                                                
                                            baseInputValuesRef.current.splice(index, 1);
                                                
                                            setBaseInputValues((prev) => {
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
                                    disabled={baseFields.length === 1 || (index === 0 && baseFields.length >= 2)}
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
                            if (baseFields.length < 30) {
                                baseAppend({ key: '', value: '' });
                                
                                baseInputValuesRef.current.push({ key: '', value: '' });
                                    
                                setBaseInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={baseFields.length === 30}
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                    >
                        Add
                    </Button>

                    <Tooltip title="Specifies which registered capacity provider the tasks should run on." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                capacity_provider
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    {
                        capacityProviderFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`capacity_provider.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        capacityProviderInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = capacityProviderInputValuesRef.current[index].key;
                                    
                                        handleFieldCommit([
                                            { index, name: `capacity_provider.${index}.key`, value: value || '', setter: setCapacityProviderInputValues, ref: capacityProviderInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === capacityProviderLastIndex ? `Short name of the capacity provider. a maximum of 30 items is allowed. (up to ${30 - capacityProviderInputValuesRef.current.length} more items can be added)` : undefined}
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
                                            
                                        if (capacityProviderFields.length >= 2) {
                                            capacityProviderRemove(index);
                                                
                                            capacityProviderInputValuesRef.current.splice(index, 1);
                                                
                                            setCapacityProviderInputValues((prev) => {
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
                                    disabled={capacityProviderFields.length === 1 || (index === 0 && capacityProviderFields.length >= 2)}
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
                            if (capacityProviderFields.length < 30) {
                                capacityProviderAppend({ key: '', value: '' });
                                
                                capacityProviderInputValuesRef.current.push({ key: '', value: '' });
                                    
                                setCapacityProviderInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={capacityProviderFields.length === 30}
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                    >
                        Add
                    </Button>

                    <Tooltip title="It represents a proportion of the total number of launched tasks." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                weight
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    {
                        weightFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`weight.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        weightInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = weightInputValuesRef.current[index].key;
                                    
                                        handleFieldCommit([
                                            { index, name: `weight.${index}.key`, value: value || '', setter: setWeightInputValues, ref: weightInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === weightLastIndex ? `The weight sets the task share for the capacity provider. a maximum of 30 items is allowed. (up to ${30 - weightInputValuesRef.current.length} more items can be added)` : undefined}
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
                                            
                                        if (weightFields.length >= 2) {
                                            weightRemove(index);
                                                
                                            weightInputValuesRef.current.splice(index, 1);
                                                
                                            setWeightInputValues((prev) => {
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
                                    disabled={weightFields.length === 1 || (index === 0 && weightFields.length >= 2)}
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
                            if (weightFields.length < 30) {
                                weightAppend({ key: '', value: '' });
                                
                                weightInputValuesRef.current.push({ key: '', value: '' });
                                    
                                setWeightInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={weightFields.length === 30}
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                    >
                        Add
                    </Button>








                    
                </AccordionDetails>
            </Accordion>



















            <Accordion expanded={deploymentAccoIsOpen} onChange={() => setDeploymentAccoIsOpen((prev) => !prev)}>
                                                
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Deployment Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="Names must refer to existing CloudWatch alarms." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                alarm_names
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    {
                        alarmNamesFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`alarm_names.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        alarmNamesInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = alarmNamesInputValuesRef.current[index].key;
                                    
                                        handleFieldCommit([
                                            { index, name: `alarm_names.${index}.key`, value: value || '', setter: setAlarmNamesInputValues, ref: alarmNamesInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === alarmNamesLastIndex ? `One or more CloudWatch alarm names. a maximum of 30 items is allowed. (up to ${30 - alarmNamesInputValuesRef.current.length} more items can be added)` : undefined}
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
                                            
                                        if (alarmNamesFields.length >= 2) {
                                            alarmNamesRemove(index);
                                                
                                            alarmNamesInputValuesRef.current.splice(index, 1);
                                                
                                            setAlarmNamesInputValues((prev) => {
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
                                    disabled={alarmNamesFields.length === 1 || (index === 0 && alarmNamesFields.length >= 2)}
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
                            if (alarmNamesFields.length < 30) {
                                alarmNamesAppend({ key: '', value: '' });
                                
                                alarmNamesInputValuesRef.current.push({ key: '', value: '' });
                                    
                                setAlarmNamesInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={alarmNamesFields.length === 30}
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                    >
                        Add
                    </Button>

                    <Tooltip title="Enables CloudWatch alarms to monitor deployments and trigger rollback if necessary." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                alarm_enable
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='alarm_enable'
                        // label='required'
                        label='optional'
                        control={control}
                        helperText="Whether to use the CloudWatch alarm option in the service deployment process."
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

                    <Tooltip title="When rollback is enabled, a failed deployment is reverted to the last successful deployment." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                alarm_rollback
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='alarm_rollback'
                        // label='required'
                        label='optional'
                        control={control}
                        helperText="Specifies whether Amazon ECS should roll back the service if a deployment fails."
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

                    <Tooltip title="If unspecified, new services default to ENABLED when compatible, existing services keep their current setting, and unset services are treated as DISABLED." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                availability_zone_rebalancing
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='availability_zone_rebalancing'
                        // label='required'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Specifies whether ECS automatically redistributes tasks across Availability Zones to improve availability."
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

                    <Tooltip title="Determines whether failed deployments trigger an automatic rollback to the previous stable version." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                circuit_breaker_enable
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='circuit_breaker_enable'
                        // label='required'
                        label='optional'
                        control={control}
                        helperText="Whether to enable the deployment circuit breaker logic for the service."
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

                    <Tooltip title="If enabled, the service is rolled back to the last successfully completed deployment." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                circuit_breaker_rollback
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='circuit_breaker_rollback'
                        // label='required'
                        label='optional'
                        control={control}
                        helperText="The rollback parameter specifies whether ECS should revert the service if a deployment fails."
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

                    <Tooltip title="Valid values are ROLLING, BLUE_GREEN, LINEAR, and CANARY, with the default being ROLLING." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                strategy
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='strategy'
                        // label='required'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="The strategy parameter specifies the type of deployment strategy for the service."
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

                    <Tooltip title="It applies to BLUE_GREEN, LINEAR, and CANARY strategies, with a valid range of 0–1440 minutes." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                bake_time_in_minutes
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='bake_time_in_minutes'
                        // label='required'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="The bake_time_in_minutes sets the wait time before replacing the old deployment."
                        idPrefix={formId.toString()}
                        type="number"
                        htmlInputProps={{ 
                            min: 0, 
                            max: 1440,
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
                                value: 1440,
                                message: 'The maximum value is 1440 minutes (24 hours).'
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

export default AwsEcsServiceCreateForm;
