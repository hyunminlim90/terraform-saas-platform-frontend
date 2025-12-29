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

const AwsVpcCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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

            ...(location.pathname === '/aws/resource/create' && {vpc_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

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

            assign_generated_ipv6_cidr_block: false,
            cidr_block: '',
            ipv4_ipam_pool_id: '',
            ipv4_netmask_length: '',
            ipv6_cidr_block: '',
            ipv6_ipam_pool_id: '',
            ipv6_netmask_length: '',
            region: '',
            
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

            {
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
                            {/* {{__아코디언명__}} Settings */}
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            {/* <li>{{__파라미터명__}}</li> */}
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

export default AwsVpcCreateForm;
