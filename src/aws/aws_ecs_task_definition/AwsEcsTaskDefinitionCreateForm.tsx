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

const AwsEcsTaskDefinitionCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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
    const [taskAccoIsOpen, setTaskAccoIsOpen]         = React.useState<boolean>(false);
    const [networkAccoIsOpen, setNetworkAccoIsOpen]   = React.useState<boolean>(false);
    const [securityAccoIsOpen, setSecurityAccoIsOpen] = React.useState<boolean>(false);
    const [storageAccoIsOpen, setStorageAccoIsOpen]   = React.useState<boolean>(false);
    const [advancedAccoIsOpen, setAdvancedAccoIsOpen] = React.useState<boolean>(false);

    {/** Accordion Dom Ref */}

    const baseAccoRef     = React.useRef<HTMLDivElement>(null);
    const taskAccoRef     = React.useRef<HTMLDivElement>(null);
    const networkAccoRef  = React.useRef<HTMLDivElement>(null);
    const securityAccoRef = React.useRef<HTMLDivElement>(null);
    const storageAccoRef  = React.useRef<HTMLDivElement>(null);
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

            ...(location.pathname === '/aws/resource/create' && {task_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            expression: filterKeepEmpty(serializeKeyParams(formData?.expression)),
            constraints_type: isDuplicateMode || constraintsTypeSwitchValues ?
                filterParams(serializeKeyParams(formData?.constraints_type)) : [],
            requires_compatibilities: filterParams(serializeKeyParams(formData?.requires_compatibilities)),
            volume_name: isDuplicateMode || volumeNameSwitchValues ?
                filterParams(serializeKeyParams(formData?.volume_name)) : [],
            host_path: filterKeepEmpty(serializeKeyParams(formData?.host_path)),
            configure_at_launch: filterKeepEmpty(serializeKeyParams(formData?.configure_at_launch)),
            autoprovision: filterKeepEmpty(serializeKeyParams(formData?.autoprovision)),
            driver: filterKeepEmpty(serializeKeyParams(formData?.driver)),
            scope: filterKeepEmpty(serializeKeyParams(formData?.scope)),
            labels: isDuplicateMode || labelsSwitchValues ?
                serializeKeyValueParams(formData?.labels, 'customIdArrayObjects') : [],
            driver_opts: isDuplicateMode || driverOptsSwitchValues ?
                serializeKeyValueParams(formData?.driver_opts, 'customIdArrayObjects') : [],
            efs_file_system_id: filterKeepEmpty(serializeKeyParams(formData?.efs_file_system_id)),
            efs_root_directory: filterKeepEmpty(serializeKeyParams(formData?.efs_root_directory)),
            transit_encryption: filterKeepEmpty(serializeKeyParams(formData?.transit_encryption)),
            transit_encryption_port: filterKeepEmpty(serializeKeyParams(formData?.transit_encryption_port)),
            access_point_id: filterKeepEmpty(serializeKeyParams(formData?.access_point_id)),
            iam: filterKeepEmpty(serializeKeyParams(formData?.iam)),
            fsx_file_system_id: filterKeepEmpty(serializeKeyParams(formData?.fsx_file_system_id)),
            fsx_root_directory: filterKeepEmpty(serializeKeyParams(formData?.fsx_root_directory)),
            credentials_parameter: filterKeepEmpty(serializeKeyParams(formData?.credentials_parameter)),
            domain: filterKeepEmpty(serializeKeyParams(formData?.domain)),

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

            container_definitions: formatJsonForTextarea(formData.container_definitions),
            expression: parseKeyValueParams(formData?.expression),
            constraints_type: parseKeyValueParams(formData?.constraints_type),
            constraints_type_for_trigger: safeArray(formData?.constraints_type).some((value: any) => isMeaningfulValue(value)),
            requires_compatibilities: parseKeyValueParams(formData?.requires_compatibilities),
            volume_name: parseKeyValueParams(formData?.volume_name),
            volume_name_for_trigger: safeArray(formData?.volume_name).some((value: any) => isMeaningfulValue(value)),
            host_path: parseKeyValueParams(formData?.host_path),
            configure_at_launch: parseKeyValueParams(formData?.configure_at_launch),
            autoprovision: parseKeyValueParams(formData?.autoprovision),
            driver: parseKeyValueParams(formData?.driver),
            scope: parseKeyValueParams(formData?.scope),
            labels_count: parseKeyValueParams(formData?.labels, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            labels: parseKeyValueParams(formData?.labels, 'customIdArrayObjects'),
            labels_for_trigger: safeArray(formData?.labels).some((value: any) => isMeaningfulValue(value)),
            driver_opts_count: parseKeyValueParams(formData?.driver_opts, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            driver_opts: parseKeyValueParams(formData?.driver_opts, 'customIdArrayObjects'),
            driver_opts_for_trigger: safeArray(formData?.driver_opts).some((value: any) => isMeaningfulValue(value)),
            efs_file_system_id: parseKeyValueParams(formData?.efs_file_system_id),
            efs_root_directory: parseKeyValueParams(formData?.efs_root_directory),
            transit_encryption: parseKeyValueParams(formData?.transit_encryption),
            transit_encryption_port: parseKeyValueParams(formData?.transit_encryption_port),
            access_point_id: parseKeyValueParams(formData?.access_point_id),
            iam: parseKeyValueParams(formData?.iam),
            fsx_file_system_id: parseKeyValueParams(formData?.fsx_file_system_id),
            fsx_root_directory: parseKeyValueParams(formData?.fsx_root_directory),
            credentials_parameter: parseKeyValueParams(formData?.credentials_parameter),
            domain: parseKeyValueParams(formData?.domain),

            /** Convert to boolean value (due to a library issue) */

            enable_fault_injection: parseBoolean(formData.enable_fault_injection),

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: safeArray(formData?.tags).some((value: any) => isMeaningfulValue(value))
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
            container_name: '',
            proxy_type: '',
            app_ports: '',
            egress_ignored_ips: '',
            ignored_uid: '',
            proxy_egress_port: '',
            proxy_ingress_port: '',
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
        fields: domainFields,
        append: domainAppend,
        remove: domainRemove
    } = useFieldArray({
        control,
        name: 'domain'
    });
         
    const domainLastIndex      = domainFields.length - 1;
    const domainInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.domain || [{ key: '', value: '' }]);
    const [domainInputValues, setDomainInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.domain || [{ key: '', value: '' }]);

    const { 
        fields: credentialsParameterFields,
        append: credentialsParameterAppend,
        remove: credentialsParameterRemove
    } = useFieldArray({
        control,
        name: 'credentials_parameter'
    });
         
    const credentialsParameterLastIndex      = credentialsParameterFields.length - 1;
    const credentialsParameterInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.credentials_parameter || [{ key: '', value: '' }]);
    const [credentialsParameterInputValues, setCredentialsParameterInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.credentials_parameter || [{ key: '', value: '' }]);

    const { 
        fields: fsxRootDirectoryFields,
        append: fsxRootDirectoryAppend,
        remove: fsxRootDirectoryRemove
    } = useFieldArray({
        control,
        name: 'fsx_root_directory'
    });
         
    const fsxRootDirectoryLastIndex      = fsxRootDirectoryFields.length - 1;
    const fsxRootDirectoryInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.fsx_root_directory || [{ key: '', value: '' }]);
    const [fsxRootDirectoryInputValues, setFsxRootDirectoryInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.fsx_root_directory || [{ key: '', value: '' }]);

    const { 
        fields: fsxFileSystemIdFields,
        append: fsxFileSystemIdAppend,
        remove: fsxFileSystemIdRemove
    } = useFieldArray({
        control,
        name: 'fsx_file_system_id'
    });
         
    const fsxFileSystemIdLastIndex      = fsxFileSystemIdFields.length - 1;
    const fsxFileSystemIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.fsx_file_system_id || [{ key: '', value: '' }]);
    const [fsxFileSystemIdInputValues, setFsxFileSystemIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.fsx_file_system_id || [{ key: '', value: '' }]);

    const { 
        fields: iamFields,
        append: iamAppend,
        remove: iamRemove
    } = useFieldArray({
        control,
        name: 'iam'
    });
         
    const iamLastIndex      = iamFields.length - 1;
    const iamInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.iam || [{ key: '', value: '' }]);
    const [iamInputValues, setIamInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.iam || [{ key: '', value: '' }]);

    const { 
        fields: accessPointIdFields,
        append: accessPointIdAppend,
        remove: accessPointIdRemove
    } = useFieldArray({
        control,
        name: 'access_point_id'
    });
         
    const accessPointIdLastIndex      = accessPointIdFields.length - 1;
    const accessPointIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.access_point_id || [{ key: '', value: '' }]);
    const [accessPointIdInputValues, setAccessPointIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.access_point_id || [{ key: '', value: '' }]);

    const { 
        fields: transitEncryptionPortFields,
        append: transitEncryptionPortAppend,
        remove: transitEncryptionPortRemove
    } = useFieldArray({
        control,
        name: 'transit_encryption_port'
    });
         
    const transitEncryptionPortLastIndex      = transitEncryptionPortFields.length - 1;
    const transitEncryptionPortInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.transit_encryption_port || [{ key: '', value: '' }]);
    const [transitEncryptionPortInputValues, setTransitEncryptionPortInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.transit_encryption_port || [{ key: '', value: '' }]);

    const { 
        fields: transitEncryptionFields,
        append: transitEncryptionAppend,
        remove: transitEncryptionRemove
    } = useFieldArray({
        control,
        name: 'transit_encryption'
    });
         
    const transitEncryptionLastIndex      = transitEncryptionFields.length - 1;
    const transitEncryptionInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.transit_encryption || [{ key: '', value: '' }]);
    const [transitEncryptionInputValues, setTransitEncryptionInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.transit_encryption || [{ key: '', value: '' }]);

    const { 
        fields: efsRootDirectoryFields,
        append: efsRootDirectoryAppend,
        remove: efsRootDirectoryRemove
    } = useFieldArray({
        control,
        name: 'efs_root_directory'
    });
         
    const efsRootDirectoryLastIndex      = efsRootDirectoryFields.length - 1;
    const efsRootDirectoryInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.efs_root_directory || [{ key: '', value: '' }]);
    const [efsRootDirectoryInputValues, setEfsRootDirectoryInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.efs_root_directory || [{ key: '', value: '' }]);

    const { 
        fields: efsFileSystemIdFields,
        append: efsFileSystemIdAppend,
        remove: efsFileSystemIdRemove
    } = useFieldArray({
        control,
        name: 'efs_file_system_id'
    });
         
    const efsFileSystemIdLastIndex      = efsFileSystemIdFields.length - 1;
    const efsFileSystemIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.efs_file_system_id || [{ key: '', value: '' }]);
    const [efsFileSystemIdInputValues, setEfsFileSystemIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.efs_file_system_id || [{ key: '', value: '' }]);

    const { 
        fields: driverOptsCountFields,
        append: driverOptsCountAppend,
        remove: driverOptsCountRemove
    } = useFieldArray({
        control,
        name: 'driver_opts_count'
    });
        
    const {
        fields: driverOptsFields,
        append: driverOptsAppend,
        insert: driverOptsInsert,
        remove: driverOptsRemove
    } = useFieldArray<{
        driver_opts: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'driver_opts'>
    ({
        control,
        name: 'driver_opts'
    });
                             
    const driverOptsFieldsWithOriginalIdx = driverOptsFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const driverOptsInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.driver_opts || [{ customId: 0, key: '', value: '' }]);
    const [driverOptsInputValues, setDriverOptsInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.driver_opts || [{ customId: 0, key: '', value: '' }]);
    const [driverOptsSwitchValues, setDriverOptsSwitchValues] = React.useState<boolean>(defaultFormValues?.driver_opts_for_trigger || false);
         
    // const driverOptsConditionalFields = (formData: any) => {
    //     return driverOptsSwitchValues ? 
    //         [
    //             ...formData.driver_opts.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `driver_opts.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: labelsCountFields,
        append: labelsCountAppend,
        remove: labelsCountRemove
    } = useFieldArray({
        control,
        name: 'labels_count'
    });
        
    const {
        fields: labelsFields,
        append: labelsAppend,
        insert: labelsInsert,
        remove: labelsRemove
    } = useFieldArray<{
        labels: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'labels'>
    ({
        control,
        name: 'labels'
    });

    const labelsFieldsWithOriginalIdx = labelsFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const labelsInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.labels || [{ customId: 0, key: '', value: '' }]);
    const [labelsInputValues, setLabelsInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.labels || [{ customId: 0, key: '', value: '' }]);
    const [labelsSwitchValues, setLabelsSwitchValues] = React.useState<boolean>(defaultFormValues?.labels_for_trigger || false);

    // const labelsConditionalFields = (formData: any) => {
    //     return labelsSwitchValues ? 
    //         [
    //             ...formData.labels.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `labels.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: scopeFields,
        append: scopeAppend,
        remove: scopeRemove
    } = useFieldArray({
        control,
        name: 'scope'
    });
         
    const scopeLastIndex      = scopeFields.length - 1;
    const scopeInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.scope || [{ key: '', value: '' }]);
    const [scopeInputValues, setScopeInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.scope || [{ key: '', value: '' }]);

    const { 
        fields: driverFields,
        append: driverAppend,
        remove: driverRemove
    } = useFieldArray({
        control,
        name: 'driver'
    });
         
    const driverLastIndex      = driverFields.length - 1;
    const driverInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.driver || [{ key: '', value: '' }]);
    const [driverInputValues, setDriverInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.driver || [{ key: '', value: '' }]);

    const { 
        fields: autoprovisionFields,
        append: autoprovisionAppend,
        remove: autoprovisionRemove
    } = useFieldArray({
        control,
        name: 'autoprovision'
    });
         
    const autoprovisionLastIndex      = autoprovisionFields.length - 1;
    const autoprovisionInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.autoprovision || [{ key: '', value: '' }]);
    const [autoprovisionInputValues, setAutoprovisionInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.autoprovision || [{ key: '', value: '' }]);

    const { 
        fields: configureAtLaunchFields,
        append: configureAtLaunchAppend,
        remove: configureAtLaunchRemove
    } = useFieldArray({
        control,
        name: 'configure_at_launch'
    });
         
    const configureAtLaunchLastIndex      = configureAtLaunchFields.length - 1;
    const configureAtLaunchInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.configure_at_launch || [{ key: '', value: '' }]);
    const [configureAtLaunchInputValues, setConfigureAtLaunchInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.configure_at_launch || [{ key: '', value: '' }]);

    const { 
        fields: hostPathFields,
        append: hostPathAppend,
        remove: hostPathRemove
    } = useFieldArray({
        control,
        name: 'host_path'
    });
         
    const hostPathLastIndex      = hostPathFields.length - 1;
    const hostPathInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.host_path || [{ key: '', value: '' }]);
    const [hostPathInputValues, setHostPathInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.host_path || [{ key: '', value: '' }]);

    const { 
        fields: volumeNameFields,
        append: volumeNameAppend,
        remove: volumeNameRemove
    } = useFieldArray({
        control,
        name: 'volume_name'
    });
        
    const volumeNameLastIndex      = volumeNameFields.length - 1;
    const volumeNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.volume_name || [{ key: '', value: '' }]);
    const [volumeNameInputValues, setVolumeNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.volume_name || [{ key: '', value: '' }]);
    const [volumeNameSwitchValues, setVolumeNameSwitchValues] = React.useState<boolean>(defaultFormValues?.volume_name_for_trigger || false);
        
    const volumeNameConditionalFields = (formData: any) => {
        return volumeNameSwitchValues ? 
            [
                ...formData.volume_name.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `volume_name.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
                }))
            ]
            :
            []
    }

    const { 
        fields: requiresCompatibilitiesFields,
        append: requiresCompatibilitiesAppend,
        remove: requiresCompatibilitiesRemove
    } = useFieldArray({
        control,
        name: 'requires_compatibilities'
    });
    
    const requiresCompatibilitiesLastIndex      = requiresCompatibilitiesFields.length - 1;
    const requiresCompatibilitiesInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.requires_compatibilities || [{ key: '', value: '' }]);
    const [requiresCompatibilitiesInputValues, setRequiresCompatibilitiesInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.requires_compatibilities || [{ key: '', value: '' }]);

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

                { field: formData.container_definitions, name: 'container_definitions', type: 'manual', message: 'value is required.', accoSetter: setTaskAccoIsOpen },
                { field: formData.family, name: 'family', type: 'manual', message: 'value is required.', accoSetter: setTaskAccoIsOpen },
                { field: formData.container_name, name: 'container_name', type: 'manual', message: 'value is required.', accoSetter: setTaskAccoIsOpen },
                { field: formData.ignored_uid, name: 'ignored_uid', type: 'manual', message: 'value is required.', accoSetter: setTaskAccoIsOpen },
                { field: formData.proxy_egress_port, name: 'proxy_egress_port', type: 'manual', message: 'value is required.', accoSetter: setTaskAccoIsOpen },
                { field: formData.proxy_ingress_port, name: 'proxy_ingress_port', type: 'manual', message: 'value is required.', accoSetter: setTaskAccoIsOpen }
            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                ...constraintsTypeConditionalFields(formData),
                ...volumeNameConditionalFields(formData),
                // ...labelsConditionalFields(formData),
                // ...driverOptsConditionalFields(formData),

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
                                    setTaskAccoIsOpen(true);
                                    scrollTo(taskAccoRef);
                                }}
                            >
                                Task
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
                                    setStorageAccoIsOpen(true);
                                    scrollTo(storageAccoRef);
                                }}
                            >
                                Storage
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
                                    setTaskAccoIsOpen(true);
                                    setNetworkAccoIsOpen(true);
                                    setSecurityAccoIsOpen(true);
                                    setStorageAccoIsOpen(true);
                                    setAdvancedAccoIsOpen(true);
                                }}
                            >
                                Expand ALL
                            </button>
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Collapse ALL Button */

                                    setBaseAccoIsOpen(false);
                                    setTaskAccoIsOpen(false);
                                    setNetworkAccoIsOpen(false);
                                    setSecurityAccoIsOpen(false);
                                    setStorageAccoIsOpen(false);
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
                        title="Notice: ECS Task Definition"
                        description={
                            <>
                                The following arguments are not supported by the Describe API.<br />
                                They must be entered manually when retrieving existing resources.
                            </>
                        }
                    >
                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            {{__아코디언명__}} Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>{{__파라미터명__}}</li>
                        </ul>
                        
                        <p style={{ fontSize: "13px", color: "#555", fontFamily: "Verdana", marginTop:"40px", marginBottom: "20px" }}>
                            Ensure that unintended issues do not occur ✅
                        </p>

                    </InfoDialog>
            } */}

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

                <Accordion expanded={taskAccoIsOpen} onChange={() => setTaskAccoIsOpen((prev) => !prev)} ref={taskAccoRef}>
                    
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

                        <Tooltip title="This value must match the container definition in the task." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    container_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='container_name'
                            label='required'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Name of the container that will serve as the App Mesh proxy."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="The only supported value is APPMESH." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    proxy_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='proxy_type'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Proxy type. The default value is APPMESH."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Network traffic to these ports is forwarded to the ProxyIngressPort and ProxyEgressPort." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    AppPorts
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='app_ports'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="The list of ports that the application uses."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 1, 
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
                                    value: 1,
                                    message: 'The minimum value is 1.',
                                },
                                max: {
                                    value: 65535,
                                    message: 'The maximum value is 65535.'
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

                        <Tooltip title="Provide as a comma-separated string of IP addresses. (e.g., '169.254.170.2,169.254.169.254')" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    EgressIgnoredIPs
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='egress_ignored_ips'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="The egress traffic going to the specified IP addresses is ignored and not redirected to the ProxyEgressPort."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="This is used to ensure the proxy ignores its own traffic." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    IgnoredUID
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='ignored_uid'
                            label='required'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="The user ID (UID) of the proxy container as defined by the user parameter in a container definition."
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
                                    message: 'The maximum value is 100000.'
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

                        <Tooltip title="Defines the egress port for outbound application traffic." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ProxyEgressPort
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='proxy_egress_port'
                            label='required'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the port that outgoing traffic from the AppPorts is directed to."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 1, 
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
                                    value: 1,
                                    message: 'The minimum value is 1.',
                                },
                                max: {
                                    value: 65535,
                                    message: 'The maximum value is 65535.'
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

                        <Tooltip title="Defines the ingress port for incoming application traffic." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ProxyIngressPort
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='proxy_ingress_port'
                            label='required'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the port that incoming traffic to the AppPorts is directed to."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 1, 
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
                                    value: 1,
                                    message: 'The minimum value is 1.',
                                },
                                max: {
                                    value: 65535,
                                    message: 'The maximum value is 65535.'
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

                        <Tooltip title="The valid values are EC2 and FARGATE." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    requires_compatibilities
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            requiresCompatibilitiesFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`requires_compatibilities.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            requiresCompatibilitiesInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = requiresCompatibilitiesInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `requires_compatibilities.${index}.key`, value: value || '', setter: setRequiresCompatibilitiesInputValues, ref: requiresCompatibilitiesInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === requiresCompatibilitiesLastIndex ? `Set of launch types required by the task. a maximum of 5 items is allowed. (up to ${5 - requiresCompatibilitiesInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (requiresCompatibilitiesFields.length >= 2) {
                                                requiresCompatibilitiesRemove(index);
                                                    
                                                requiresCompatibilitiesInputValuesRef.current.splice(index, 1);
                                                    
                                                setRequiresCompatibilitiesInputValues((prev) => {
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
                                        disabled={requiresCompatibilitiesFields.length === 1 || (index === 0 && requiresCompatibilitiesFields.length >= 2)}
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
                                if (requiresCompatibilitiesFields.length < 5) {
                                    requiresCompatibilitiesAppend({ key: '', value: '' });
                                    
                                    requiresCompatibilitiesInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setRequiresCompatibilitiesInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={requiresCompatibilitiesFields.length === 5}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="If the requires_compatibilities is FARGATE this field is required." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    operating_system_family
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='operating_system_family'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="must be set to a valid option from the operating system family in the runtime platform setting."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Must be set to either X86_64 or ARM64." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    cpu_architecture
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='cpu_architecture'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="This parameter specifies the CPU architecture for Fargate tasks and must be consistent across all task definitions in a service."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={networkAccoIsOpen} onChange={() => setNetworkAccoIsOpen((prev) => !prev)} ref={networkAccoRef}>
                    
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
                                    marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />
                    </AccordionDetails>                
                </Accordion>

                <Accordion expanded={securityAccoIsOpen} onChange={() => setSecurityAccoIsOpen((prev) => !prev)} ref={securityAccoRef}>
                    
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

                        <Tooltip title="Grants the task permission to access specified AWS services." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    task_role_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='task_role_arn'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="ARN of IAM role that allows your Amazon ECS container task to make calls to other AWS services."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={storageAccoIsOpen} onChange={() => setStorageAccoIsOpen((prev) => !prev)} ref={storageAccoRef}>
                    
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

                        <Tooltip title="This name is referenced in the sourceVolume parameter of container definition in the mountPoints section." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    volume_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='volume_name_for_trigger'
                            label='Volume setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setVolumeNameSwitchValues(e.target.checked);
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
                            volumeNameSwitchValues ? (
                                <>
                                    {
                                        volumeNameFields.map((field, index) => (
                                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                <ControlledTextField
                                                    name={`volume_name.${index}.key`}
                                                    label='required'
                                                    control={control}
                                                    onChange={(e) => {
                                                        volumeNameInputValuesRef.current[index].key = e.target.value;
                                                    }}
                                                    onBlur={() => {
                                                        const value = volumeNameInputValuesRef.current[index].key;
                                
                                                        handleFieldCommit([
                                                            { index, name: `volume_name.${index}.key`, value: value || '', setter: setVolumeNameInputValues, ref: volumeNameInputValuesRef }
                                                        ], setValue)
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === volumeNameLastIndex ? `Name of the volume. A maximum of 150 items is allowed. (up to ${150 - volumeNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                        
                                                        if (volumeNameFields.length >= 2) {
                                                            volumeNameRemove(index);
                                
                                                            volumeNameInputValuesRef.current.splice(index, 1);
                                
                                                            setVolumeNameInputValues((prev) => {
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
                                                    disabled={volumeNameFields.length === 1 || (index === 0 && volumeNameFields.length >= 2)}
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
                                            if (volumeNameFields.length < 150) {
                                                volumeNameAppend({ key: '', value: '' });
                                        
                                                volumeNameInputValuesRef.current.push({ key: '', value: '' });
                                                    
                                                setVolumeNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={volumeNameFields.length === 150}
                                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                                    >
                                        Add
                                    </Button>
                                </>
                            )
                            : 
                            <><Box></Box></>
                        }

                        <Tooltip title="If not set, ECS will create a nonpersistent data volume that starts empty and is deleted after the task has finished." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    host_path
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            hostPathFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`host_path.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            hostPathInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = hostPathInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `host_path.${index}.key`, value: value || '', setter: setHostPathInputValues, ref: hostPathInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === hostPathLastIndex ? `Path on the host container instance that is presented to the container. a maximum of 150 items is allowed. (up to ${150 - hostPathInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (hostPathFields.length >= 2) {
                                                hostPathRemove(index);
                                                    
                                                hostPathInputValuesRef.current.splice(index, 1);
                                                    
                                                setHostPathInputValues((prev) => {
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
                                        disabled={hostPathFields.length === 1 || (index === 0 && hostPathFields.length >= 2)}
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
                                if (hostPathFields.length < 150) {
                                    hostPathAppend({ key: '', value: '' });
                                    
                                    hostPathInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setHostPathInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={hostPathFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Used to create an Amazon EBS volume at launch; only one such volume is allowed per task definition revision." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    configure_at_launch
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            configureAtLaunchFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`configure_at_launch.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            configureAtLaunchInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = configureAtLaunchInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `configure_at_launch.${index}.key`, value: value || '', setter: setConfigureAtLaunchInputValues, ref: configureAtLaunchInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === configureAtLaunchLastIndex ? `Whether the volume should be configured at launch time. a maximum of 150 items is allowed. (up to ${150 - configureAtLaunchInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (configureAtLaunchFields.length >= 2) {
                                                configureAtLaunchRemove(index);
                                                    
                                                configureAtLaunchInputValuesRef.current.splice(index, 1);
                                                    
                                                setConfigureAtLaunchInputValues((prev) => {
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
                                        disabled={configureAtLaunchFields.length === 1 || (index === 0 && configureAtLaunchFields.length >= 2)}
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
                                if (configureAtLaunchFields.length < 150) {
                                    configureAtLaunchAppend({ key: '', value: '' });
                                    
                                    configureAtLaunchInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setConfigureAtLaunchInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={configureAtLaunchFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This field is only used if the scope is shared." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    autoprovision
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            autoprovisionFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`autoprovision.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            autoprovisionInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = autoprovisionInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `autoprovision.${index}.key`, value: value || '', setter: setAutoprovisionInputValues, ref: autoprovisionInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === autoprovisionLastIndex ? `If this value is true, the Docker volume is created if it does not already exist. a maximum of 150 items is allowed. (up to ${150 - autoprovisionInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (autoprovisionFields.length >= 2) {
                                                autoprovisionRemove(index);
                                                    
                                                autoprovisionInputValuesRef.current.splice(index, 1);
                                                    
                                                setAutoprovisionInputValues((prev) => {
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
                                        disabled={autoprovisionFields.length === 1 || (index === 0 && autoprovisionFields.length >= 2)}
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
                                if (autoprovisionFields.length < 150) {
                                    autoprovisionAppend({ key: '', value: '' });
                                    
                                    autoprovisionInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setAutoprovisionInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={autoprovisionFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="The driver value must match the driver name provided by Docker because it is used for task placement." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    driver
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            driverFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`driver.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            driverInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = driverInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `driver.${index}.key`, value: value || '', setter: setDriverInputValues, ref: driverInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === driverLastIndex ? `Docker volume driver to use. a maximum of 150 items is allowed. (up to ${150 - driverInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (driverFields.length >= 2) {
                                                driverRemove(index);
                                                    
                                                driverInputValuesRef.current.splice(index, 1);
                                                    
                                                setDriverInputValues((prev) => {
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
                                        disabled={driverFields.length === 1 || (index === 0 && driverFields.length >= 2)}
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
                                if (driverFields.length < 150) {
                                    driverAppend({ key: '', value: '' });
                                    
                                    driverInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setDriverInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={driverFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Volumes scoped to a task are created and destroyed with the task, while shared volumes persist after the task ends." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    scope
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            scopeFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`scope.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            scopeInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = scopeInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `scope.${index}.key`, value: value || '', setter: setScopeInputValues, ref: scopeInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === scopeLastIndex ? `Specifies the scope of the Docker volume, which determines its lifecycle. a maximum of 150 items is allowed. (up to ${150 - scopeInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (scopeFields.length >= 2) {
                                                scopeRemove(index);
                                                    
                                                scopeInputValuesRef.current.splice(index, 1);
                                                    
                                                setScopeInputValues((prev) => {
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
                                        disabled={scopeFields.length === 1 || (index === 0 && scopeFields.length >= 2)}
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
                                if (scopeFields.length < 150) {
                                    scopeAppend({ key: '', value: '' });
                                    
                                    scopeInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setScopeInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={scopeFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="To configure labels for the Docker volume, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    labels
                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                </Box>
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='labels_for_trigger'
                            label='Label setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setLabelsSwitchValues(e.target.checked);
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
                            labelsSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                        
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>labels</span> entity</Typography>
                                        
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (labelsCountFields.length < 150) {
                                                    const newIndex = labelsCountFields.length;
                            
                                                    const insertAt = labelsFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : labelsFields.length;
                            
                                                    labelsInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    labelsInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setLabelsInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    labelsCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={labelsCountFields.length === 150}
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
                                        labelsCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    <Tooltip title="Key-value pairs to add descriptive metadata to the Docker volume." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                        <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                labels[{index}]
                                                            </Box>
                                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (labelsCountFields.length >= 2) {
                                                                const currentValues = getValues('labels');
                                                                const targetLabelsIndexes = labelsFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetLabelsIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetLabelsIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                labelsInputValuesRef.current = updatedValues;
                                                                setLabelsInputValues([...updatedValues]);
                                                                for (let i = labelsFields.length - 1; i >= 0; i--) { labelsRemove(i); }
                                                                updatedValues.forEach((item) => { labelsAppend(item); });
                                            
                                                                labelsCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={labelsCountFields.length === 1 || (index === 0 && labelsCountFields.length >= 2)}
                                                        sx={{
                                                            whiteSpace: 'nowrap',
                                                            height: 'fit-content'
                                                        }}
                                                        >
                                                            <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                                
                                                {
                                                    labelsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`labels.${innerField.originalIndex}.key`}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === labelsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `Map of custom metadata to add to your Docker volume.` : undefined}
                                                                idPrefix={formId.toString()}
                                                                sx={{
                                                                    '& .MuiFormHelperText-root': {
                                                                        marginTop: '10px',
                                                                        fontSize: '0.65rem'
                                                                    }
                                                                }}
                                                            />
                                                            <ControlledTextField
                                                                name={`labels.${innerField.originalIndex}.value`}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === labelsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `(Up to ${50 - labelsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = labelsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        labelsRemove(target.originalIndex);
                                                                        labelsInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setLabelsInputValues((prev) => {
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
                                                                disabled={labelsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && labelsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = labelsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 50) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                labelsFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    labelsFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    labelsFields.length;
                                                        
                                                            labelsInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            labelsInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setLabelsInputValues((prev) => {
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
                                                    disabled={labelsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 50}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === labelsCountFields.length - 1 ? '20px' : '0px' }}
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

                        <Tooltip title="To configure driver opts for the Docker volume, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    driver_opts
                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                </Box>
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='driver_opts_for_trigger'
                            label='Driver opts setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setDriverOptsSwitchValues(e.target.checked);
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
                            driverOptsSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                            
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>driver_opts</span> entity</Typography>
                                            
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (driverOptsCountFields.length < 150) {
                                                    const newIndex = driverOptsCountFields.length;
                            
                                                    const insertAt = driverOptsFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : driverOptsFields.length;
                            
                                                    driverOptsInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    driverOptsInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setDriverOptsInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    driverOptsCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={driverOptsCountFields.length === 150}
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
                                        driverOptsCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    <Tooltip title="Defines custom options for the Docker volume driver." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                        <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                driver_opts[{index}]
                                                            </Box>
                                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (driverOptsCountFields.length >= 2) {
                                                                const currentValues = getValues('driver_opts');
                                                                const targetDriverOptsIndexes = driverOptsFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetDriverOptsIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetDriverOptsIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                driverOptsInputValuesRef.current = updatedValues;
                                                                setDriverOptsInputValues([...updatedValues]);
                                                                for (let i = driverOptsFields.length - 1; i >= 0; i--) { driverOptsRemove(i); }
                                                                updatedValues.forEach((item) => { driverOptsAppend(item); });
                                            
                                                                driverOptsCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={driverOptsCountFields.length === 1 || (index === 0 && driverOptsCountFields.length >= 2)}
                                                        sx={{
                                                            whiteSpace: 'nowrap',
                                                            height: 'fit-content'
                                                        }}
                                                        >
                                                            <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                                
                                                {
                                                    driverOptsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`driver_opts.${innerField.originalIndex}.key`}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === driverOptsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `Map of Docker driver specific options.` : undefined}
                                                                idPrefix={formId.toString()}
                                                                sx={{
                                                                    '& .MuiFormHelperText-root': {
                                                                        marginTop: '10px',
                                                                        fontSize: '0.65rem'
                                                                    }
                                                                }}
                                                            />
                                                            <ControlledTextField
                                                                name={`driver_opts.${innerField.originalIndex}.value`}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === driverOptsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `(Up to ${50 - driverOptsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = driverOptsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        driverOptsRemove(target.originalIndex);
                                                                        driverOptsInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setDriverOptsInputValues((prev) => {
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
                                                                disabled={driverOptsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && driverOptsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = driverOptsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 50) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                driverOptsFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    driverOptsFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    driverOptsFields.length;
                                                        
                                                            driverOptsInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            driverOptsInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setDriverOptsInputValues((prev) => {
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
                                                    disabled={driverOptsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 50}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === driverOptsCountFields.length - 1 ? '20px' : '0px' }}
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

                        <Tooltip title="Specifies the Amazon EFS file system to be used for the task volume configuration." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    efs_file_system_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            efsFileSystemIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`efs_file_system_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            efsFileSystemIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = efsFileSystemIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `efs_file_system_id.${index}.key`, value: value || '', setter: setEfsFileSystemIdInputValues, ref: efsFileSystemIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === efsFileSystemIdLastIndex ? `ID of the EFS File System. a maximum of 150 items is allowed. (up to ${150 - efsFileSystemIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (efsFileSystemIdFields.length >= 2) {
                                                efsFileSystemIdRemove(index);
                                                    
                                                efsFileSystemIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setEfsFileSystemIdInputValues((prev) => {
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
                                        disabled={efsFileSystemIdFields.length === 1 || (index === 0 && efsFileSystemIdFields.length >= 2)}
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
                                if (efsFileSystemIdFields.length < 150) {
                                    efsFileSystemIdAppend({ key: '', value: '' });
                                    
                                    efsFileSystemIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEfsFileSystemIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={efsFileSystemIdFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="If omitted or set to '/', the root of the EFS volume is used, and the argument is ignored with authorization_config." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    efs_root_directory
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            efsRootDirectoryFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`efs_root_directory.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            efsRootDirectoryInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = efsRootDirectoryInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `efs_root_directory.${index}.key`, value: value || '', setter: setEfsRootDirectoryInputValues, ref: efsRootDirectoryInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === efsRootDirectoryLastIndex ? `Directory in the EFS file system to mount as the root inside the host. a maximum of 150 items is allowed. (up to ${150 - efsRootDirectoryInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (efsRootDirectoryFields.length >= 2) {
                                                efsRootDirectoryRemove(index);
                                                    
                                                efsRootDirectoryInputValuesRef.current.splice(index, 1);
                                                    
                                                setEfsRootDirectoryInputValues((prev) => {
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
                                        disabled={efsRootDirectoryFields.length === 1 || (index === 0 && efsRootDirectoryFields.length >= 2)}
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
                                if (efsRootDirectoryFields.length < 150) {
                                    efsRootDirectoryAppend({ key: '', value: '' });
                                    
                                    efsRootDirectoryInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEfsRootDirectoryInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={efsRootDirectoryFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Transit encryption is required with EFS IAM authorization; valid values are ENABLED or DISABLED, with DISABLED as the default." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    transit_encryption
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            transitEncryptionFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`transit_encryption.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            transitEncryptionInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = transitEncryptionInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `transit_encryption.${index}.key`, value: value || '', setter: setTransitEncryptionInputValues, ref: transitEncryptionInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === transitEncryptionLastIndex ? `Whether to enable encryption for EFS data in transit. a maximum of 150 items is allowed. (up to ${150 - transitEncryptionInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (transitEncryptionFields.length >= 2) {
                                                transitEncryptionRemove(index);
                                                    
                                                transitEncryptionInputValuesRef.current.splice(index, 1);
                                                    
                                                setTransitEncryptionInputValues((prev) => {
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
                                        disabled={transitEncryptionFields.length === 1 || (index === 0 && transitEncryptionFields.length >= 2)}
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
                                if (transitEncryptionFields.length < 150) {
                                    transitEncryptionAppend({ key: '', value: '' });
                                    
                                    transitEncryptionInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setTransitEncryptionInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={transitEncryptionFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="If you do not specify a transit encryption port, it will use the port selection strategy that the Amazon EFS mount helper uses." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    transit_encryption_port
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            transitEncryptionPortFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`transit_encryption_port.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            transitEncryptionPortInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = transitEncryptionPortInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `transit_encryption_port.${index}.key`, value: value || '', setter: setTransitEncryptionPortInputValues, ref: transitEncryptionPortInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === transitEncryptionPortLastIndex ? `Port to use for transit encryption. a maximum of 150 items is allowed. (up to ${150 - transitEncryptionPortInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (transitEncryptionPortFields.length >= 2) {
                                                transitEncryptionPortRemove(index);
                                                    
                                                transitEncryptionPortInputValuesRef.current.splice(index, 1);
                                                    
                                                setTransitEncryptionPortInputValues((prev) => {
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
                                        disabled={transitEncryptionPortFields.length === 1 || (index === 0 && transitEncryptionPortFields.length >= 2)}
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
                                if (transitEncryptionPortFields.length < 150) {
                                    transitEncryptionPortAppend({ key: '', value: '' });
                                    
                                    transitEncryptionPortInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setTransitEncryptionPortInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={transitEncryptionPortFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="If an access point is specified, the root directory is relative to it, and transit encryption is required." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    access_point_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            accessPointIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`access_point_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            accessPointIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = accessPointIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `access_point_id.${index}.key`, value: value || '', setter: setAccessPointIdInputValues, ref: accessPointIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === accessPointIdLastIndex ? `Access point ID to use. a maximum of 150 items is allowed. (up to ${150 - accessPointIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (accessPointIdFields.length >= 2) {
                                                accessPointIdRemove(index);
                                                    
                                                accessPointIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setAccessPointIdInputValues((prev) => {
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
                                        disabled={accessPointIdFields.length === 1 || (index === 0 && accessPointIdFields.length >= 2)}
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
                                if (accessPointIdFields.length < 150) {
                                    accessPointIdAppend({ key: '', value: '' });
                                    
                                    accessPointIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setAccessPointIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={accessPointIdFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="If enabled, transit encryption in EFSVolumeConfiguration is required; valid values are ENABLED or DISABLED (default: DISABLED)." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    iam
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            iamFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`iam.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            iamInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = iamInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `iam.${index}.key`, value: value || '', setter: setIamInputValues, ref: iamInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === iamLastIndex ? `Whether to use the ECS task IAM role when mounting the EFS file system. a maximum of 150 items is allowed. (up to ${150 - iamInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (iamFields.length >= 2) {
                                                iamRemove(index);
                                                    
                                                iamInputValuesRef.current.splice(index, 1);
                                                    
                                                setIamInputValues((prev) => {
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
                                        disabled={iamFields.length === 1 || (index === 0 && iamFields.length >= 2)}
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
                                if (iamFields.length < 150) {
                                    iamAppend({ key: '', value: '' });
                                    
                                    iamInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setIamInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={iamFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Identifies the specific FSx file system for the task volume." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    fsx_file_system_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                        
                        {
                            fsxFileSystemIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`fsx_file_system_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            fsxFileSystemIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = fsxFileSystemIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `fsx_file_system_id.${index}.key`, value: value || '', setter: setFsxFileSystemIdInputValues, ref: fsxFileSystemIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === fsxFileSystemIdLastIndex ? `The Amazon FSx for Windows File Server file system ID to use. a maximum of 150 items is allowed. (up to ${150 - fsxFileSystemIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (fsxFileSystemIdFields.length >= 2) {
                                                fsxFileSystemIdRemove(index);
                                                    
                                                fsxFileSystemIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setFsxFileSystemIdInputValues((prev) => {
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
                                        disabled={fsxFileSystemIdFields.length === 1 || (index === 0 && fsxFileSystemIdFields.length >= 2)}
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
                                if (fsxFileSystemIdFields.length < 150) {
                                    fsxFileSystemIdAppend({ key: '', value: '' });
                                    
                                    fsxFileSystemIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setFsxFileSystemIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={fsxFileSystemIdFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Specifies which FSx directory is mounted as the host root." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    fsx_root_directory
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            fsxRootDirectoryFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`fsx_root_directory.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            fsxRootDirectoryInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = fsxRootDirectoryInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `fsx_root_directory.${index}.key`, value: value || '', setter: setFsxRootDirectoryInputValues, ref: fsxRootDirectoryInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === fsxRootDirectoryLastIndex ? `The FSx directory to mount as the host root. a maximum of 150 items is allowed. (up to ${150 - fsxRootDirectoryInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (fsxRootDirectoryFields.length >= 2) {
                                                fsxRootDirectoryRemove(index);
                                                    
                                                fsxRootDirectoryInputValuesRef.current.splice(index, 1);
                                                    
                                                setFsxRootDirectoryInputValues((prev) => {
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
                                        disabled={fsxRootDirectoryFields.length === 1 || (index === 0 && fsxRootDirectoryFields.length >= 2)}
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
                                if (fsxRootDirectoryFields.length < 150) {
                                    fsxRootDirectoryAppend({ key: '', value: '' });
                                    
                                    fsxRootDirectoryInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setFsxRootDirectoryInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={fsxRootDirectoryFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Credentials can be provided via the ARN of a Secrets Manager secret or Parameter Store parameter." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    credentials_parameter
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            credentialsParameterFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`credentials_parameter.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            credentialsParameterInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = credentialsParameterInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `credentials_parameter.${index}.key`, value: value || '', setter: setCredentialsParameterInputValues, ref: credentialsParameterInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === credentialsParameterLastIndex ? `The authorization credential option to use. a maximum of 150 items is allowed. (up to ${150 - credentialsParameterInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (credentialsParameterFields.length >= 2) {
                                                credentialsParameterRemove(index);
                                                    
                                                credentialsParameterInputValuesRef.current.splice(index, 1);
                                                    
                                                setCredentialsParameterInputValues((prev) => {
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
                                        disabled={credentialsParameterFields.length === 1 || (index === 0 && credentialsParameterFields.length >= 2)}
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
                                if (credentialsParameterFields.length < 150) {
                                    credentialsParameterAppend({ key: '', value: '' });
                                    
                                    credentialsParameterInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setCredentialsParameterInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={credentialsParameterFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Specifies the AD domain used for authentication." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    domain
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            domainFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`domain.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            domainInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = domainInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `domain.${index}.key`, value: value || '', setter: setDomainInputValues, ref: domainInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === domainLastIndex ? `Fully qualified domain name from Managed AD or self-hosted AD on EC2. a maximum of 150 items is allowed. (up to ${150 - domainInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (domainFields.length >= 2) {
                                                domainRemove(index);
                                                    
                                                domainInputValuesRef.current.splice(index, 1);
                                                    
                                                setDomainInputValues((prev) => {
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
                                        disabled={domainFields.length === 1 || (index === 0 && domainFields.length >= 2)}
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
                                if (domainFields.length < 150) {
                                    domainAppend({ key: '', value: '' });
                                    
                                    domainInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setDomainInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={domainFields.length === 150}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                        >
                            Add
                        </Button>
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={advancedAccoIsOpen} onChange={() => setAdvancedAccoIsOpen((prev) => !prev)} ref={advancedAccoRef}>
                    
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

                        <Tooltip title="Default is false." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    skip_destroy
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='skip_destroy'
                            label='optional'
                            control={control}
                            helperText="Whether to retain the old revision when the resource is destroyed or replacement is necessary."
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

                        <Tooltip title="Default is false. Useful in the event the task definition is modified outside of this resource." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    track_latest
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='track_latest'
                            label='optional'
                            control={control}
                            helperText="Whether should track latest ACTIVE task definition on AWS or the one created with the resource stored in state."
                            type='switch'
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />
                    </AccordionDetails>
                </Accordion>

                {/*
                 
                    파라미터목록

                    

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

export default AwsEcsTaskDefinitionCreateForm;
