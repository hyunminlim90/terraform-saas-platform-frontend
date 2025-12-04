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
    const [serviceAccoIsOpen, setServiceAccoIsOpen] = React.useState<boolean>(false);
    const [advancedAccoIsOpen, setAdvancedAccoIsOpen] = React.useState<boolean>(false);
    const [troubleshootingAccoIsOpen, setTroubleshootingAccoIsOpen] = React.useState<boolean>(false);
    const [loadBalancerAccoIsOpen, setLoadBalancerAccoIsOpen] = React.useState<boolean>(false);
    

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
            hook_details: isDuplicateMode || hookDetailsSwitchValues ?
            serializeKeyValueParams(formData?.hook_details, 'customIdArrayObjects') : [],
            hook_target_arn: filterKeepEmpty(serializeKeyParams(formData?.hook_target_arn)),
            lifecycle_stages: isDuplicateMode || lifecycleStagesSwitchValues ?
                serializeKeyValueParams(formData?.lifecycle_stages, 'customIdArrayList') : [],
            lifecycle_hook_role_arn: filterKeepEmpty(serializeKeyParams(formData?.lifecycle_hook_role_arn)),
            lb_container_name: filterKeepEmpty(serializeKeyParams(formData?.lb_container_name)),
            lb_container_port: filterKeepEmpty(serializeKeyParams(formData?.lb_container_port)),
            elb_name: filterKeepEmpty(serializeKeyParams(formData?.elb_name)),
            lb_target_group_arn: filterKeepEmpty(serializeKeyParams(formData?.lb_target_group_arn)),
            alternate_target_group_arn: filterKeepEmpty(serializeKeyParams(formData?.alternate_target_group_arn)),
            
                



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
            hook_details_count: parseKeyValueParams(formData?.hook_details, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            hook_details: parseKeyValueParams(formData?.hook_details, 'customIdArrayObjects'),
            hook_details_for_trigger: formData?.hook_details.some((value: any) => isMeaningfulValue(value)),
            hook_target_arn: parseKeyValueParams(formData?.hook_target_arn),
            lifecycle_stages_count: parseKeyValueParams(formData?.lifecycle_stages, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            lifecycle_stages: parseKeyValueParams(formData?.lifecycle_stages, 'customIdArrayObjects'),
            lifecycle_stages_for_trigger: formData?.lifecycle_stages.some((value: any) => isMeaningfulValue(value)),
            lifecycle_hook_role_arn: parseKeyValueParams(formData?.lifecycle_hook_role_arn),
            lb_container_name: parseKeyValueParams(formData?.lb_container_name),
            lb_container_port: parseKeyValueParams(formData?.lb_container_port),
            elb_name: parseKeyValueParams(formData?.elb_name),
            lb_target_group_arn: parseKeyValueParams(formData?.lb_target_group_arn),
            alternate_target_group_arn: parseKeyValueParams(formData?.alternate_target_group_arn),
            
            
            

            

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
            lifecycle_stages: [''],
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
        fields: hookDetailsCountFields,
        append: hookDetailsCountAppend,
        remove: hookDetailsCountRemove
    } = useFieldArray({
        control,
        name: 'hook_details_count'
    });
        
    const {
        fields: hookDetailsFields,
        append: hookDetailsAppend,
        insert: hookDetailsInsert,
        remove: hookDetailsRemove
    } = useFieldArray<{
        hook_details: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'hook_details'>
    ({
        control,
        name: 'hook_details'
    });
                            
    const hookDetailsFieldsWithOriginalIdx = hookDetailsFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const hookDetailsInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.hook_details || [{ customId: 0, key: '', value: '' }]);
    const [hookDetailsInputValues, setHookDetailsInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.hook_details || [{ customId: 0, key: '', value: '' }]);
    const [hookDetailsSwitchValues, setHookDetailsSwitchValues] = React.useState<boolean>(defaultFormValues?.hook_details_for_trigger || false);

    // const hookDetailsConditionalFields = (formData: any) => {
    //     return hookDetailsSwitchValues ? 
    //         [
    //             ...formData.hook_details.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `hook_details.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setDeploymentAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: hookTargetArnFields,
        append: hookTargetArnAppend,
        remove: hookTargetArnRemove
    } = useFieldArray({
        control,
        name: 'hook_target_arn'
    });
        
    const hookTargetArnLastIndex      = hookTargetArnFields.length - 1;
    const hookTargetArnInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.hook_target_arn || [{ key: '', value: '' }]);
    const [hookTargetArnInputValues, setHookTargetArnInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.hook_target_arn || [{ key: '', value: '' }]);

    const { 
        fields: lifecycleStagesCountFields,
        append: lifecycleStagesCountAppend,
        remove: lifecycleStagesCountRemove
    } = useFieldArray({
        control,
        name: 'lifecycle_stages_count'
    });
        
    const {
        fields: lifecycleStagesFields,
        append: lifecycleStagesAppend,
        insert: lifecycleStagesInsert,
        remove: lifecycleStagesRemove
    } = useFieldArray<{
        lifecycle_stages: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'lifecycle_stages'>
    ({
        control,
        name: 'lifecycle_stages'
    });
                            
    const lifecycleStagesFieldsWithOriginalIdx = lifecycleStagesFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const lifecycleStagesInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.lifecycle_stages || [{ customId: 0, key: '', value: '' }]);
    const [lifecycleStagesInputValues, setLifecycleStagesInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.lifecycle_stages || [{ customId: 0, key: '', value: '' }]);
    const [lifecycleStagesSwitchValues, setLifecycleStagesSwitchValues] = React.useState<boolean>(defaultFormValues?.lifecycle_stages_for_trigger || false);

    // const lifecycleStagesConditionalFields = (formData: any) => {
    //     return lifecycleStagesSwitchValues ? 
    //         [
    //             ...formData.lifecycle_stages.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `lifecycle_stages.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setDeploymentAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: lifecycleHookRoleArnFields,
        append: lifecycleHookRoleArnAppend,
        remove: lifecycleHookRoleArnRemove
    } = useFieldArray({
        control,
        name: 'lifecycle_hook_role_arn'
    });
        
    const lifecycleHookRoleArnLastIndex      = lifecycleHookRoleArnFields.length - 1;
    const lifecycleHookRoleArnInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.lifecycle_hook_role_arn || [{ key: '', value: '' }]);
    const [lifecycleHookRoleArnInputValues, setLifecycleHookRoleArnInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.lifecycle_hook_role_arn || [{ key: '', value: '' }]);

    const { 
        fields: lbContainerNameFields,
        append: lbContainerNameAppend,
        remove: lbContainerNameRemove
    } = useFieldArray({
        control,
        name: 'lb_container_name'
    });
        
    const lbContainerNameLastIndex      = lbContainerNameFields.length - 1;
    const lbContainerNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.lb_container_name || [{ key: '', value: '' }]);
    const [lbContainerNameInputValues, setLbContainerNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.lb_container_name || [{ key: '', value: '' }]);

    const { 
        fields: lbContainerPortFields,
        append: lbContainerPortAppend,
        remove: lbContainerPortRemove
    } = useFieldArray({
        control,
        name: 'lb_container_port'
    });
        
    const lbContainerPortLastIndex      = lbContainerPortFields.length - 1;
    const lbContainerPortInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.lb_container_port || [{ key: '', value: '' }]);
    const [lbContainerPortInputValues, setLbContainerPortInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.lb_container_port || [{ key: '', value: '' }]);

    const { 
        fields: elbNameFields,
        append: elbNameAppend,
        remove: elbNameRemove
    } = useFieldArray({
        control,
        name: 'elb_name'
    });
        
    const elbNameLastIndex      = elbNameFields.length - 1;
    const elbNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.elb_name || [{ key: '', value: '' }]);
    const [elbNameInputValues, setElbNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.elb_name || [{ key: '', value: '' }]);

    const { 
        fields: lbTargetGroupArnFields,
        append: lbTargetGroupArnAppend,
        remove: lbTargetGroupArnRemove
    } = useFieldArray({
        control,
        name: 'lb_target_group_arn'
    });
        
    const lbTargetGroupArnLastIndex      = lbTargetGroupArnFields.length - 1;
    const lbTargetGroupArnInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.lb_target_group_arn || [{ key: '', value: '' }]);
    const [lbTargetGroupArnInputValues, setLbTargetGroupArnInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.lb_target_group_arn || [{ key: '', value: '' }]);

    const { 
        fields: alternateTargetGroupArnFields,
        append: alternateTargetGroupArnAppend,
        remove: alternateTargetGroupArnRemove
    } = useFieldArray({
        control,
        name: 'alternate_target_group_arn'
    });
        
    const alternateTargetGroupArnLastIndex      = alternateTargetGroupArnFields.length - 1;
    const alternateTargetGroupArnInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.alternate_target_group_arn || [{ key: '', value: '' }]);
    const [alternateTargetGroupArnInputValues, setAlternateTargetGroupArnInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.alternate_target_group_arn || [{ key: '', value: '' }]);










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

                // ...hookDetailsConditionalFields(formData),
                // ...lifecycleStagesConditionalFields(formData),
                
                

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










            <Accordion expanded={serviceAccoIsOpen} onChange={() => setServiceAccoIsOpen((prev) => !prev)}>
                                                
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Service Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="This parameter should not be provided when using the DAEMON scheduling strategy." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                desired_count
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='desired_count'
                        // label='required'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Specifies the number of task definition instances that the service should launch and keep running, with a default value of 0."
                        idPrefix={formId.toString()}
                        type="number"
                        htmlInputProps={{ 
                            min: 0, 
                            max: 500,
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
                                value: 500,
                                message: 'The maximum value is 500 count.'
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

                    <Tooltip title="This role is required only if your service uses a load balancer and your task definition does not use the awsvpc network mode; otherwise, the ECS service-linked role is used by default." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                iam_role
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='iam_role'
                        // label='required'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Specify the ARN of the IAM role that allows Amazon ECS to make calls to your load balancer on your behalf."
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

                    <Tooltip title="The default is EC2, and this parameter conflicts with capacity_provider_strategy." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                launch_type
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='launch_type'
                        // label='required'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Specify the launch type on which to run your service, with valid values of EC2, FARGATE, or EXTERNAL."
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

                    <Tooltip title="To configure for the Hook Detail, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                hook_details
                                
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />    
                            </Box>
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='hook_details_for_trigger'
                        label='Hook Detail setting'
                        control={control}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setHookDetailsSwitchValues(e.target.checked);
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
                        hookDetailsSwitchValues ? (
                            <>
                                <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                        
                                    <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>hook_details</span> entity</Typography>
                                        
                                    <IconButton 
                                        onClick={() => {
                                            const activeElement = document.activeElement as HTMLElement | null;
                        
                                            if (hookDetailsCountFields.length < 20) {
                                                const newIndex = hookDetailsCountFields.length;
                        
                                                const insertAt = hookDetailsFields.findIndex((f) => Number(f.customId) > newIndex);
                                                const targetInsertIndex = insertAt !== -1 ? insertAt : hookDetailsFields.length;
                        
                                                hookDetailsInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                hookDetailsInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                setHookDetailsInputValues((prev) => {
                                                    const newArr = [...prev];
                                                    newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    return newArr;
                                                });
                            
                                                hookDetailsCountAppend({ key: '', value: '' });
                                            }
                            
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={hookDetailsCountFields.length === 20}
                                        sx={{
                                            width: 36,
                                            height: 36,
                                            padding: 0,
                                            borderRadius: '8px',
                                            minWidth: 0,
                                            '&:hover': {
                                                backgroundColor: 'rgba(0, 0, 0, 0.05)'
                                            }
                                        }}
                                    >
                                        <AddBoxIcon />
                                    </IconButton>
                                </Box>
                            
                                {
                                    hookDetailsCountFields.map((field, index) => (
                                        <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                            
                                            <Box display="flex" alignItems="center">
                                
                                                <Tooltip title="These values can be forwarded to the target’s invocation, such as when invoking a Lambda function." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                    <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                        <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                            hook_details[{index}]
                                                        </Box>
                                                        <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                    </Box>
                                                </Tooltip>
                                
                                                <IconButton
                                                    color="error"
                                                    onClick={() => {
                                                        const activeElement = document.activeElement as HTMLElement | null;
                                    
                                                        if (hookDetailsCountFields.length >= 2) {
                                                            const currentValues = getValues('hook_details');
                                                            const targetHookDetailsIndexes = hookDetailsFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                        
                                                            let updatedValues = [...currentValues];
                                                            for (let i = targetHookDetailsIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetHookDetailsIndexes[i], 1) }
                                                            updatedValues = shiftKeys(index, updatedValues);
                                        
                                                            hookDetailsInputValuesRef.current = updatedValues;
                                                            setHookDetailsInputValues([...updatedValues]);
                                                            for (let i = hookDetailsFields.length - 1; i >= 0; i--) { hookDetailsRemove(i); }
                                                            updatedValues.forEach((item) => { hookDetailsAppend(item); });
                                        
                                                            hookDetailsCountRemove(index);
                                                        }
                                                        setTimeout(() => {
                                                            if (activeElement) {
                                                                activeElement.focus();
                                                            }
                                                        }, 0);
                                                    }}
                                                    disabled={hookDetailsCountFields.length === 1 || (index === 0 && hookDetailsCountFields.length >= 2)}
                                                    sx={{
                                                        whiteSpace: 'nowrap',
                                                        height: 'fit-content'
                                                    }}
                                                    >
                                                        <DeleteIcon />
                                                </IconButton>
                                            </Box>
                                            
                                            {
                                                hookDetailsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                    <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                        <ControlledTextField
                                                            name={`hook_details.${innerField.originalIndex}.key`}
                                                            // label={'required'}
                                                            label={'optional'}
                                                            control={control}
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                                    e.preventDefault();
                                                                    (e.target as HTMLInputElement).blur();
                                                                }
                                                            }}
                                                            helperText={innerIndex === hookDetailsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `hook_details defines custom values sent to the lifecycle hook target.` : undefined}
                                                            idPrefix={formId.toString()}
                                                            sx={{
                                                                '& .MuiFormHelperText-root': {
                                                                    marginTop: '10px',
                                                                    fontSize: '0.65rem'
                                                                }
                                                            }}
                                                        />
                                                        <ControlledTextField
                                                            name={`hook_details.${innerField.originalIndex}.value`}
                                                            label={'optional'}
                                                            control={control}
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                                    e.preventDefault();
                                                                    (e.target as HTMLInputElement).blur();
                                                                }
                                                            }}
                                                            helperText={innerIndex === hookDetailsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `(Up to ${30 - hookDetailsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                
                                                                const filteredWithOriginalIdx = hookDetailsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                const target = filteredWithOriginalIdx[innerIndex];
                                                    
                                                                if (target && filteredWithOriginalIdx.length >= 2) {
                                                                    hookDetailsRemove(target.originalIndex);
                                                                    hookDetailsInputValuesRef.current.splice(target.originalIndex, 1);
                                                                    setHookDetailsInputValues((prev) => {
                                                                        const newArr = [...prev];
                                                                        newArr.splice(target.originalIndex, 1);
                                                                        return newArr;
                                                                    });
                                                                }
                                                                setTimeout(() => {
                                                                    if (activeElement) {
                                                                        activeElement.focus();
                                                                    }
                                                                }, 0);
                                                            }}
                                                            disabled={hookDetailsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && hookDetailsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                            
                                                    const filteredWithOriginalIdx = hookDetailsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                            
                                                    if (filteredWithOriginalIdx.length < 30) {
                                                        const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                            filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                            :
                                                            hookDetailsFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                hookDetailsFields.findIndex((field) => Number(field.customId) > index)
                                                                :
                                                                hookDetailsFields.length;
                                                    
                                                        hookDetailsInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                        
                                                        hookDetailsInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                
                                                        setHookDetailsInputValues((prev) => {
                                                            const newArr = [...prev];
                                                            newArr.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                            return newArr;
                                                        });
                                                    }
                                                    setTimeout(() => {
                                                        if (activeElement) {
                                                            activeElement.focus();
                                                        }
                                                    }, 0);
                                                }}
                                                disabled={hookDetailsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 30}
                                                sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === hookDetailsCountFields.length - 1 ? '20px' : '0px' }}
                                            >
                                                Add
                                            </Button>
                                        </Box>
                                    ))
                                }
                            </>
                        )
                        :
                        <><Box></Box></>
                    }

                    <Tooltip title="The Lambda function must allow ECS to invoke it and handle lifecycle hook events." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                hook_target_arn
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    {
                        hookTargetArnFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`hook_target_arn.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        hookTargetArnInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = hookTargetArnInputValuesRef.current[index].key;
                                    
                                        handleFieldCommit([
                                            { index, name: `hook_target_arn.${index}.key`, value: value || '', setter: setHookTargetArnInputValues, ref: hookTargetArnInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === hookTargetArnLastIndex ? `ARN of the Lambda function to invoke for the lifecycle hook. a maximum of 30 items is allowed. (up to ${30 - hookTargetArnInputValuesRef.current.length} more items can be added)` : undefined}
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
                                            
                                        if (hookTargetArnFields.length >= 2) {
                                            hookTargetArnRemove(index);
                                                
                                            hookTargetArnInputValuesRef.current.splice(index, 1);
                                                
                                            setHookTargetArnInputValues((prev) => {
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
                                    disabled={hookTargetArnFields.length === 1 || (index === 0 && hookTargetArnFields.length >= 2)}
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
                            if (hookTargetArnFields.length < 30) {
                                hookTargetArnAppend({ key: '', value: '' });
                                
                                hookTargetArnInputValuesRef.current.push({ key: '', value: '' });
                                    
                                setHookTargetArnInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={hookTargetArnFields.length === 30}
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                    >
                        Add
                    </Button>

                    <Tooltip title="To configure for the Lifecycle Stage, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                lifecycle_stages
                                
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Box>
                    </Tooltip>
                    
                    <ControlledTextField
                        name='lifecycle_stages_for_trigger'
                        label='Lifecycle Stage setting'
                        control={control}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setLifecycleStagesSwitchValues(e.target.checked);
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
                        lifecycleStagesSwitchValues ? (
                            <>
                                <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                        
                                    <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>lifecycle_stages</span> entity</Typography>
                                        
                                    <IconButton 
                                        onClick={() => {
                                            const activeElement = document.activeElement as HTMLElement | null;
                        
                                            if (lifecycleStagesCountFields.length < 20) {
                                                const newIndex = lifecycleStagesCountFields.length;
                        
                                                const insertAt = lifecycleStagesFields.findIndex((f) => Number(f.customId) > newIndex);
                                                const targetInsertIndex = insertAt !== -1 ? insertAt : lifecycleStagesFields.length;
                        
                                                lifecycleStagesInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                lifecycleStagesInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                setLifecycleStagesInputValues((prev) => {
                                                    const newArr = [...prev];
                                                    newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    return newArr;
                                                });
                            
                                                lifecycleStagesCountAppend({ key: '', value: '' });
                                            }
                            
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={lifecycleStagesCountFields.length === 20}
                                        sx={{
                                            width: 36,
                                            height: 36,
                                            padding: 0,
                                            borderRadius: '8px',
                                            minWidth: 0,
                                            '&:hover': {
                                                backgroundColor: 'rgba(0, 0, 0, 0.05)'
                                            }
                                        }}
                                    >
                                        <AddBoxIcon />
                                    </IconButton>
                                </Box>
                            
                                {
                                    lifecycleStagesCountFields.map((field, index) => (
                                        <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                            
                                            <Box display="flex" alignItems="center">
                                
                                                <Tooltip title="Valid values include RECONCILE_SERVICE, PRE_SCALE_UP, POST_SCALE_UP, TEST_TRAFFIC_SHIFT, POST_TEST_TRAFFIC_SHIFT, PRODUCTION_TRAFFIC_SHIFT, and POST_PRODUCTION_TRAFFIC_SHIFT." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                    <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                        <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                            lifecycle_stages[{index}]
                                                        </Box>
                                                        <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                    </Box>
                                                </Tooltip>
                                
                                                <IconButton
                                                    color="error"
                                                    onClick={() => {
                                                        const activeElement = document.activeElement as HTMLElement | null;
                                    
                                                        if (lifecycleStagesCountFields.length >= 2) {
                                                            const currentValues = getValues('lifecycle_stages');
                                                            const targetLifecycleStagesIndexes = lifecycleStagesFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                        
                                                            let updatedValues = [...currentValues];
                                                            for (let i = targetLifecycleStagesIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetLifecycleStagesIndexes[i], 1) }
                                                            updatedValues = shiftKeys(index, updatedValues);
                                        
                                                            lifecycleStagesInputValuesRef.current = updatedValues;
                                                            setLifecycleStagesInputValues([...updatedValues]);
                                                            for (let i = lifecycleStagesFields.length - 1; i >= 0; i--) { lifecycleStagesRemove(i); }
                                                            updatedValues.forEach((item) => { lifecycleStagesAppend(item); });
                                        
                                                            lifecycleStagesCountRemove(index);
                                                        }
                                                        setTimeout(() => {
                                                            if (activeElement) {
                                                                activeElement.focus();
                                                            }
                                                        }, 0);
                                                    }}
                                                    disabled={lifecycleStagesCountFields.length === 1 || (index === 0 && lifecycleStagesCountFields.length >= 2)}
                                                    sx={{
                                                        whiteSpace: 'nowrap',
                                                        height: 'fit-content'
                                                    }}
                                                    >
                                                        <DeleteIcon />
                                                </IconButton>
                                            </Box>
                                            
                                            {
                                                lifecycleStagesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                    <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                        <ControlledTextField
                                                            name={`lifecycle_stages.${innerField.originalIndex}.key`}
                                                            // label={'required'}
                                                            label={'optional'}
                                                            control={control}
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                                    e.preventDefault();
                                                                    (e.target as HTMLInputElement).blur();
                                                                }
                                                            }}
                                                            helperText={innerIndex === lifecycleStagesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `This argument specifies the deployment lifecycle stages during which the hook must be invoked. (Up to ${30 - lifecycleStagesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                
                                                                const filteredWithOriginalIdx = lifecycleStagesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                const target = filteredWithOriginalIdx[innerIndex];
                                                    
                                                                if (target && filteredWithOriginalIdx.length >= 2) {
                                                                    lifecycleStagesRemove(target.originalIndex);
                                                                    lifecycleStagesInputValuesRef.current.splice(target.originalIndex, 1);
                                                                    setLifecycleStagesInputValues((prev) => {
                                                                        const newArr = [...prev];
                                                                        newArr.splice(target.originalIndex, 1);
                                                                        return newArr;
                                                                    });
                                                                }
                                                                setTimeout(() => {
                                                                    if (activeElement) {
                                                                        activeElement.focus();
                                                                    }
                                                                }, 0);
                                                            }}
                                                            disabled={lifecycleStagesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && lifecycleStagesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                            
                                                    const filteredWithOriginalIdx = lifecycleStagesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                            
                                                    if (filteredWithOriginalIdx.length < 30) {
                                                        const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                            filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                            :
                                                            lifecycleStagesFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                lifecycleStagesFields.findIndex((field) => Number(field.customId) > index)
                                                                :
                                                                lifecycleStagesFields.length;
                                                    
                                                        lifecycleStagesInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                        
                                                        lifecycleStagesInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                
                                                        setLifecycleStagesInputValues((prev) => {
                                                            const newArr = [...prev];
                                                            newArr.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                            return newArr;
                                                        });
                                                    }
                                                    setTimeout(() => {
                                                        if (activeElement) {
                                                            activeElement.focus();
                                                        }
                                                    }, 0);
                                                }}
                                                disabled={lifecycleStagesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 30}
                                                sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === lifecycleStagesCountFields.length - 1 ? '20px' : '0px' }}
                                            >
                                                Add
                                            </Button>
                                        </Box>
                                    ))
                                }
                            </>
                        )
                        :
                        <><Box></Box></>
                    }

                    <Tooltip title="The role grants the service permission to invoke the associated Lambda function." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                lifecycle_hook_role_arn
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    {
                        lifecycleHookRoleArnFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`lifecycle_hook_role_arn.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        lifecycleHookRoleArnInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = lifecycleHookRoleArnInputValuesRef.current[index].key;
                                    
                                        handleFieldCommit([
                                            { index, name: `lifecycle_hook_role_arn.${index}.key`, value: value || '', setter: setLifecycleHookRoleArnInputValues, ref: lifecycleHookRoleArnInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === lifecycleHookRoleArnLastIndex ? `This argument specifies the ARN of the IAM role required for the operation. a maximum of 30 items is allowed. (up to ${30 - lifecycleHookRoleArnInputValuesRef.current.length} more items can be added)` : undefined}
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
                                            
                                        if (lifecycleHookRoleArnFields.length >= 2) {
                                            lifecycleHookRoleArnRemove(index);
                                                
                                            lifecycleHookRoleArnInputValuesRef.current.splice(index, 1);
                                                
                                            setLifecycleHookRoleArnInputValues((prev) => {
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
                                    disabled={lifecycleHookRoleArnFields.length === 1 || (index === 0 && lifecycleHookRoleArnFields.length >= 2)}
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
                            if (lifecycleHookRoleArnFields.length < 30) {
                                lifecycleHookRoleArnAppend({ key: '', value: '' });
                                
                                lifecycleHookRoleArnInputValuesRef.current.push({ key: '', value: '' });
                                    
                                setLifecycleHookRoleArnInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={lifecycleHookRoleArnFields.length === 30}
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                    >
                        Add
                    </Button>

                    <Tooltip title="Valid values are CODE_DEPLOY, ECS, and EXTERNAL, with ECS as the default." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                deployment_controller_type
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='deployment_controller_type'
                        // label='required'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="This argument specifies the type of deployment controller used by the service."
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

                    <Tooltip title="This parameter is not applicable when the DAEMON scheduling strategy is used." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                deployment_maximum_percent
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='deployment_maximum_percent'
                        // label='required'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Specifies the upper limit, expressed as a percentage of the service’s desiredCount, for the number of tasks that may run during a deployment."
                        idPrefix={formId.toString()}
                        type="number"
                        htmlInputProps={{ 
                            min: 0, 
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
                                value: 0,
                                message: 'The minimum value is 0.',
                            },
                            max: {
                                value: 200,
                                message: 'The maximum value is 200 percent (%).'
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

                    <Tooltip title="This threshold ensures that the service maintains a minimum level of healthy capacity while new tasks are started and old tasks are replaced." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                deployment_minimum_healthy_percent
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='deployment_minimum_healthy_percent'
                        // label='required'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Specifies the lower limit, expressed as a percentage of the service’s desiredCount, for the number of tasks that must remain running and healthy during a deployment."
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

                    <Tooltip title="This can update tasks with a newer Docker image using the same tag, roll Fargate tasks to a newer platform version, or apply placement strategy and constraint updates immediately." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                force_new_deployment
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='force_new_deployment'
                        // label='required'
                        label='optional'
                        control={control}
                        helperText="Enable this option to force a new task deployment of the service."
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

                    <Tooltip title="This setting is only valid for services that are configured to use load balancers, with a maximum value of 2,147,483,647 seconds (~68 years)." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                health_check_grace_period_seconds
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='health_check_grace_period_seconds'
                        // label='required'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Specify the number of seconds to ignore failing load balancer health checks on newly instantiated tasks to prevent premature shutdown."
                        idPrefix={formId.toString()}
                        type="number"
                        htmlInputProps={{ 
                            min: 0, 
                            max: 2147483647,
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
                                value: 2147483647,
                                message: 'The maximum value is 2147483647 seconds (68 years).'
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







            <Accordion expanded={loadBalancerAccoIsOpen} onChange={() => setLoadBalancerAccoIsOpen((prev) => !prev)}>
                                                        
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Load Balancer Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="The name must match the container name as defined in the container definition." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                lb_container_name
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    {
                        lbContainerNameFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`lb_container_name.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        lbContainerNameInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = lbContainerNameInputValuesRef.current[index].key;
                                    
                                        handleFieldCommit([
                                            { index, name: `lb_container_name.${index}.key`, value: value || '', setter: setLbContainerNameInputValues, ref: lbContainerNameInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === lbContainerNameLastIndex ? `Specify the name of the container to associate with the load balancer. a maximum of 20 items is allowed. (up to ${20 - lbContainerNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                            
                                        if (lbContainerNameFields.length >= 2) {
                                            lbContainerNameRemove(index);
                                                
                                            lbContainerNameInputValuesRef.current.splice(index, 1);
                                                
                                            setLbContainerNameInputValues((prev) => {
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
                                    disabled={lbContainerNameFields.length === 1 || (index === 0 && lbContainerNameFields.length >= 2)}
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
                            if (lbContainerNameFields.length < 20) {
                                lbContainerNameAppend({ key: '', value: '' });
                                
                                lbContainerNameInputValuesRef.current.push({ key: '', value: '' });
                                    
                                setLbContainerNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={lbContainerNameFields.length === 20}
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                    >
                        Add
                    </Button>

                    <Tooltip title="This port must correspond to the port defined in the container definition." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                lb_container_port
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    {
                        lbContainerPortFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`lb_container_port.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        lbContainerPortInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = lbContainerPortInputValuesRef.current[index].key;
                                    
                                        handleFieldCommit([
                                            { index, name: `lb_container_port.${index}.key`, value: value || '', setter: setLbContainerPortInputValues, ref: lbContainerPortInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === lbContainerPortLastIndex ? `Specify the port on the container to associate with the load balancer. a maximum of 20 items is allowed. (up to ${20 - lbContainerPortInputValuesRef.current.length} more items can be added)` : undefined}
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
                                            
                                        if (lbContainerPortFields.length >= 2) {
                                            lbContainerPortRemove(index);
                                                
                                            lbContainerPortInputValuesRef.current.splice(index, 1);
                                                
                                            setLbContainerPortInputValues((prev) => {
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
                                    disabled={lbContainerPortFields.length === 1 || (index === 0 && lbContainerPortFields.length >= 2)}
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
                            if (lbContainerPortFields.length < 20) {
                                lbContainerPortAppend({ key: '', value: '' });
                                
                                lbContainerPortInputValuesRef.current.push({ key: '', value: '' });
                                    
                                setLbContainerPortInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={lbContainerPortFields.length === 20}
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                    >
                        Add
                    </Button>

                    <Tooltip title="This parameter is required only when using an ELB Classic." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                elb_name
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    {
                        elbNameFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`elb_name.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        elbNameInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = elbNameInputValuesRef.current[index].key;
                                    
                                        handleFieldCommit([
                                            { index, name: `elb_name.${index}.key`, value: value || '', setter: setElbNameInputValues, ref: elbNameInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === elbNameLastIndex ? `Specify the name of the ELB (Classic) to associate with the service. a maximum of 20 items is allowed. (up to ${20 - elbNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                            
                                        if (elbNameFields.length >= 2) {
                                            elbNameRemove(index);
                                                
                                            elbNameInputValuesRef.current.splice(index, 1);
                                                
                                            setElbNameInputValues((prev) => {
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
                                    disabled={elbNameFields.length === 1 || (index === 0 && elbNameFields.length >= 2)}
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
                            if (elbNameFields.length < 20) {
                                elbNameAppend({ key: '', value: '' });
                                
                                elbNameInputValuesRef.current.push({ key: '', value: '' });
                                    
                                setElbNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={elbNameFields.length === 20}
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                    >
                        Add
                    </Button>

                    <Tooltip title="This parameter is required only when using an ALB or NLB." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                lb_target_group_arn
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    {
                        lbTargetGroupArnFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`lb_target_group_arn.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        lbTargetGroupArnInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = lbTargetGroupArnInputValuesRef.current[index].key;
                                    
                                        handleFieldCommit([
                                            { index, name: `lb_target_group_arn.${index}.key`, value: value || '', setter: setLbTargetGroupArnInputValues, ref: lbTargetGroupArnInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === lbTargetGroupArnLastIndex ? `Specify the ARN of the Load Balancer target group to associate with the service. a maximum of 20 items is allowed. (up to ${20 - lbTargetGroupArnInputValuesRef.current.length} more items can be added)` : undefined}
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
                                            
                                        if (lbTargetGroupArnFields.length >= 2) {
                                            lbTargetGroupArnRemove(index);
                                                
                                            lbTargetGroupArnInputValuesRef.current.splice(index, 1);
                                                
                                            setLbTargetGroupArnInputValues((prev) => {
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
                                    disabled={lbTargetGroupArnFields.length === 1 || (index === 0 && lbTargetGroupArnFields.length >= 2)}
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
                            if (lbTargetGroupArnFields.length < 20) {
                                lbTargetGroupArnAppend({ key: '', value: '' });
                                
                                lbTargetGroupArnInputValuesRef.current.push({ key: '', value: '' });
                                    
                                setLbTargetGroupArnInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={lbTargetGroupArnFields.length === 20}
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                    >
                        Add
                    </Button>

                    <Tooltip title="This is required when performing Blue/Green deployments." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                alternate_target_group_arn
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    {
                        alternateTargetGroupArnFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`alternate_target_group_arn.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        alternateTargetGroupArnInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = alternateTargetGroupArnInputValuesRef.current[index].key;
                                    
                                        handleFieldCommit([
                                            { index, name: `alternate_target_group_arn.${index}.key`, value: value || '', setter: setAlternateTargetGroupArnInputValues, ref: alternateTargetGroupArnInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === alternateTargetGroupArnLastIndex ? `Specify the ARN of the alternate target group to use for the service. a maximum of 20 items is allowed. (up to ${20 - alternateTargetGroupArnInputValuesRef.current.length} more items can be added)` : undefined}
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
                                            
                                        if (alternateTargetGroupArnFields.length >= 2) {
                                            alternateTargetGroupArnRemove(index);
                                                
                                            alternateTargetGroupArnInputValuesRef.current.splice(index, 1);
                                                
                                            setAlternateTargetGroupArnInputValues((prev) => {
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
                                    disabled={alternateTargetGroupArnFields.length === 1 || (index === 0 && alternateTargetGroupArnFields.length >= 2)}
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
                            if (alternateTargetGroupArnFields.length < 20) {
                                alternateTargetGroupArnAppend({ key: '', value: '' });
                                
                                alternateTargetGroupArnInputValuesRef.current.push({ key: '', value: '' });
                                    
                                setAlternateTargetGroupArnInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={alternateTargetGroupArnFields.length === 20}
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                    >
                        Add
                    </Button>




                    
                </AccordionDetails>
            </Accordion>











            <Accordion expanded={troubleshootingAccoIsOpen} onChange={() => setTroubleshootingAccoIsOpen((prev) => !prev)}>
                                                        
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Troubleshooting Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="This optional parameter allows commands to be executed inside running containers for troubleshooting." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                enable_execute_command
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='enable_execute_command'
                        // label='required'
                        label='optional'
                        control={control}
                        helperText="Specifies whether Amazon ECS Exec should be enabled for tasks within the service."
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

                    <Tooltip title="This setting is only required when the service uses the REPLICA scheduling strategy." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                force_delete
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='force_delete'
                        // label='required'
                        label='optional'
                        control={control}
                        helperText="Enable this option to delete a service even if it has not been scaled down to zero tasks."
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






                    
                </AccordionDetails>
            </Accordion>













            <Accordion expanded={advancedAccoIsOpen} onChange={() => setAdvancedAccoIsOpen((prev) => !prev)}>
                                                
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Advanced Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="This parameter is optional and controls the automatic application of ECS-generated metadata tags." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                enable_ecs_managed_tags
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>
                        
                    <ControlledTextField
                        name='enable_ecs_managed_tags'
                        // label='required'
                        label='optional'
                        control={control}
                        helperText="Specifies whether Amazon ECS managed tags should be enabled for tasks within the service."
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
