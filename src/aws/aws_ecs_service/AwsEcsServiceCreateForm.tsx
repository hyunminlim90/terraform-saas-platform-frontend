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

import { ControlledTextField } from '../../component/FormFields';
import InfoDialog from '../../component/InfoDialog';

const AwsEcsServiceCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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
    const [baseAccoIsOpen, setBaseAccoIsOpen]                       = React.useState<boolean>(false);
    const [deploymentAccoIsOpen, setDeploymentAccoIsOpen]           = React.useState<boolean>(false);
    const [computeAccoIsOpen, setComputeAccoIsOpen]                 = React.useState<boolean>(false);
    const [serviceAccoIsOpen, setServiceAccoIsOpen]                 = React.useState<boolean>(false);
    const [troubleshootingAccoIsOpen, setTroubleshootingAccoIsOpen] = React.useState<boolean>(false);
    const [loadBalancerAccoIsOpen, setLoadBalancerAccoIsOpen]       = React.useState<boolean>(false);
    const [networkAccoIsOpen, setNetworkAccoIsOpen]                 = React.useState<boolean>(false);
    const [advancedAccoIsOpen, setAdvancedAccoIsOpen]               = React.useState<boolean>(false);

    {/** Accordion Dom Ref */}

    const baseAccoRef            = React.useRef<HTMLDivElement>(null);
    const deploymentAccoRef      = React.useRef<HTMLDivElement>(null);
    const computeAccoRef         = React.useRef<HTMLDivElement>(null);
    const serviceAccoRef         = React.useRef<HTMLDivElement>(null);
    const troubleshootingAccoRef = React.useRef<HTMLDivElement>(null);
    const loadBalancerAccoRef    = React.useRef<HTMLDivElement>(null);
    const networkAccoRef         = React.useRef<HTMLDivElement>(null);
    const advancedAccoRef        = React.useRef<HTMLDivElement>(null);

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
            production_listener_rule: filterKeepEmpty(serializeKeyParams(formData?.production_listener_rule)),
            lb_advanced_role_arn: filterKeepEmpty(serializeKeyParams(formData?.lb_advanced_role_arn)),
            test_listener_rule: filterKeepEmpty(serializeKeyParams(formData?.test_listener_rule)),
            security_groups: filterParams(serializeKeyParams(formData?.security_groups)),
            subnets: filterParams(serializeKeyParams(formData?.subnets)),
            field: filterKeepEmpty(serializeKeyParams(formData?.field)),
            ordered_placement_type: filterKeepEmpty(serializeKeyParams(formData?.ordered_placement_type)),
            expression: filterKeepEmpty(serializeKeyParams(formData?.expression)),
            placement_constraint_type: filterKeepEmpty(serializeKeyParams(formData?.placement_constraint_type)),
            options: isDuplicateMode || optionsSwitchValues ?
                serializeArrayToParams(formData?.options) : {},
            secret_option_name: filterKeepEmpty(serializeKeyParams(formData?.secret_option_name)),
            value_from: filterKeepEmpty(serializeKeyParams(formData?.value_from)),
            discovery_name: filterKeepEmpty(serializeKeyParams(formData?.discovery_name)),
            ingress_port_override: filterKeepEmpty(serializeKeyParams(formData?.ingress_port_override)),
            service_port_name: filterKeepEmpty(serializeKeyParams(formData?.service_port_name)),
            dns_name: filterKeepEmpty(serializeKeyParams(formData?.dns_name)),
            client_alias_port: filterKeepEmpty(serializeKeyParams(formData?.client_alias_port)),
            header_name: filterKeepEmpty(serializeKeyParams(formData?.header_name)),
            exact: filterKeepEmpty(serializeKeyParams(formData?.exact)),
            idle_timeout_seconds: filterKeepEmpty(serializeKeyParams(formData?.idle_timeout_seconds)),
            per_request_timeout_seconds: filterKeepEmpty(serializeKeyParams(formData?.per_request_timeout_seconds)),
            tls_role_arn: filterKeepEmpty(serializeKeyParams(formData?.tls_role_arn)),
            kms_key: filterKeepEmpty(serializeKeyParams(formData?.kms_key)),
            aws_pca_authority_arn: filterKeepEmpty(serializeKeyParams(formData?.aws_pca_authority_arn)),
            triggers: isDuplicateMode || triggersSwitchValues ?
                serializeArrayToParams(formData?.triggers) : {},
            volume_propagate_tags: filterKeepEmpty(serializeKeyParams(formData?.volume_propagate_tags)),
            resource_type: filterKeepEmpty(serializeKeyParams(formData?.resource_type)),
            volume_tags: isDuplicateMode || volumeTagsSwitchValues ?
                serializeKeyValueParams(formData?.volume_tags, 'customIdArrayObjects') : [],
            vpc_lattice_port_name: filterKeepEmpty(serializeKeyParams(formData?.vpc_lattice_port_name)),
            vpc_lattice_role_arn: filterKeepEmpty(serializeKeyParams(formData?.vpc_lattice_role_arn)),
            vpc_lattice_target_group_arn: filterKeepEmpty(serializeKeyParams(formData?.vpc_lattice_target_group_arn)),
                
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

            alarm_names: parseKeyValueParams(formData?.alarm_names),
            base: parseKeyValueParams(formData?.base),
            capacity_provider: parseKeyValueParams(formData?.capacity_provider),
            weight: parseKeyValueParams(formData?.weight),
            hook_details_count: parseKeyValueParams(formData?.hook_details, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            hook_details: parseKeyValueParams(formData?.hook_details, 'customIdArrayObjects'),
            hook_details_for_trigger: safeArray(formData?.hook_details).some((value: any) => isMeaningfulValue(value)),
            hook_target_arn: parseKeyValueParams(formData?.hook_target_arn),
            lifecycle_stages_count: parseKeyValueParams(formData?.lifecycle_stages, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            lifecycle_stages: parseKeyValueParams(formData?.lifecycle_stages, 'customIdArrayList'),
            lifecycle_stages_for_trigger: safeArray(formData?.lifecycle_stages).some((value: any) => isMeaningfulValue(value)),
            lifecycle_hook_role_arn: parseKeyValueParams(formData?.lifecycle_hook_role_arn),
            lb_container_name: parseKeyValueParams(formData?.lb_container_name),
            lb_container_port: parseKeyValueParams(formData?.lb_container_port),
            elb_name: parseKeyValueParams(formData?.elb_name),
            lb_target_group_arn: parseKeyValueParams(formData?.lb_target_group_arn),
            alternate_target_group_arn: parseKeyValueParams(formData?.alternate_target_group_arn),
            production_listener_rule: parseKeyValueParams(formData?.production_listener_rule),
            lb_advanced_role_arn: parseKeyValueParams(formData?.lb_advanced_role_arn),
            test_listener_rule: parseKeyValueParams(formData?.test_listener_rule),
            security_groups: parseKeyValueParams(formData?.security_groups),
            subnets: parseKeyValueParams(formData?.subnets),
            field: parseKeyValueParams(formData?.field),
            ordered_placement_type: parseKeyValueParams(formData?.ordered_placement_type),
            expression: parseKeyValueParams(formData?.expression),
            placement_constraint_type: parseKeyValueParams(formData?.placement_constraint_type),
            options: parseObjectToParams(formData?.options),
            options_for_trigger: safeArray(formData?.options).some((value: any) => isMeaningfulValue(value)),
            secret_option_name: parseKeyValueParams(formData?.secret_option_name),
            value_from: parseKeyValueParams(formData?.value_from),
            discovery_name: parseKeyValueParams(formData?.discovery_name),
            ingress_port_override: parseKeyValueParams(formData?.ingress_port_override),
            service_port_name: parseKeyValueParams(formData?.service_port_name),
            dns_name: parseKeyValueParams(formData?.dns_name),
            client_alias_port: parseKeyValueParams(formData?.client_alias_port),
            header_name: parseKeyValueParams(formData?.header_name),
            exact: parseKeyValueParams(formData?.exact),
            idle_timeout_seconds: parseKeyValueParams(formData?.idle_timeout_seconds),
            per_request_timeout_seconds: parseKeyValueParams(formData?.per_request_timeout_seconds),
            tls_role_arn: parseKeyValueParams(formData?.tls_role_arn),
            kms_key: parseKeyValueParams(formData?.kms_key),
            aws_pca_authority_arn: parseKeyValueParams(formData?.aws_pca_authority_arn),
            triggers: parseObjectToParams(formData?.triggers),
            triggers_for_trigger: safeArray(formData?.triggers).some((value: any) => isMeaningfulValue(value)),
            volume_propagate_tags: parseKeyValueParams(formData?.volume_propagate_tags),
            resource_type: parseKeyValueParams(formData?.resource_type),
            volume_tags_count: parseKeyValueParams(formData?.volume_tags, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            volume_tags: parseKeyValueParams(formData?.volume_tags, 'customIdArrayObjects'),
            volume_tags_for_trigger: safeArray(formData?.volume_tags).some((value: any) => isMeaningfulValue(value)),
            vpc_lattice_port_name: parseKeyValueParams(formData?.vpc_lattice_port_name),
            vpc_lattice_role_arn: parseKeyValueParams(formData?.vpc_lattice_role_arn),
            vpc_lattice_target_group_arn: parseKeyValueParams(formData?.vpc_lattice_target_group_arn),            

            /** Convert to boolean value (due to a library issue) */

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: safeArray(formData?.tags).some((value: any) => isMeaningfulValue(value))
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
        fields: productionListenerRuleFields,
        append: productionListenerRuleAppend,
        remove: productionListenerRuleRemove
    } = useFieldArray({
        control,
        name: 'production_listener_rule'
    });
        
    const productionListenerRuleLastIndex      = productionListenerRuleFields.length - 1;
    const productionListenerRuleInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.production_listener_rule || [{ key: '', value: '' }]);
    const [productionListenerRuleInputValues, setProductionListenerRuleInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.production_listener_rule || [{ key: '', value: '' }]);

    const { 
        fields: lbAdvancedRoleArnFields,
        append: lbAdvancedRoleArnAppend,
        remove: lbAdvancedRoleArnRemove
    } = useFieldArray({
        control,
        name: 'lb_advanced_role_arn'
    });
        
    const lbAdvancedRoleArnLastIndex      = lbAdvancedRoleArnFields.length - 1;
    const lbAdvancedRoleArnInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.lb_advanced_role_arn || [{ key: '', value: '' }]);
    const [lbAdvancedRoleArnInputValues, setLbAdvancedRoleArnInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.lb_advanced_role_arn || [{ key: '', value: '' }]);

    const { 
        fields: testListenerRuleFields,
        append: testListenerRuleAppend,
        remove: testListenerRuleRemove
    } = useFieldArray({
        control,
        name: 'test_listener_rule'
    });
        
    const testListenerRuleLastIndex      = testListenerRuleFields.length - 1;
    const testListenerRuleInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.test_listener_rule || [{ key: '', value: '' }]);
    const [testListenerRuleInputValues, setTestListenerRuleInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.test_listener_rule || [{ key: '', value: '' }]);

    const { 
        fields: securityGroupsFields,
        append: securityGroupsAppend,
        remove: securityGroupsRemove
    } = useFieldArray({
        control,
        name: 'security_groups'
    });
        
    const securityGroupsLastIndex      = securityGroupsFields.length - 1;
    const securityGroupsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.security_groups || [{ key: '', value: '' }]);
    const [securityGroupsInputValues, setSecurityGroupsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.security_groups || [{ key: '', value: '' }]);

    const { 
        fields: subnetsFields,
        append: subnetsAppend,
        remove: subnetsRemove
    } = useFieldArray({
        control,
        name: 'subnets'
    });
        
    const subnetsLastIndex      = subnetsFields.length - 1;
    const subnetsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.subnets || [{ key: '', value: '' }]);
    const [subnetsInputValues, setSubnetsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.subnets || [{ key: '', value: '' }]);

    const { 
        fields: fieldFields,
        append: fieldAppend,
        remove: fieldRemove
    } = useFieldArray({
        control,
        name: 'field'
    });
        
    const fieldLastIndex      = fieldFields.length - 1;
    const fieldInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.field || [{ key: '', value: '' }]);
    const [fieldInputValues, setFieldInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.field || [{ key: '', value: '' }]);

    const { 
        fields: orderedPlacementTypeFields,
        append: orderedPlacementTypeAppend,
        remove: orderedPlacementTypeRemove
    } = useFieldArray({
        control,
        name: 'ordered_placement_type'
    });
        
    const orderedPlacementTypeLastIndex      = orderedPlacementTypeFields.length - 1;
    const orderedPlacementTypeInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ordered_placement_type || [{ key: '', value: '' }]);
    const [orderedPlacementTypeInputValues, setOrderedPlacementTypeInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ordered_placement_type || [{ key: '', value: '' }]);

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
        fields: placementConstraintTypeFields,
        append: placementConstraintTypeAppend,
        remove: placementConstraintTypeRemove
    } = useFieldArray({
        control,
        name: 'placement_constraint_type'
    });
        
    const placementConstraintTypeLastIndex      = placementConstraintTypeFields.length - 1;
    const placementConstraintTypeInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.placement_constraint_type || [{ key: '', value: '' }]);
    const [placementConstraintTypeInputValues, setPlacementConstraintTypeInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.placement_constraint_type || [{ key: '', value: '' }]);

    const { 
        fields: optionsFields,
        append: optionsAppend,
        remove: optionsRemove
    } = useFieldArray({
        control,
        name: 'options'
    });
    
    const optionsLastIndex                           = optionsFields.length - 1;
    const optionsInputValuesRef                      = React.useRef<{ key: string; value: string }[]>(defaultFormValues.options || [{ key: '', value: '' }]);
    const [optionsInputValues, setOptionsInputValues]   = React.useState<{ key: string; value: string }[]>(defaultFormValues.options || [{ key: '', value: '' }]);
    const [optionsSwitchValues, setOptionsSwitchValues] = React.useState<boolean>(defaultFormValues?.options_for_trigger || false);
    
    // const optionsConditionalFields = (formData: any) => {
    //     return optionsSwitchValues ? 
    //         [
    //             ...formData.options.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `options.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: secretOptionNameFields,
        append: secretOptionNameAppend,
        remove: secretOptionNameRemove
    } = useFieldArray({
        control,
        name: 'secret_option_name'
    });
        
    const secretOptionNameLastIndex      = secretOptionNameFields.length - 1;
    const secretOptionNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.secret_option_name || [{ key: '', value: '' }]);
    const [secretOptionNameInputValues, setSecretOptionNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.secret_option_name || [{ key: '', value: '' }]);

    const { 
        fields: valueFromFields,
        append: valueFromAppend,
        remove: valueFromRemove
    } = useFieldArray({
        control,
        name: 'value_from'
    });
        
    const valueFromLastIndex      = valueFromFields.length - 1;
    const valueFromInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.value_from || [{ key: '', value: '' }]);
    const [valueFromInputValues, setValueFromInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.value_from || [{ key: '', value: '' }]);

    const { 
        fields: discoveryNameFields,
        append: discoveryNameAppend,
        remove: discoveryNameRemove
    } = useFieldArray({
        control,
        name: 'discovery_name'
    });
        
    const discoveryNameLastIndex      = discoveryNameFields.length - 1;
    const discoveryNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.discovery_name || [{ key: '', value: '' }]);
    const [discoveryNameInputValues, setDiscoveryNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.discovery_name || [{ key: '', value: '' }]);

    const { 
        fields: ingressPortOverrideFields,
        append: ingressPortOverrideAppend,
        remove: ingressPortOverrideRemove
    } = useFieldArray({
        control,
        name: 'ingress_port_override'
    });
        
    const ingressPortOverrideLastIndex      = ingressPortOverrideFields.length - 1;
    const ingressPortOverrideInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ingress_port_override || [{ key: '', value: '' }]);
    const [ingressPortOverrideInputValues, setIngressPortOverrideInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ingress_port_override || [{ key: '', value: '' }]);

    const { 
        fields: servicePortNameFields,
        append: servicePortNameAppend,
        remove: servicePortNameRemove
    } = useFieldArray({
        control,
        name: 'service_port_name'
    });
        
    const servicePortNameLastIndex      = servicePortNameFields.length - 1;
    const servicePortNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.service_port_name || [{ key: '', value: '' }]);
    const [servicePortNameInputValues, setServicePortNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.service_port_name || [{ key: '', value: '' }]);

    const { 
        fields: dnsNameFields,
        append: dnsNameAppend,
        remove: dnsNameRemove
    } = useFieldArray({
        control,
        name: 'dns_name'
    });
        
    const dnsNameLastIndex      = dnsNameFields.length - 1;
    const dnsNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.dns_name || [{ key: '', value: '' }]);
    const [dnsNameInputValues, setDnsNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.dns_name || [{ key: '', value: '' }]);

    const { 
        fields: clientAliasPortFields,
        append: clientAliasPortAppend,
        remove: clientAliasPortRemove
    } = useFieldArray({
        control,
        name: 'client_alias_port'
    });
        
    const clientAliasPortLastIndex      = clientAliasPortFields.length - 1;
    const clientAliasPortInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.client_alias_port || [{ key: '', value: '' }]);
    const [clientAliasPortInputValues, setClientAliasPortInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.client_alias_port || [{ key: '', value: '' }]);

    const { 
        fields: headerNameFields,
        append: headerNameAppend,
        remove: headerNameRemove
    } = useFieldArray({
        control,
        name: 'header_name'
    });
        
    const headerNameLastIndex      = headerNameFields.length - 1;
    const headerNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.header_name || [{ key: '', value: '' }]);
    const [headerNameInputValues, setHeaderNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.header_name || [{ key: '', value: '' }]);

    const { 
        fields: exactFields,
        append: exactAppend,
        remove: exactRemove
    } = useFieldArray({
        control,
        name: 'exact'
    });
        
    const exactLastIndex      = exactFields.length - 1;
    const exactInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.exact || [{ key: '', value: '' }]);
    const [exactInputValues, setExactInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.exact || [{ key: '', value: '' }]);

    const { 
        fields: idleTimeoutSecondsFields,
        append: idleTimeoutSecondsAppend,
        remove: idleTimeoutSecondsRemove
    } = useFieldArray({
        control,
        name: 'idle_timeout_seconds'
    });
        
    const idleTimeoutSecondsLastIndex      = idleTimeoutSecondsFields.length - 1;
    const idleTimeoutSecondsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.idle_timeout_seconds || [{ key: '', value: '' }]);
    const [idleTimeoutSecondsInputValues, setIdleTimeoutSecondsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.idle_timeout_seconds || [{ key: '', value: '' }]);

    const { 
        fields: perRequestTimeoutSecondsFields,
        append: perRequestTimeoutSecondsAppend,
        remove: perRequestTimeoutSecondsRemove
    } = useFieldArray({
        control,
        name: 'per_request_timeout_seconds'
    });
        
    const perRequestTimeoutSecondsLastIndex      = perRequestTimeoutSecondsFields.length - 1;
    const perRequestTimeoutSecondsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.per_request_timeout_seconds || [{ key: '', value: '' }]);
    const [perRequestTimeoutSecondsInputValues, setPerRequestTimeoutSecondsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.per_request_timeout_seconds || [{ key: '', value: '' }]);

    const { 
        fields: tlsRoleArnFields,
        append: tlsRoleArnAppend,
        remove: tlsRoleArnRemove
    } = useFieldArray({
        control,
        name: 'tls_role_arn'
    });
        
    const tlsRoleArnLastIndex      = tlsRoleArnFields.length - 1;
    const tlsRoleArnInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.tls_role_arn || [{ key: '', value: '' }]);
    const [tlsRoleArnInputValues, setTlsRoleArnInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.tls_role_arn || [{ key: '', value: '' }]);

    const { 
        fields: kmsKeyFields,
        append: kmsKeyAppend,
        remove: kmsKeyRemove
    } = useFieldArray({
        control,
        name: 'kms_key'
    });
        
    const kmsKeyLastIndex      = kmsKeyFields.length - 1;
    const kmsKeyInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.kms_key || [{ key: '', value: '' }]);
    const [kmsKeyInputValues, setKmsKeyInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.kms_key || [{ key: '', value: '' }]);

    const { 
        fields: awsPcaAuthorityArnFields,
        append: awsPcaAuthorityArnAppend,
        remove: awsPcaAuthorityArnRemove
    } = useFieldArray({
        control,
        name: 'aws_pca_authority_arn'
    });
        
    const awsPcaAuthorityArnLastIndex      = awsPcaAuthorityArnFields.length - 1;
    const awsPcaAuthorityArnInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.aws_pca_authority_arn || [{ key: '', value: '' }]);
    const [awsPcaAuthorityArnInputValues, setAwsPcaAuthorityArnInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.aws_pca_authority_arn || [{ key: '', value: '' }]);

    const { 
        fields: triggersFields,
        append: triggersAppend,
        remove: triggersRemove
    } = useFieldArray({
        control,
        name: 'triggers'
    });
    
    const triggersLastIndex                           = triggersFields.length - 1;
    const triggersInputValuesRef                      = React.useRef<{ key: string; value: string }[]>(defaultFormValues.triggers || [{ key: '', value: '' }]);
    const [triggersInputValues, setTriggersInputValues]   = React.useState<{ key: string; value: string }[]>(defaultFormValues.triggers || [{ key: '', value: '' }]);
    const [triggersSwitchValues, setTriggersSwitchValues] = React.useState<boolean>(defaultFormValues?.triggers_for_trigger || false);
    
    // const triggersConditionalFields = (formData: any) => {
    //     return triggersSwitchValues ? 
    //         [
    //             ...formData.triggers.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `triggers.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setDeploymentAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: volumePropagateTagsFields,
        append: volumePropagateTagsAppend,
        remove: volumePropagateTagsRemove
    } = useFieldArray({
        control,
        name: 'volume_propagate_tags'
    });
        
    const volumePropagateTagsLastIndex      = volumePropagateTagsFields.length - 1;
    const volumePropagateTagsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.volume_propagate_tags || [{ key: '', value: '' }]);
    const [volumePropagateTagsInputValues, setVolumePropagateTagsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.volume_propagate_tags || [{ key: '', value: '' }]);

    const { 
        fields: resourceTypeFields,
        append: resourceTypeAppend,
        remove: resourceTypeRemove
    } = useFieldArray({
        control,
        name: 'resource_type'
    });
        
    const resourceTypeLastIndex      = resourceTypeFields.length - 1;
    const resourceTypeInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.resource_type || [{ key: '', value: '' }]);
    const [resourceTypeInputValues, setResourceTypeInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.resource_type || [{ key: '', value: '' }]);

    const { 
        fields: volumeTagsCountFields,
        append: volumeTagsCountAppend,
        remove: volumeTagsCountRemove
    } = useFieldArray({
        control,
        name: 'volume_tags_count'
    });
        
    const {
        fields: volumeTagsFields,
        append: volumeTagsAppend,
        insert: volumeTagsInsert,
        remove: volumeTagsRemove
    } = useFieldArray<{
        volume_tags: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'volume_tags'>
    ({
        control,
        name: 'volume_tags'
    });
                            
    const volumeTagsFieldsWithOriginalIdx = volumeTagsFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const volumeTagsInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.volume_tags || [{ customId: 0, key: '', value: '' }]);
    const [volumeTagsInputValues, setVolumeTagsInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.volume_tags || [{ customId: 0, key: '', value: '' }]);
    const [volumeTagsSwitchValues, setVolumeTagsSwitchValues] = React.useState<boolean>(defaultFormValues?.volume_tags_for_trigger || false);

    // const volumeTagsConditionalFields = (formData: any) => {
    //     return volumeTagsSwitchValues ? 
    //         [
    //             ...formData.volume_tags.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `volume_tags.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setComputeAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: vpcLatticePortNameFields,
        append: vpcLatticePortNameAppend,
        remove: vpcLatticePortNameRemove
    } = useFieldArray({
        control,
        name: 'vpc_lattice_port_name'
    });
        
    const vpcLatticePortNameLastIndex      = vpcLatticePortNameFields.length - 1;
    const vpcLatticePortNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.vpc_lattice_port_name || [{ key: '', value: '' }]);
    const [vpcLatticePortNameInputValues, setVpcLatticePortNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.vpc_lattice_port_name || [{ key: '', value: '' }]);

    const { 
        fields: vpcLatticeRoleArnFields,
        append: vpcLatticeRoleArnAppend,
        remove: vpcLatticeRoleArnRemove
    } = useFieldArray({
        control,
        name: 'vpc_lattice_role_arn'
    });
        
    const vpcLatticeRoleArnLastIndex      = vpcLatticeRoleArnFields.length - 1;
    const vpcLatticeRoleArnInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.vpc_lattice_role_arn || [{ key: '', value: '' }]);
    const [vpcLatticeRoleArnInputValues, setVpcLatticeRoleArnInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.vpc_lattice_role_arn || [{ key: '', value: '' }]);

    const { 
        fields: vpcLatticeTargetGroupArnFields,
        append: vpcLatticeTargetGroupArnAppend,
        remove: vpcLatticeTargetGroupArnRemove
    } = useFieldArray({
        control,
        name: 'vpc_lattice_target_group_arn'
    });
        
    const vpcLatticeTargetGroupArnLastIndex      = vpcLatticeTargetGroupArnFields.length - 1;
    const vpcLatticeTargetGroupArnInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.vpc_lattice_target_group_arn || [{ key: '', value: '' }]);
    const [vpcLatticeTargetGroupArnInputValues, setVpcLatticeTargetGroupArnInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.vpc_lattice_target_group_arn || [{ key: '', value: '' }]);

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

                { field: formData.ecs_service_name, name: 'ecs_service_name', type: 'manual', message: 'value is required.', accoSetter: setServiceAccoIsOpen },
                { field: formData.task_definition, name: 'task_definition', type: 'manual', message: 'value is required.', accoSetter: setServiceAccoIsOpen },
                { field: formData.ecs_cluster, name: 'ecs_cluster', type: 'manual', message: 'value is required.', accoSetter: setBaseAccoIsOpen },
                
            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                // ...hookDetailsConditionalFields(formData),
                // ...lifecycleStagesConditionalFields(formData),
                // ...optionsConditionalFields(formData),
                // ...triggersConditionalFields(formData),
                // ...volumeTagsConditionalFields(formData),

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

            {/* sticky side menu */}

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
                                    setDeploymentAccoIsOpen(true);
                                    scrollTo(deploymentAccoRef);
                                }}
                            >
                                Deployment
                            </button>
                            <button
                                onClick={() => {  
                                    setComputeAccoIsOpen(true);
                                    scrollTo(computeAccoRef);
                                }}
                            >
                                Compute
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
                                    setTroubleshootingAccoIsOpen(true);
                                    scrollTo(troubleshootingAccoRef);
                                }}
                            >
                                Troubleshooting
                            </button>
                            <button
                                onClick={() => {  
                                    setLoadBalancerAccoIsOpen(true);
                                    scrollTo(loadBalancerAccoRef);
                                }}
                            >
                                Load Balancer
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
                                    setDeploymentAccoIsOpen(true);
                                    setComputeAccoIsOpen(true);
                                    setServiceAccoIsOpen(true);
                                    setTroubleshootingAccoIsOpen(true);
                                    setLoadBalancerAccoIsOpen(true);
                                    setNetworkAccoIsOpen(true);
                                    setAdvancedAccoIsOpen(true);
                                }}
                            >
                                Expand ALL
                            </button>
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Collapse ALL Button */

                                    setBaseAccoIsOpen(false);
                                    setDeploymentAccoIsOpen(false);
                                    setComputeAccoIsOpen(false);
                                    setServiceAccoIsOpen(false);
                                    setTroubleshootingAccoIsOpen(false);
                                    setLoadBalancerAccoIsOpen(false);
                                    setNetworkAccoIsOpen(false);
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

            {
                isPopupOpen && 
                
                    <InfoDialog
                        title="Notice: ECS Service"
                        description={
                            <>
                                The following arguments are not supported by the Describe API.<br />
                                They must be entered manually when retrieving existing resources.
                            </>
                        }
                    >
                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Network Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>header_name</li>
                            <li>exact</li>
                        </ul>

                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Deployment Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>strategy</li>
                            <li>bake_time_in_minutes</li>
                            <li>hook_details</li>
                            <li>hook_target_arn</li>
                            <li>lifecycle_stages</li>
                            <li>lifecycle_hook_role_arn</li>
                            <li>force_new_deployment</li>
                            <li>sigint_rollback</li>
                            <li>triggers</li>
                        </ul>

                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Load Balancer Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>alternate_target_group_arn</li>
                            <li>production_listener_rule</li>
                            <li>lb_advanced_role_arn</li>
                            <li>test_listener_rule</li>
                        </ul>

                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Troubleshooting Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>force_delete</li>
                        </ul>
                        
                        <p style={{ fontSize: "13px", color: "#555", fontFamily: "Verdana", marginTop:"40px", marginBottom: "20px" }}>
                            Ensure that unintended issues do not occur ✅
                        </p>

                    </InfoDialog>
            }

            <form onSubmit={handleSubmit(handleFormSubmit, handleFormInvalid)} className="aws-resource-create-page-accordion-wrapper">

                {/** Declaration section - Accordion */}

                <Accordion expanded={baseAccoIsOpen} onChange={() => setBaseAccoIsOpen((prev) => !prev)} ref={baseAccoRef}>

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

                        <Tooltip title="If not provided, the Region defined in the provider configuration is used by default." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    region
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='region'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the AWS Region in which the resource will be managed."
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

                        {/** form-end-base */}

                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={serviceAccoIsOpen} onChange={() => setServiceAccoIsOpen((prev) => !prev)} ref={serviceAccoRef}>
                                                    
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

                        <Tooltip title="Allows up to 255 characters consisting of letters, numbers, hyphens, and underscores." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ecs_service_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='ecs_service_name'
                            label='required'
                            // label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the required name of the service."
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

                        <Tooltip title="Supported sources are SERVICE and TASK_DEFINITION." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    propagate_tags
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='propagate_tags'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Determines whether tags are propagated to tasks."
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

                        <Tooltip title="This parameter is required unless using the EXTERNAL deployment controller, and if a revision is not specified, the latest ACTIVE revision is used." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    task_definition
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='task_definition'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the family and revision (family:revision) or full ARN of the task definition to run in the service."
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

                        {/** form-end-service */}

                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={networkAccoIsOpen} onChange={() => setNetworkAccoIsOpen((prev) => !prev)} ref={networkAccoRef}>
                                                            
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Network Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="Supports true or false, with false used as the default value." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    assign_public_ip
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='assign_public_ip'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Assigns a public IP address to the ENI when using the Fargate launch type."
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

                        <Tooltip title="If no security group is specified, the default security group for the VPC is applied." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    security_groups
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            securityGroupsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`security_groups.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            securityGroupsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = securityGroupsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `security_groups.${index}.key`, value: value || '', setter: setSecurityGroupsInputValues, ref: securityGroupsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === securityGroupsLastIndex ? `Associates one or more security groups with the task or service. a maximum of 15 items is allowed. (up to ${15 - securityGroupsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (securityGroupsFields.length >= 2) {
                                                securityGroupsRemove(index);
                                                    
                                                securityGroupsInputValuesRef.current.splice(index, 1);
                                                    
                                                setSecurityGroupsInputValues((prev) => {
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
                                        disabled={securityGroupsFields.length === 1 || (index === 0 && securityGroupsFields.length >= 2)}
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
                                if (securityGroupsFields.length < 15) {
                                    securityGroupsAppend({ key: '', value: '' });
                                    
                                    securityGroupsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setSecurityGroupsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={securityGroupsFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="These subnets determine the network locations where the task or service can run." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    subnets
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            subnetsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`subnets.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            subnetsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = subnetsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `subnets.${index}.key`, value: value || '', setter: setSubnetsInputValues, ref: subnetsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === subnetsLastIndex ? `Specifies the subnets associated with the task or service. a maximum of 20 items is allowed. (up to ${20 - subnetsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (subnetsFields.length >= 2) {
                                                subnetsRemove(index);
                                                    
                                                subnetsInputValuesRef.current.splice(index, 1);
                                                    
                                                setSubnetsInputValues((prev) => {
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
                                        disabled={subnetsFields.length === 1 || (index === 0 && subnetsFields.length >= 2)}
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
                                if (subnetsFields.length < 20) {
                                    subnetsAppend({ key: '', value: '' });
                                    
                                    subnetsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setSubnetsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={subnetsFields.length === 20}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This parameter is required and must be set to activate Service Connect functionality." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    service_connect_enabled
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='service_connect_enabled'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether Service Connect is enabled for this service."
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

                        <Tooltip title="It is optional and only required when configuring service discovery through Service Connect." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    namespace
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='namespace'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="The namespace parameter specifies the namespace name or ARN of the aws_service_discovery_http_namespace used by Service Connect."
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

                        <Tooltip title="This setting is required whenever log configuration is defined for the container." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    log_driver
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='log_driver'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="The log_driver parameter specifies the log driver that must be used for the container."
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

                        <Tooltip title="The availability and interpretation of these options depend on the specific log driver being used." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    options
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='options_for_trigger'
                            label='Option setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setOptionsSwitchValues(e.target.checked);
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
                            optionsSwitchValues ? (
                                <>
                                    {
                                        optionsFields.map((field, index) => (
                                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                <ControlledTextField
                                                    name={`options.${index}.key`}
                                                    label='required'
                                                    control={control}
                                                    onChange={(e) => {
                                                        optionsInputValuesRef.current[index].key = e.target.value;
                                                    }}
                                                    onBlur={() => {
                                                        const value = optionsInputValuesRef.current[index].key;
                                
                                                        handleFieldCommit([
                                                            { index, name: `options.${index}.key`, value: value || '', setter: setOptionsInputValues, ref: optionsInputValuesRef }
                                                        ], setValue)
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === optionsLastIndex ? 'Configuration options to be passed to the log driver may be specified through this parameter.' : undefined}
                                                    idPrefix={formId.toString()}
                                                    sx={{
                                                        '& .MuiFormHelperText-root': {
                                                            marginTop: '10px',
                                                            fontSize: '0.65rem'
                                                        }
                                                    }}
                                                />
                                                <ControlledTextField
                                                    name={`options.${index}.value`}
                                                    label='optional'
                                                    control={control}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === optionsLastIndex ? `(Up to ${30 - optionsInputValuesRef.current.length} can be added)` : undefined}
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
                                        
                                                        if (optionsFields.length >= 2) {
                                                            optionsRemove(index);
                                            
                                                            optionsInputValuesRef.current.splice(index, 1);
                                                
                                                            setOptionsInputValues((prev) => {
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
                                                    disabled={optionsFields.length === 1 || (index === 0 && optionsFields.length >= 2)}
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
                                    
                                            const len = optionsFields.length;
                                    
                                            if (len <= 30 -1) {
                                                optionsAppend({ key: '', value: '' });
                                    
                                                optionsInputValuesRef.current.push({ key: '', value: '' });
                                                
                                                setOptionsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={optionsFields.length >= 30 }
                                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                                    >
                                        Add
                                    </Button>
                                </>
                            )
                            :
                            <Box></Box>
                        }

                        <Tooltip title="This serves as the identifier referenced within the configuration." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    secret_option_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            secretOptionNameFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`secret_option_name.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            secretOptionNameInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = secretOptionNameInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `secret_option_name.${index}.key`, value: value || '', setter: setSecretOptionNameInputValues, ref: secretOptionNameInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === secretOptionNameLastIndex ? `Specifies the name of the secret. a maximum of 15 items is allowed. (up to ${15 - secretOptionNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (secretOptionNameFields.length >= 2) {
                                                secretOptionNameRemove(index);
                                                    
                                                secretOptionNameInputValuesRef.current.splice(index, 1);
                                                    
                                                setSecretOptionNameInputValues((prev) => {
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
                                        disabled={secretOptionNameFields.length === 1 || (index === 0 && secretOptionNameFields.length >= 2)}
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
                                if (secretOptionNameFields.length < 15) {
                                    secretOptionNameAppend({ key: '', value: '' });
                                    
                                    secretOptionNameInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setSecretOptionNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={secretOptionNameFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Acceptable sources include the full ARN of an AWS Secrets Manager secret or the full ARN of an SSM Parameter Store parameter." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    value_from
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            valueFromFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`value_from.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            valueFromInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = valueFromInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `value_from.${index}.key`, value: value || '', setter: setValueFromInputValues, ref: valueFromInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === valueFromLastIndex ? `Specifies the source from which the secret value is retrieved for exposure to the container. a maximum of 15 items is allowed. (up to ${15 - valueFromInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (valueFromFields.length >= 2) {
                                                valueFromRemove(index);
                                                    
                                                valueFromInputValuesRef.current.splice(index, 1);
                                                    
                                                setValueFromInputValues((prev) => {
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
                                        disabled={valueFromFields.length === 1 || (index === 0 && valueFromFields.length >= 2)}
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
                                if (valueFromFields.length < 15) {
                                    valueFromAppend({ key: '', value: '' });
                                    
                                    valueFromInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setValueFromInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={valueFromFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This value is optional and is only required when service discovery naming customization is needed." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    discovery_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            discoveryNameFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`discovery_name.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            discoveryNameInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = discoveryNameInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `discovery_name.${index}.key`, value: value || '', setter: setDiscoveryNameInputValues, ref: discoveryNameInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === discoveryNameLastIndex ? `Specifies the name of the AWS Cloud Map service created for this ECS service. a maximum of 15 items is allowed. (up to ${15 - discoveryNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (discoveryNameFields.length >= 2) {
                                                discoveryNameRemove(index);
                                                    
                                                discoveryNameInputValuesRef.current.splice(index, 1);
                                                    
                                                setDiscoveryNameInputValues((prev) => {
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
                                        disabled={discoveryNameFields.length === 1 || (index === 0 && discoveryNameFields.length >= 2)}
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
                                if (discoveryNameFields.length < 15) {
                                    discoveryNameAppend({ key: '', value: '' });
                                    
                                    discoveryNameInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setDiscoveryNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={discoveryNameFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This setting is optional and only needed when overriding the default proxy ingress port." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ingress_port_override
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ingressPortOverrideFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ingress_port_override.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ingressPortOverrideInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ingressPortOverrideInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ingress_port_override.${index}.key`, value: value || '', setter: setIngressPortOverrideInputValues, ref: ingressPortOverrideInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ingressPortOverrideLastIndex ? `Specifies the port number on which the Service Connect proxy will listen. a maximum of 15 items is allowed. (up to ${15 - ingressPortOverrideInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ingressPortOverrideFields.length >= 2) {
                                                ingressPortOverrideRemove(index);
                                                    
                                                ingressPortOverrideInputValuesRef.current.splice(index, 1);
                                                    
                                                setIngressPortOverrideInputValues((prev) => {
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
                                        disabled={ingressPortOverrideFields.length === 1 || (index === 0 && ingressPortOverrideFields.length >= 2)}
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
                                if (ingressPortOverrideFields.length < 15) {
                                    ingressPortOverrideAppend({ key: '', value: '' });
                                    
                                    ingressPortOverrideInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setIngressPortOverrideInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ingressPortOverrideFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This value is required because Service Connect uses it to identify which container port should be exposed." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    service_port_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            servicePortNameFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`service_port_name.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            servicePortNameInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = servicePortNameInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `service_port_name.${index}.key`, value: value || '', setter: setServicePortNameInputValues, ref: servicePortNameInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === servicePortNameLastIndex ? `Specifies the name of a port mapping defined in one of the containers within the service’s task definition. a maximum of 15 items is allowed. (up to ${15 - servicePortNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (servicePortNameFields.length >= 2) {
                                                servicePortNameRemove(index);
                                                    
                                                servicePortNameInputValuesRef.current.splice(index, 1);
                                                    
                                                setServicePortNameInputValues((prev) => {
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
                                        disabled={servicePortNameFields.length === 1 || (index === 0 && servicePortNameFields.length >= 2)}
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
                                if (servicePortNameFields.length < 15) {
                                    servicePortNameAppend({ key: '', value: '' });
                                    
                                    servicePortNameInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setServicePortNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={servicePortNameFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This value is optional and is only needed when custom naming is required for client-side service access." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    dns_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            dnsNameFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`dns_name.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            dnsNameInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = dnsNameInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `dns_name.${index}.key`, value: value || '', setter: setDnsNameInputValues, ref: dnsNameInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === dnsNameLastIndex ? `Specifies the DNS name used by client applications to connect to the service. a maximum of 15 items is allowed. (up to ${15 - dnsNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (dnsNameFields.length >= 2) {
                                                dnsNameRemove(index);
                                                    
                                                dnsNameInputValuesRef.current.splice(index, 1);
                                                    
                                                setDnsNameInputValues((prev) => {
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
                                        disabled={dnsNameFields.length === 1 || (index === 0 && dnsNameFields.length >= 2)}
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
                                if (dnsNameFields.length < 15) {
                                    dnsNameAppend({ key: '', value: '' });
                                    
                                    dnsNameInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setDnsNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={dnsNameFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This port becomes accessible to all tasks operating within the same namespace." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    client_alias_port
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            clientAliasPortFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`client_alias_port.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            clientAliasPortInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = clientAliasPortInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `client_alias_port.${index}.key`, value: value || '', setter: setClientAliasPortInputValues, ref: clientAliasPortInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === clientAliasPortLastIndex ? `Specifies the listening port number used by the Service Connect proxy. a maximum of 15 items is allowed. (up to ${15 - clientAliasPortInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (clientAliasPortFields.length >= 2) {
                                                clientAliasPortRemove(index);
                                                    
                                                clientAliasPortInputValuesRef.current.splice(index, 1);
                                                    
                                                setClientAliasPortInputValues((prev) => {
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
                                        disabled={clientAliasPortFields.length === 1 || (index === 0 && clientAliasPortFields.length >= 2)}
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
                                if (clientAliasPortFields.length < 15) {
                                    clientAliasPortAppend({ key: '', value: '' });
                                    
                                    clientAliasPortInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setClientAliasPortInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={clientAliasPortFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This value is required to identify which header the matching rule should apply to." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    header_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            headerNameFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`header_name.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            headerNameInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = headerNameInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `header_name.${index}.key`, value: value || '', setter: setHeaderNameInputValues, ref: headerNameInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === headerNameLastIndex ? `Specifies the name of the HTTP header to match. a maximum of 15 items is allowed. (up to ${15 - headerNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (headerNameFields.length >= 2) {
                                                headerNameRemove(index);
                                                    
                                                headerNameInputValuesRef.current.splice(index, 1);
                                                    
                                                setHeaderNameInputValues((prev) => {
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
                                        disabled={headerNameFields.length === 1 || (index === 0 && headerNameFields.length >= 2)}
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
                                if (headerNameFields.length < 15) {
                                    headerNameAppend({ key: '', value: '' });
                                    
                                    headerNameInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setHeaderNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={headerNameFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This value is required to determine the precise content that the header matching rule should target." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    exact
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            exactFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`exact.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            exactInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = exactInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `exact.${index}.key`, value: value || '', setter: setExactInputValues, ref: exactInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === exactLastIndex ? `Specifies the exact string value to match in the HTTP header. a maximum of 15 items is allowed. (up to ${15 - exactInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (exactFields.length >= 2) {
                                                exactRemove(index);
                                                    
                                                exactInputValuesRef.current.splice(index, 1);
                                                    
                                                setExactInputValues((prev) => {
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
                                        disabled={exactFields.length === 1 || (index === 0 && exactFields.length >= 2)}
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
                                if (exactFields.length < 15) {
                                    exactAppend({ key: '', value: '' });
                                    
                                    exactInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setExactInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={exactFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Setting the value to 0 disables the idle timeout." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    idle_timeout_seconds
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            idleTimeoutSecondsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`idle_timeout_seconds.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            idleTimeoutSecondsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = idleTimeoutSecondsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `idle_timeout_seconds.${index}.key`, value: value || '', setter: setIdleTimeoutSecondsInputValues, ref: idleTimeoutSecondsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === idleTimeoutSecondsLastIndex ? `Specifies the duration, in seconds, that a connection remains active while idle. a maximum of 15 items is allowed. (up to ${15 - idleTimeoutSecondsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (idleTimeoutSecondsFields.length >= 2) {
                                                idleTimeoutSecondsRemove(index);
                                                    
                                                idleTimeoutSecondsInputValuesRef.current.splice(index, 1);
                                                    
                                                setIdleTimeoutSecondsInputValues((prev) => {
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
                                        disabled={idleTimeoutSecondsFields.length === 1 || (index === 0 && idleTimeoutSecondsFields.length >= 2)}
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
                                if (idleTimeoutSecondsFields.length < 15) {
                                    idleTimeoutSecondsAppend({ key: '', value: '' });
                                    
                                    idleTimeoutSecondsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setIdleTimeoutSecondsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={idleTimeoutSecondsFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Setting the value to 0 disables the per-request timeout and it can only be configured when appProtocol is not TCP." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    per_request_timeout_seconds
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            perRequestTimeoutSecondsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`per_request_timeout_seconds.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            perRequestTimeoutSecondsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = perRequestTimeoutSecondsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `per_request_timeout_seconds.${index}.key`, value: value || '', setter: setPerRequestTimeoutSecondsInputValues, ref: perRequestTimeoutSecondsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === perRequestTimeoutSecondsLastIndex ? `Specifies the maximum time, in seconds, for the upstream to return a complete response per request. a maximum of 15 items is allowed. (up to ${15 - perRequestTimeoutSecondsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (perRequestTimeoutSecondsFields.length >= 2) {
                                                perRequestTimeoutSecondsRemove(index);
                                                    
                                                perRequestTimeoutSecondsInputValuesRef.current.splice(index, 1);
                                                    
                                                setPerRequestTimeoutSecondsInputValues((prev) => {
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
                                        disabled={perRequestTimeoutSecondsFields.length === 1 || (index === 0 && perRequestTimeoutSecondsFields.length >= 2)}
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
                                if (perRequestTimeoutSecondsFields.length < 15) {
                                    perRequestTimeoutSecondsAppend({ key: '', value: '' });
                                    
                                    perRequestTimeoutSecondsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setPerRequestTimeoutSecondsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={perRequestTimeoutSecondsFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This value is optional and is used to grant the necessary permissions for TLS operations." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    tls_role_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            tlsRoleArnFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`tls_role_arn.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            tlsRoleArnInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = tlsRoleArnInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `tls_role_arn.${index}.key`, value: value || '', setter: setTlsRoleArnInputValues, ref: tlsRoleArnInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === tlsRoleArnLastIndex ? `Specifies the ARN of the IAM role associated with Service Connect TLS. a maximum of 15 items is allowed. (up to ${15 - tlsRoleArnInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (tlsRoleArnFields.length >= 2) {
                                                tlsRoleArnRemove(index);
                                                    
                                                tlsRoleArnInputValuesRef.current.splice(index, 1);
                                                    
                                                setTlsRoleArnInputValues((prev) => {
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
                                        disabled={tlsRoleArnFields.length === 1 || (index === 0 && tlsRoleArnFields.length >= 2)}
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
                                if (tlsRoleArnFields.length < 15) {
                                    tlsRoleArnAppend({ key: '', value: '' });
                                    
                                    tlsRoleArnInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setTlsRoleArnInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={tlsRoleArnFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This parameter is optional and provides additional security for managing secret data." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    kms_key
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            kmsKeyFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`kms_key.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            kmsKeyInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = kmsKeyInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `kms_key.${index}.key`, value: value || '', setter: setKmsKeyInputValues, ref: kmsKeyInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === kmsKeyLastIndex ? `Specifies the KMS key used to encrypt the private key stored in Secrets Manager. a maximum of 15 items is allowed. (up to ${15 - kmsKeyInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (kmsKeyFields.length >= 2) {
                                                kmsKeyRemove(index);
                                                    
                                                kmsKeyInputValuesRef.current.splice(index, 1);
                                                    
                                                setKmsKeyInputValues((prev) => {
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
                                        disabled={kmsKeyFields.length === 1 || (index === 0 && kmsKeyFields.length >= 2)}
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
                                if (kmsKeyFields.length < 15) {
                                    kmsKeyAppend({ key: '', value: '' });
                                    
                                    kmsKeyInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setKmsKeyInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={kmsKeyFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This parameter is optional and allows the service to issue certificates from a specific private certificate authority." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    aws_pca_authority_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            awsPcaAuthorityArnFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`aws_pca_authority_arn.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            awsPcaAuthorityArnInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = awsPcaAuthorityArnInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `aws_pca_authority_arn.${index}.key`, value: value || '', setter: setAwsPcaAuthorityArnInputValues, ref: awsPcaAuthorityArnInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === awsPcaAuthorityArnLastIndex ? `Specifies the ARN of the AWS ACM PCA certificate authority used to create TLS certificates. a maximum of 15 items is allowed. (up to ${15 - awsPcaAuthorityArnInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (awsPcaAuthorityArnFields.length >= 2) {
                                                awsPcaAuthorityArnRemove(index);
                                                    
                                                awsPcaAuthorityArnInputValuesRef.current.splice(index, 1);
                                                    
                                                setAwsPcaAuthorityArnInputValues((prev) => {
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
                                        disabled={awsPcaAuthorityArnFields.length === 1 || (index === 0 && awsPcaAuthorityArnFields.length >= 2)}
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
                                if (awsPcaAuthorityArnFields.length < 15) {
                                    awsPcaAuthorityArnAppend({ key: '', value: '' });
                                    
                                    awsPcaAuthorityArnInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setAwsPcaAuthorityArnInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={awsPcaAuthorityArnFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This value is optional and should match a container name already defined in the task definition." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    registry_container_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='registry_container_name'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the name of the container to be used for the service discovery service."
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

                        <Tooltip title="This value is optional and should match a port already defined in the task definition." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    registry_container_port
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='registry_container_port'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the port number from the container to be used for the service discovery service."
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
                                    message: 'The maximum value is 65535 Port (1–65535).'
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

                        <Tooltip title="This value is optional and should correspond to the port intended for service discovery purposes." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    registry_port
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='registry_port'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the port number used when the Service Discovery service is configured with an SRV record."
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
                                    message: 'The maximum value is 65535 Port (1–65535).'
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

                        <Tooltip title="Currently, the only supported service registry is the Amazon Route 53 Auto Naming Service (aws_service_discovery_service)." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    registry_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='registry_arn'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the ARN of the service registry used by the ECS service."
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

                        <Tooltip title="This parameter is required to associate the target group with the VPC Lattice setup." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    vpc_lattice_port_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            vpcLatticePortNameFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`vpc_lattice_port_name.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            vpcLatticePortNameInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = vpcLatticePortNameInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `vpc_lattice_port_name.${index}.key`, value: value || '', setter: setVpcLatticePortNameInputValues, ref: vpcLatticePortNameInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === vpcLatticePortNameLastIndex ? `Specifies the name of the port for a target group in the VPC Lattice configuration. a maximum of 15 items is allowed. (up to ${15 - vpcLatticePortNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (vpcLatticePortNameFields.length >= 2) {
                                                vpcLatticePortNameRemove(index);
                                                    
                                                vpcLatticePortNameInputValuesRef.current.splice(index, 1);
                                                    
                                                setVpcLatticePortNameInputValues((prev) => {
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
                                        disabled={vpcLatticePortNameFields.length === 1 || (index === 0 && vpcLatticePortNameFields.length >= 2)}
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
                                if (vpcLatticePortNameFields.length < 15) {
                                    vpcLatticePortNameAppend({ key: '', value: '' });
                                    
                                    vpcLatticePortNameInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setVpcLatticePortNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={vpcLatticePortNameFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This role is the Amazon ECS infrastructure IAM role used to manage your AWS resources." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    vpc_lattice_role_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            vpcLatticeRoleArnFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`vpc_lattice_role_arn.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            vpcLatticeRoleArnInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = vpcLatticeRoleArnInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `vpc_lattice_role_arn.${index}.key`, value: value || '', setter: setVpcLatticeRoleArnInputValues, ref: vpcLatticeRoleArnInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === vpcLatticeRoleArnLastIndex ? `Specifies the ARN of the IAM role to associate with the volume. a maximum of 15 items is allowed. (up to ${15 - vpcLatticeRoleArnInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (vpcLatticeRoleArnFields.length >= 2) {
                                                vpcLatticeRoleArnRemove(index);
                                                    
                                                vpcLatticeRoleArnInputValuesRef.current.splice(index, 1);
                                                    
                                                setVpcLatticeRoleArnInputValues((prev) => {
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
                                        disabled={vpcLatticeRoleArnFields.length === 1 || (index === 0 && vpcLatticeRoleArnFields.length >= 2)}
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
                                if (vpcLatticeRoleArnFields.length < 15) {
                                    vpcLatticeRoleArnAppend({ key: '', value: '' });
                                    
                                    vpcLatticeRoleArnInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setVpcLatticeRoleArnInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={vpcLatticeRoleArnFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This parameter is required to associate the target groups with the VPC Lattice setup." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    vpc_lattice_target_group_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            vpcLatticeTargetGroupArnFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`vpc_lattice_target_group_arn.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            vpcLatticeTargetGroupArnInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = vpcLatticeTargetGroupArnInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `vpc_lattice_target_group_arn.${index}.key`, value: value || '', setter: setVpcLatticeTargetGroupArnInputValues, ref: vpcLatticeTargetGroupArnInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === vpcLatticeTargetGroupArnLastIndex ? `Specifies the full ARN of the target group or groups for the VPC Lattice configuration. a maximum of 15 items is allowed. (up to ${15 - vpcLatticeTargetGroupArnInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (vpcLatticeTargetGroupArnFields.length >= 2) {
                                                vpcLatticeTargetGroupArnRemove(index);
                                                    
                                                vpcLatticeTargetGroupArnInputValuesRef.current.splice(index, 1);
                                                    
                                                setVpcLatticeTargetGroupArnInputValues((prev) => {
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
                                        disabled={vpcLatticeTargetGroupArnFields.length === 1 || (index === 0 && vpcLatticeTargetGroupArnFields.length >= 2)}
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
                                if (vpcLatticeTargetGroupArnFields.length < 15) {
                                    vpcLatticeTargetGroupArnAppend({ key: '', value: '' });
                                    
                                    vpcLatticeTargetGroupArnInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setVpcLatticeTargetGroupArnInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={vpcLatticeTargetGroupArnFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                        >
                            Add
                        </Button>

                        {/** form-end-network */}
        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={computeAccoIsOpen} onChange={() => setComputeAccoIsOpen((prev) => !prev)} ref={computeAccoRef}>
                                                    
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

                        <Tooltip title="Spread accepts instanceId, host, or any platform or custom attribute; binpack accepts memory or cpu; and random does not require a field." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    field
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            fieldFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`field.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            fieldInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = fieldInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `field.${index}.key`, value: value || '', setter: setFieldInputValues, ref: fieldInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === fieldLastIndex ? `Specifies the valid field values used by each placement strategy type. a maximum of 15 items is allowed. (up to ${15 - fieldInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (fieldFields.length >= 2) {
                                                fieldRemove(index);
                                                    
                                                fieldInputValuesRef.current.splice(index, 1);
                                                    
                                                setFieldInputValues((prev) => {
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
                                        disabled={fieldFields.length === 1 || (index === 0 && fieldFields.length >= 2)}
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
                                if (fieldFields.length < 15) {
                                    fieldAppend({ key: '', value: '' });
                                    
                                    fieldInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setFieldInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={fieldFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Supported options are binpack, random, and spread." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ordered_placement_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            orderedPlacementTypeFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ordered_placement_type.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            orderedPlacementTypeInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = orderedPlacementTypeInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ordered_placement_type.${index}.key`, value: value || '', setter: setOrderedPlacementTypeInputValues, ref: orderedPlacementTypeInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === orderedPlacementTypeLastIndex ? `Defines the required placement strategy type. a maximum of 15 items is allowed. (up to ${15 - orderedPlacementTypeInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (orderedPlacementTypeFields.length >= 2) {
                                                orderedPlacementTypeRemove(index);
                                                    
                                                orderedPlacementTypeInputValuesRef.current.splice(index, 1);
                                                    
                                                setOrderedPlacementTypeInputValues((prev) => {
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
                                        disabled={orderedPlacementTypeFields.length === 1 || (index === 0 && orderedPlacementTypeFields.length >= 2)}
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
                                if (orderedPlacementTypeFields.length < 15) {
                                    orderedPlacementTypeAppend({ key: '', value: '' });
                                    
                                    orderedPlacementTypeInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setOrderedPlacementTypeInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={orderedPlacementTypeFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This value is not required when using the distinctInstance constraint type." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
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
                                        helperText={index === expressionLastIndex ? `Specifies the Cluster Query Language expression applied to the placement constraint. a maximum of 15 items is allowed. (up to ${15 - expressionInputValuesRef.current.length} more items can be added)` : undefined}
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
                                if (expressionFields.length < 15) {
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
                            disabled={expressionFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Supported values are memberOf and distinctInstance." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    placement_constraint_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            placementConstraintTypeFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`placement_constraint_type.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            placementConstraintTypeInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = placementConstraintTypeInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `placement_constraint_type.${index}.key`, value: value || '', setter: setPlacementConstraintTypeInputValues, ref: placementConstraintTypeInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === placementConstraintTypeLastIndex ? `Defines the required constraint type. a maximum of 15 items is allowed. (up to ${15 - placementConstraintTypeInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (placementConstraintTypeFields.length >= 2) {
                                                placementConstraintTypeRemove(index);
                                                    
                                                placementConstraintTypeInputValuesRef.current.splice(index, 1);
                                                    
                                                setPlacementConstraintTypeInputValues((prev) => {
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
                                        disabled={placementConstraintTypeFields.length === 1 || (index === 0 && placementConstraintTypeFields.length >= 2)}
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
                                if (placementConstraintTypeFields.length < 15) {
                                    placementConstraintTypeAppend({ key: '', value: '' });
                                    
                                    placementConstraintTypeInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setPlacementConstraintTypeInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={placementConstraintTypeFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Applies only when using the FARGATE launch type and defaults to LATEST." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    platform_version
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='platform_version'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the Fargate platform version used to run the service."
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

                        <Tooltip title="Supported values are REPLICA and DAEMON, with REPLICA as the default, and DAEMON is not available for Fargate tasks or services using the CODE_DEPLOY or EXTERNAL deployment controllers." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    scheduling_strategy
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='scheduling_strategy'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the scheduling strategy used by the service."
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

                        <Tooltip title="This value is required to identify the volume within the task definition." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    volume_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='volume_name'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the name of the volume."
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

                        <Tooltip title="This parameter is optional and defaults to true." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    encrypted
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='encrypted'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether the volume should be encrypted."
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

                        <Tooltip title="This parameter is optional, defaults to xfs, and must match the original filesystem type when creating a volume from a snapshot; valid values are ext3, ext4, and xfs." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    file_system_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='file_system_type'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the Linux filesystem type for the volume."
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

                        <Tooltip title="This parameter is optional and is used to configure the performance of the volume." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    iops
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='iops'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the number of I/O operations per second (IOPS) for the volume."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 300000,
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
                                    value: 300000,
                                    message: 'The maximum value is 300000 IOPS.'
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

                        <Tooltip title="This parameter is optional and enables encryption of the volume using a customer-managed KMS key." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    kms_key_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='kms_key_id'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the ARN of the AWS Key Management Service (KMS) key to use for encrypting the Amazon EBS volume."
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

                        <Tooltip title="It is recommended to attach the AmazonECSInfrastructureRolePolicyForVolumes IAM policy" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    volume_role_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='volume_role_arn'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the Amazon ECS infrastructure IAM role used to manage AWS resources for the service."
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

                        <Tooltip title="You must provide either a size_in_gb or a snapshot_id, and the volume size can optionally be greater than or equal to the snapshot size." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    size_in_gb
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='size_in_gb'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the size of the volume in GiB."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 100000,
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
                                    value: 100000,
                                    message: 'The maximum value is 100000 GiB.'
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

                        <Tooltip title="You must provide either a snapshot_id or a size_in_gb when configuring the volume." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    snapshot_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='snapshot_id'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the snapshot that Amazon ECS uses to create the volume."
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

                        <Tooltip title="This parameter is optional and has a maximum value of 1,000 MiB/s." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    throughput
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='throughput'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the throughput to provision for the volume in MiB/s."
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
                                    message: 'The maximum value is 1000 MiB/s.'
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

                        <Tooltip title="This parameter is optional and requires a snapshot_id to be specified." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    volume_initialization_rate
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='volume_initialization_rate'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the volume initialization rate in MiB/s."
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
                                    message: 'The maximum value is 1000 MiB/s.'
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

                        <Tooltip title="This parameter is optional and determines the storage characteristics and performance of the volume." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    volume_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='volume_type'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the type of the volume."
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

                        <Tooltip title="This parameter is optional and allows automatic inheritance of tags from the task definition." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    volume_propagate_tags
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            volumePropagateTagsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`volume_propagate_tags.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            volumePropagateTagsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = volumePropagateTagsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `volume_propagate_tags.${index}.key`, value: value || '', setter: setVolumePropagateTagsInputValues, ref: volumePropagateTagsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === volumePropagateTagsLastIndex ? `Determines whether tags from the task definition are propagated to the Amazon EBS volume. a maximum of 15 items is allowed. (up to ${15 - volumePropagateTagsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (volumePropagateTagsFields.length >= 2) {
                                                volumePropagateTagsRemove(index);
                                                    
                                                volumePropagateTagsInputValuesRef.current.splice(index, 1);
                                                    
                                                setVolumePropagateTagsInputValues((prev) => {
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
                                        disabled={volumePropagateTagsFields.length === 1 || (index === 0 && volumePropagateTagsFields.length >= 2)}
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
                                if (volumePropagateTagsFields.length < 15) {
                                    volumePropagateTagsAppend({ key: '', value: '' });
                                    
                                    volumePropagateTagsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setVolumePropagateTagsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={volumePropagateTagsFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This parameter is required, and the only valid value is volume." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    resource_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            resourceTypeFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`resource_type.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            resourceTypeInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = resourceTypeInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `resource_type.${index}.key`, value: value || '', setter: setResourceTypeInputValues, ref: resourceTypeInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === resourceTypeLastIndex ? `Specifies the type of the volume resource. a maximum of 15 items is allowed. (up to ${15 - resourceTypeInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (resourceTypeFields.length >= 2) {
                                                resourceTypeRemove(index);
                                                    
                                                resourceTypeInputValuesRef.current.splice(index, 1);
                                                    
                                                setResourceTypeInputValues((prev) => {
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
                                        disabled={resourceTypeFields.length === 1 || (index === 0 && resourceTypeFields.length >= 2)}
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
                                if (resourceTypeFields.length < 15) {
                                    resourceTypeAppend({ key: '', value: '' });
                                    
                                    resourceTypeInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setResourceTypeInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={resourceTypeFields.length === 15}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="To configure for the Volume Tag, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    volume_tags
                                    
                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />    
                                </Box>
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='volume_tags_for_trigger'
                            label='Volume Tag setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setVolumeTagsSwitchValues(e.target.checked);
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
                            volumeTagsSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                            
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>volume_tags</span> entity</Typography>
                                            
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (volumeTagsCountFields.length < 15) {
                                                    const newIndex = volumeTagsCountFields.length;
                            
                                                    const insertAt = volumeTagsFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : volumeTagsFields.length;
                            
                                                    volumeTagsInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    volumeTagsInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setVolumeTagsInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    volumeTagsCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={volumeTagsCountFields.length === 15}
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
                                        volumeTagsCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    <Tooltip title="This parameter is optional, and the tags AmazonECSCreated and AmazonECSManaged are reserved and cannot be used." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                        <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                volume_tags[{index}]
                                                            </Box>
                                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (volumeTagsCountFields.length >= 2) {
                                                                const currentValues = getValues('volume_tags');
                                                                const targetVolumeTagsIndexes = volumeTagsFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetVolumeTagsIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetVolumeTagsIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                volumeTagsInputValuesRef.current = updatedValues;
                                                                setVolumeTagsInputValues([...updatedValues]);
                                                                for (let i = volumeTagsFields.length - 1; i >= 0; i--) { volumeTagsRemove(i); }
                                                                updatedValues.forEach((item) => { volumeTagsAppend(item); });
                                            
                                                                volumeTagsCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={volumeTagsCountFields.length === 1 || (index === 0 && volumeTagsCountFields.length >= 2)}
                                                        sx={{
                                                            whiteSpace: 'nowrap',
                                                            height: 'fit-content'
                                                        }}
                                                        >
                                                            <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                                
                                                {
                                                    volumeTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`volume_tags.${innerField.originalIndex}.key`}
                                                                // label={'required'}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === volumeTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `Specifies the tags to apply to the Amazon EBS volume.` : undefined}
                                                                idPrefix={formId.toString()}
                                                                sx={{
                                                                    '& .MuiFormHelperText-root': {
                                                                        marginTop: '10px',
                                                                        fontSize: '0.65rem'
                                                                    }
                                                                }}
                                                            />
                                                            <ControlledTextField
                                                                name={`volume_tags.${innerField.originalIndex}.value`}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === volumeTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `(Up to ${30 - volumeTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = volumeTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        volumeTagsRemove(target.originalIndex);
                                                                        volumeTagsInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setVolumeTagsInputValues((prev) => {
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
                                                                disabled={volumeTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && volumeTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = volumeTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 30) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                volumeTagsFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    volumeTagsFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    volumeTagsFields.length;
                                                        
                                                            volumeTagsInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            volumeTagsInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setVolumeTagsInputValues((prev) => {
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
                                                    disabled={volumeTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 30}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === volumeTagsCountFields.length - 1 ? '20px' : '0px' }}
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

                        {/* form-end-compute */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={deploymentAccoIsOpen} onChange={() => setDeploymentAccoIsOpen((prev) => !prev)} ref={deploymentAccoRef}>
                                                    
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

                        <Tooltip title="When enabled, it allows in-progress deployments to be safely canceled and automatically rolled back to the previous stable state; this feature requires the ECS deployment controller and wait_for_steady_state = true." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    sigint_rollback
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='sigint_rollback'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether graceful termination of deployments using SIGINT signals is enabled."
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

                        <Tooltip title="This feature is optional and can be used in conjunction with functions like plantimestamp() to force updates." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    triggers
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='triggers_for_trigger'
                            label='Trigger setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setTriggersSwitchValues(e.target.checked);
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
                            triggersSwitchValues ? (
                                <>
                                    {
                                        triggersFields.map((field, index) => (
                                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                <ControlledTextField
                                                    name={`triggers.${index}.key`}
                                                    label='required'
                                                    control={control}
                                                    onChange={(e) => {
                                                        triggersInputValuesRef.current[index].key = e.target.value;
                                                    }}
                                                    onBlur={() => {
                                                        const value = triggersInputValuesRef.current[index].key;
                                
                                                        handleFieldCommit([
                                                            { index, name: `triggers.${index}.key`, value: value || '', setter: setTriggersInputValues, ref: triggersInputValuesRef }
                                                        ], setValue)
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === triggersLastIndex ? 'Specifies a map of keys and values that trigger an in-place update (redeployment) when changed.' : undefined}
                                                    idPrefix={formId.toString()}
                                                    sx={{
                                                        '& .MuiFormHelperText-root': {
                                                            marginTop: '10px',
                                                            fontSize: '0.65rem'
                                                        }
                                                    }}
                                                />
                                                <ControlledTextField
                                                    name={`triggers.${index}.value`}
                                                    label='optional'
                                                    control={control}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === triggersLastIndex ? `(Up to ${30 - triggersInputValuesRef.current.length} can be added)` : undefined}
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
                                        
                                                        if (triggersFields.length >= 2) {
                                                            triggersRemove(index);
                                            
                                                            triggersInputValuesRef.current.splice(index, 1);
                                                
                                                            setTriggersInputValues((prev) => {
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
                                                    disabled={triggersFields.length === 1 || (index === 0 && triggersFields.length >= 2)}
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
                                    
                                            const len = triggersFields.length;
                                    
                                            if (len <= 30 -1) {
                                                triggersAppend({ key: '', value: '' });
                                    
                                                triggersInputValuesRef.current.push({ key: '', value: '' });
                                                
                                                setTriggersInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={triggersFields.length >= 30 }
                                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                                    >
                                        Add
                                    </Button>
                                </>
                            )
                            :
                            <Box></Box>
                        }

                        <Tooltip title="This parameter is optional, defaults to false, and behaves similarly to aws ecs wait services-stable." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    wait_for_steady_state
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='wait_for_steady_state'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Determines whether Terraform should wait for the service to reach a steady state before continuing."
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

                        {/** form-end-deployment */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={loadBalancerAccoIsOpen} onChange={() => setLoadBalancerAccoIsOpen((prev) => !prev)} ref={loadBalancerAccoRef}>
                                                            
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

                        <Tooltip title="This parameter helps ensure that the service is bound to the appropriate listener rule when handling production requests." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    production_listener_rule
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            productionListenerRuleFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`production_listener_rule.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            productionListenerRuleInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = productionListenerRuleInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `production_listener_rule.${index}.key`, value: value || '', setter: setProductionListenerRuleInputValues, ref: productionListenerRuleInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === productionListenerRuleLastIndex ? `production_listener_rule defines the ARN of the listener rule that the aws_ecs_service uses to route production traffic. a maximum of 20 items is allowed. (up to ${20 - productionListenerRuleInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (productionListenerRuleFields.length >= 2) {
                                                productionListenerRuleRemove(index);
                                                    
                                                productionListenerRuleInputValuesRef.current.splice(index, 1);
                                                    
                                                setProductionListenerRuleInputValues((prev) => {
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
                                        disabled={productionListenerRuleFields.length === 1 || (index === 0 && productionListenerRuleFields.length >= 2)}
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
                                if (productionListenerRuleFields.length < 20) {
                                    productionListenerRuleAppend({ key: '', value: '' });
                                    
                                    productionListenerRuleInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setProductionListenerRuleInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={productionListenerRuleFields.length === 20}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This role ensures that ECS has the necessary permissions to perform operations related to target group management." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    lb_advanced_role_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            lbAdvancedRoleArnFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`lb_advanced_role_arn.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            lbAdvancedRoleArnInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = lbAdvancedRoleArnInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `lb_advanced_role_arn.${index}.key`, value: value || '', setter: setLbAdvancedRoleArnInputValues, ref: lbAdvancedRoleArnInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === lbAdvancedRoleArnLastIndex ? `role_arn specifies the ARN of the IAM role that authorizes ECS to manage the target groups. a maximum of 20 items is allowed. (up to ${20 - lbAdvancedRoleArnInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (lbAdvancedRoleArnFields.length >= 2) {
                                                lbAdvancedRoleArnRemove(index);
                                                    
                                                lbAdvancedRoleArnInputValuesRef.current.splice(index, 1);
                                                    
                                                setLbAdvancedRoleArnInputValues((prev) => {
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
                                        disabled={lbAdvancedRoleArnFields.length === 1 || (index === 0 && lbAdvancedRoleArnFields.length >= 2)}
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
                                if (lbAdvancedRoleArnFields.length < 20) {
                                    lbAdvancedRoleArnAppend({ key: '', value: '' });
                                    
                                    lbAdvancedRoleArnInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setLbAdvancedRoleArnInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={lbAdvancedRoleArnFields.length === 20}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Optionally links test traffic handling to a designated listener rule." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    test_listener_rule
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            testListenerRuleFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`test_listener_rule.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            testListenerRuleInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = testListenerRuleInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `test_listener_rule.${index}.key`, value: value || '', setter: setTestListenerRuleInputValues, ref: testListenerRuleInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === testListenerRuleLastIndex ? `Specifies the ARN of the listener rule that routes test traffic. a maximum of 20 items is allowed. (up to ${20 - testListenerRuleInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (testListenerRuleFields.length >= 2) {
                                                testListenerRuleRemove(index);
                                                    
                                                testListenerRuleInputValuesRef.current.splice(index, 1);
                                                    
                                                setTestListenerRuleInputValues((prev) => {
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
                                        disabled={testListenerRuleFields.length === 1 || (index === 0 && testListenerRuleFields.length >= 2)}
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
                                if (testListenerRuleFields.length < 20) {
                                    testListenerRuleAppend({ key: '', value: '' });
                                    
                                    testListenerRuleInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setTestListenerRuleInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={testListenerRuleFields.length === 20}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                        >
                            Add
                        </Button>

                        {/** form-end-loadbalancer */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={troubleshootingAccoIsOpen} onChange={() => setTroubleshootingAccoIsOpen((prev) => !prev)} ref={troubleshootingAccoRef}>
                                                            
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
                                    // marginBottom: '10px',
                                    marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        {/** form-end-troubleshooting */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={advancedAccoIsOpen} onChange={() => setAdvancedAccoIsOpen((prev) => !prev)} ref={advancedAccoRef}>
                                                    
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
                                    // marginBottom: '10px',
                                    marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        {/** form-end-advanced */}
                        
                    </AccordionDetails>
                </Accordion>            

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

export default AwsEcsServiceCreateForm;
