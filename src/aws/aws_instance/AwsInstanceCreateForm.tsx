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

const AwsInstanceCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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

    const [baseAccoIsOpen, setBaseAccoIsOpen]       = React.useState<boolean>(false);
    const [networkAccoIsOpen, setNetworkAccoIsOpen] = React.useState<boolean>(false);
    const [storageAccoIsOpen, setStorageAccoIsOpen] = React.useState<boolean>(false);
    const [advancedAccoIsOpen, setAdvancedAccoIsOpen] = React.useState<boolean>(false);

    {/** Accordion Dom Ref */}

    const baseAccoRef     = React.useRef<HTMLDivElement>(null);
    const networkAccoRef  = React.useRef<HTMLDivElement>(null);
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

            ...(location.pathname === '/aws/resource/create' && {instance_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            ebs_delete_on_termination: filterKeepEmpty(serializeKeyParams(formData?.ebs_delete_on_termination)),
            ebs_device_name: isDuplicateMode || ebsDeviceNameSwitchValues ?
                filterKeepEmpty(serializeKeyParams(formData?.ebs_device_name)) : [],
            ebs_encrypted: filterKeepEmpty(serializeKeyParams(formData?.ebs_encrypted)),
            ebs_iops: filterKeepEmpty(serializeKeyParams(formData?.ebs_iops)),
            ebs_kms_key_id: filterKeepEmpty(serializeKeyParams(formData?.ebs_kms_key_id)),
            snapshot_id: filterKeepEmpty(serializeKeyParams(formData?.snapshot_id)),
            ebs_tags: isDuplicateMode || ebsTagsSwitchValues ?
                filterParams(serializeKeyValueParams(formData?.ebs_tags, 'customIdArrayObjects')) : [],
            ebs_throughput: filterKeepEmpty(serializeKeyParams(formData?.ebs_throughput)),
            ebs_volume_size: filterKeepEmpty(serializeKeyParams(formData?.ebs_volume_size)),
            ebs_volume_type: filterKeepEmpty(serializeKeyParams(formData?.ebs_volume_type)),

            ephemeral_device_name: isDuplicateMode || ephemeralDeviceNameSwitchValues ?
                filterKeepEmpty(serializeKeyParams(formData?.ephemeral_device_name)) : [],
            no_device: filterKeepEmpty(serializeKeyParams(formData?.no_device)),
            virtual_name: filterKeepEmpty(serializeKeyParams(formData?.virtual_name)),

            ipv6_addresses: filterParams(serializeKeyParams(formData?.ipv6_addresses)),

            eni_delete_on_termination: filterKeepEmpty(serializeKeyParams(formData?.eni_delete_on_termination)),
            device_index: isDuplicateMode || deviceIndexSwitchValues ?
                filterKeepEmpty(serializeKeyParams(formData?.device_index)) : [],
            network_card_index: filterKeepEmpty(serializeKeyParams(formData?.network_card_index)),
            network_interface_id: isDuplicateMode || networkInterfaceIdSwitchValues ?
                filterKeepEmpty(serializeKeyParams(formData?.network_interface_id)) : [],

            root_tags: isDuplicateMode || rootTagsSwitchValues ?
                serializeArrayToParams(formData?.root_tags) : {},
            secondary_private_ips: filterParams(serializeKeyParams(formData?.secondary_private_ips)),
            security_groups: filterParams(serializeKeyParams(formData?.security_groups)),
            volume_tags: isDuplicateMode || volumeTagsSwitchValues ?
                serializeArrayToParams(formData?.volume_tags) : {},
            vpc_security_group_ids: filterParams(serializeKeyParams(formData?.vpc_security_group_ids)),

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
          
        return {
            ...formData,

            /** Transform into {...}[] format, validate whether the parameter for switchValues is empty, and assign an appropriate value to switchValues. */

            ebs_delete_on_termination: parseKeyValueParams(formData?.ebs_delete_on_termination),
            ebs_device_name: parseKeyValueParams(formData?.ebs_device_name),
            ebs_device_name_for_trigger: safeArray(formData?.ebs_device_name).some((value: any) => isMeaningfulValue(value)),
            ebs_encrypted: parseKeyValueParams(formData?.ebs_encrypted),
            ebs_iops: parseKeyValueParams(formData?.ebs_iops),
            ebs_kms_key_id: parseKeyValueParams(formData?.ebs_kms_key_id),
            snapshot_id: parseKeyValueParams(formData?.snapshot_id),
            ebs_tags_count: parseKeyValueParams(formData?.ebs_tags, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            ebs_tags: parseKeyValueParams(formData?.ebs_tags, 'customIdArrayObjects'),
            ebs_tags_for_trigger: safeArray(formData?.ebs_tags).some((value: any) => isMeaningfulValue(value)),
            ebs_throughput: parseKeyValueParams(formData?.ebs_throughput),
            ebs_volume_size: parseKeyValueParams(formData?.ebs_volume_size),
            ebs_volume_type: parseKeyValueParams(formData?.ebs_volume_type),
            ephemeral_device_name: parseKeyValueParams(formData?.ephemeral_device_name),
            ephemeral_device_name_for_trigger: safeArray(formData?.ephemeral_device_name).some((value: any) => isMeaningfulValue(value)),
            no_device: parseKeyValueParams(formData?.no_device),
            virtual_name: parseKeyValueParams(formData?.virtual_name),
            ipv6_addresses: parseKeyValueParams(formData?.ipv6_addresses),
            eni_delete_on_termination: parseKeyValueParams(formData?.eni_delete_on_termination),
            device_index: parseKeyValueParams(formData?.device_index),
            device_index_for_trigger: safeArray(formData?.device_index).some((value: any) => isMeaningfulValue(value)),
            network_card_index: parseKeyValueParams(formData?.network_card_index),
            network_interface_id: parseKeyValueParams(formData?.network_interface_id),
            network_interface_id_for_trigger: safeArray(formData?.network_interface_id).some((value: any) => isMeaningfulValue(value)),
            root_tags: parseObjectToParams(formData?.root_tags),
            root_tags_for_trigger: safeArray(formData?.root_tags).some((value: any) => isMeaningfulValue(value)),
            secondary_private_ips: parseKeyValueParams(formData?.secondary_private_ips),
            security_groups: parseKeyValueParams(formData?.security_groups),
            volume_tags: parseObjectToParams(formData?.volume_tags),
            volume_tags_for_trigger: safeArray(formData?.volume_tags).some((value: any) => isMeaningfulValue(value)),
            vpc_security_group_ids: parseKeyValueParams(formData?.vpc_security_group_ids),

            /** Convert to boolean value (due to a library issue) */

            associate_public_ip_address: parseBoolean(formData.associate_public_ip_address),
            disable_api_stop: parseBoolean(formData.disable_api_stop),
            disable_api_termination: parseBoolean(formData.disable_api_termination),
            ebs_optimized: parseBoolean(formData.ebs_optimized),
            enable_primary_ipv6: parseBoolean(formData.enable_primary_ipv6),
            enabled: parseBoolean(formData.enabled),
            get_password_data: parseBoolean(formData.get_password_data),
            hibernation: parseBoolean(formData.hibernation),
            monitoring: parseBoolean(formData.monitoring),
            enable_resource_name_dns_a_record: parseBoolean(formData.enable_resource_name_dns_a_record),
            enable_resource_name_dns_aaaa_record: parseBoolean(formData.enable_resource_name_dns_aaaa_record),
            root_delete_on_termination: parseBoolean(formData.root_delete_on_termination),
            root_encrypted: parseBoolean(formData.root_encrypted),
            source_dest_check: parseBoolean(formData.source_dest_check),
            user_data_replace_on_change: parseBoolean(formData.user_data_replace_on_change),

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: safeArray(formData?.tags).some((value: any) => isMeaningfulValue(value))
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {

            /** Accepted types include: string, boolean, list, and object */

            ami: '',
            associate_public_ip_address: false,
            availability_zone: '',
            capacity_reservation_preference: '',
            capacity_reservation_id: '',
            capacity_reservation_resource_group_arn: '',
            amd_sev_snp: '',
            core_count: '',
            threads_per_core: '',
            cpu_credits: '',
            disable_api_stop: false,
            disable_api_termination: false,
            ebs_delete_on_termination: [''],
            ebs_device_name: [''],
            ebs_encrypted: [''],
            ebs_iops: [''],
            ebs_kms_key_id: [''],
            snapshot_id: [''],
            ebs_tags: [''],
            ebs_throughput: [''],
            ebs_volume_size: [''],
            ebs_volume_type: [''],
            ebs_optimized: false,
            enable_primary_ipv6: false,
            enabled: false,
            ephemeral_device_name: [''],
            no_device: [''],
            virtual_name: [''],
            get_password_data: false,
            hibernation: false,
            host_id: '',
            host_resource_group_arn: '',
            iam_instance_profile: '',
            instance_initiated_shutdown_behavior: '',
            market_type: '',
            instance_interruption_behavior: '',
            max_price: '',
            spot_instance_type: '',
            valid_until: '',
            instance_type: '',
            ipv6_address_count: '',
            ipv6_addresses: [''],
            key_name: '',
            lt_id: '',
            lt_name: '',
            lt_version: '',
            auto_recovery: '',
            http_endpoint: '',
            http_protocol_ipv6: '',
            http_put_response_hop_limit: '',
            http_tokens: '',
            instance_metadata_tags: '',
            monitoring: false,
            eni_delete_on_termination: [''],
            device_index: [''],
            network_card_index: [''],
            network_interface_id: [''],
            placement_group: '',
            placement_partition_number: '',
            enable_resource_name_dns_a_record: false,
            enable_resource_name_dns_aaaa_record: false,
            hostname_type: '',
            private_ip: '',
            root_delete_on_termination: false,
            root_encrypted: false,
            root_iops: '',
            root_kms_key_id: '',
            root_throughput: '',
            root_volume_size: '',
            root_volume_type: '',
            root_tags: {'': ''},
            secondary_private_ips: [''],
            security_groups: [''],
            source_dest_check: false,
            subnet_id: '',
            tenancy: '',
            user_data: '',
            user_data_replace_on_change: false,
            volume_tags: {'': ''},
            vpc_security_group_ids: [''],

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
        fields: ebsDeleteOnTerminationFields,
        append: ebsDeleteOnTerminationAppend,
        remove: ebsDeleteOnTerminationRemove
    } = useFieldArray({
        control,
        name: 'ebs_delete_on_termination'
    });

    const ebsDeleteOnTerminationLastIndex      = ebsDeleteOnTerminationFields.length - 1;
    const ebsDeleteOnTerminationInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_delete_on_termination || [{ key: '', value: '' }]);
    const [ebsDeleteOnTerminationInputValues, setEbsDeleteOnTerminationInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_delete_on_termination || [{ key: '', value: '' }]);

    const { 
        fields: ebsDeviceNameFields,
        append: ebsDeviceNameAppend,
        remove: ebsDeviceNameRemove
    } = useFieldArray({
        control,
        name: 'ebs_device_name'
    });
        
    const ebsDeviceNameLastIndex      = ebsDeviceNameFields.length - 1;
    const ebsDeviceNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_device_name || [{ key: '', value: '' }]);
    const [ebsDeviceNameInputValues, setEbsDeviceNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_device_name || [{ key: '', value: '' }]);
    const [ebsDeviceNameSwitchValues, setEbsDeviceNameSwitchValues] = React.useState<boolean>(defaultFormValues?.ebs_device_name_for_trigger || false);

    const ebsDeviceNameConditionalFields = (formData: any) => {
        return ebsDeviceNameSwitchValues ? 
            [
                ...formData.ebs_device_name.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `ebs_device_name.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
                }))
            ]
            :
            []
    }

    const { 
        fields: ebsEncryptedFields,
        append: ebsEncryptedAppend,
        remove: ebsEncryptedRemove
    } = useFieldArray({
        control,
        name: 'ebs_encrypted'
    });

    const ebsEncryptedLastIndex      = ebsEncryptedFields.length - 1;
    const ebsEncryptedInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_encrypted || [{ key: '', value: '' }]);
    const [ebsEncryptedInputValues, setEbsEncryptedInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_encrypted || [{ key: '', value: '' }]);

    const { 
        fields: ebsIopsFields,
        append: ebsIopsAppend,
        remove: ebsIopsRemove
    } = useFieldArray({
        control,
        name: 'ebs_iops'
    });

    const ebsIopsLastIndex      = ebsIopsFields.length - 1;
    const ebsIopsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_iops || [{ key: '', value: '' }]);
    const [ebsIopsInputValues, setEbsIopsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_iops || [{ key: '', value: '' }]);

    const { 
        fields: ebsKmsKeyIdFields,
        append: ebsKmsKeyIdAppend,
        remove: ebsKmsKeyIdRemove
    } = useFieldArray({
        control,
        name: 'ebs_kms_key_id'
    });

    const ebsKmsKeyIdLastIndex      = ebsKmsKeyIdFields.length - 1;
    const ebsKmsKeyIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_kms_key_id || [{ key: '', value: '' }]);
    const [ebsKmsKeyIdInputValues, setEbsKmsKeyIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_kms_key_id || [{ key: '', value: '' }]);

    const { 
        fields: snapshotIdFields,
        append: snapshotIdAppend,
        remove: snapshotIdRemove
    } = useFieldArray({
        control,
        name: 'snapshot_id'
    });

    const snapshotIdLastIndex      = snapshotIdFields.length - 1;
    const snapshotIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.snapshot_id || [{ key: '', value: '' }]);
    const [snapshotIdInputValues, setSnapshotIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.snapshot_id || [{ key: '', value: '' }]);

    const { 
        fields: ebsTagsCountFields,
        append: ebsTagsCountAppend,
        remove: ebsTagsCountRemove
    } = useFieldArray({
        control,
        name: 'ebs_tags_count'
    });
        
    const {
        fields: ebsTagsFields,
        append: ebsTagsAppend,
        insert: ebsTagsInsert,
        remove: ebsTagsRemove
    } = useFieldArray<{
        ebs_tags: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'ebs_tags'>
    ({
        control,
        name: 'ebs_tags'
    });
        
    const ebsTagsFieldsWithOriginalIdx = ebsTagsFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const ebsTagsInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.ebs_tags || [{ customId: 0, key: '', value: '' }]);
    const [ebsTagsInputValues, setEbsTagsInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.ebs_tags || [{ customId: 0, key: '', value: '' }]);
    const [ebsTagsSwitchValues, setEbsTagsSwitchValues] = React.useState<boolean>(defaultFormValues?.ebs_tags_for_trigger || false);

    const ebsTagsConditionalFields = (formData: any) => {
        return ebsTagsSwitchValues ? 
            [
                ...formData.ebs_tags.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `ebs_tags.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setStorageAccoIsOpen
                }))
            ]
            :
            []
    }

    const { 
        fields: ebsThroughputFields,
        append: ebsThroughputAppend,
        remove: ebsThroughputRemove
    } = useFieldArray({
        control,
        name: 'ebs_throughput'
    });

    const ebsThroughputLastIndex      = ebsThroughputFields.length - 1;
    const ebsThroughputInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_throughput || [{ key: '', value: '' }]);
    const [ebsThroughputInputValues, setEbsThroughputInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_throughput || [{ key: '', value: '' }]);

    const { 
        fields: ebsVolumeSizeFields,
        append: ebsVolumeSizeAppend,
        remove: ebsVolumeSizeRemove
    } = useFieldArray({
        control,
        name: 'ebs_volume_size'
    });

    const ebsVolumeSizeLastIndex      = ebsVolumeSizeFields.length - 1;
    const ebsVolumeSizeInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_volume_size || [{ key: '', value: '' }]);
    const [ebsVolumeSizeInputValues, setEbsVolumeSizeInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_volume_size || [{ key: '', value: '' }]);

    const { 
        fields: ebsVolumeTypeFields,
        append: ebsVolumeTypeAppend,
        remove: ebsVolumeTypeRemove
    } = useFieldArray({
        control,
        name: 'ebs_volume_type'
    });

    const ebsVolumeTypeLastIndex      = ebsVolumeTypeFields.length - 1;
    const ebsVolumeTypeInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_volume_type || [{ key: '', value: '' }]);
    const [ebsVolumeTypeInputValues, setEbsVolumeTypeInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_volume_type || [{ key: '', value: '' }]);

    const { 
        fields: ephemeralDeviceNameFields,
        append: ephemeralDeviceNameAppend,
        remove: ephemeralDeviceNameRemove
    } = useFieldArray({
        control,
        name: 'ephemeral_device_name'
    });
        
    const ephemeralDeviceNameLastIndex      = ephemeralDeviceNameFields.length - 1;
    const ephemeralDeviceNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ephemeral_device_name || [{ key: '', value: '' }]);
    const [ephemeralDeviceNameInputValues, setEphemeralDeviceNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ephemeral_device_name || [{ key: '', value: '' }]);
    const [ephemeralDeviceNameSwitchValues, setEphemeralDeviceNameSwitchValues] = React.useState<boolean>(defaultFormValues?.ephemeral_device_name_for_trigger || false);

    const ephemeralDeviceNameConditionalFields = (formData: any) => {
        return ephemeralDeviceNameSwitchValues ? 
            [
                ...formData.ephemeral_device_name.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `ephemeral_device_name.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
                }))
            ]
            :
            []
    }

    const { 
        fields: noDeviceFields,
        append: noDeviceAppend,
        remove: noDeviceRemove
    } = useFieldArray({
        control,
        name: 'no_device'
    });

    const noDeviceLastIndex      = noDeviceFields.length - 1;
    const noDeviceInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.no_device || [{ key: '', value: '' }]);
    const [noDeviceInputValues, setNoDeviceInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.no_device || [{ key: '', value: '' }]);

    const { 
        fields: virtualNameFields,
        append: virtualNameAppend,
        remove: virtualNameRemove
    } = useFieldArray({
        control,
        name: 'virtual_name'
    });

    const virtualNameLastIndex      = virtualNameFields.length - 1;
    const virtualNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.virtual_name || [{ key: '', value: '' }]);
    const [virtualNameInputValues, setVirtualNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.virtual_name || [{ key: '', value: '' }]);

    const { 
        fields: ipv6AddressesFields,
        append: ipv6AddressesAppend,
        remove: ipv6AddressesRemove
    } = useFieldArray({
        control,
        name: 'ipv6_addresses'
    });

    const ipv6AddressesLastIndex      = ipv6AddressesFields.length - 1;
    const ipv6AddressesInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ipv6_addresses || [{ key: '', value: '' }]);
    const [ipv6AddressesInputValues, setIpv6AddressesInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ipv6_addresses || [{ key: '', value: '' }]);

    const { 
        fields: eniDeleteOnTerminationFields,
        append: eniDeleteOnTerminationAppend,
        remove: eniDeleteOnTerminationRemove
    } = useFieldArray({
        control,
        name: 'eni_delete_on_termination'
    });

    const eniDeleteOnTerminationLastIndex      = eniDeleteOnTerminationFields.length - 1;
    const eniDeleteOnTerminationInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.eni_delete_on_termination || [{ key: '', value: '' }]);
    const [eniDeleteOnTerminationInputValues, setEniDeleteOnTerminationInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.eni_delete_on_termination || [{ key: '', value: '' }]);

    const { 
        fields: deviceIndexFields,
        append: deviceIndexAppend,
        remove: deviceIndexRemove
    } = useFieldArray({
        control,
        name: 'device_index'
    });
        
    const deviceIndexLastIndex      = deviceIndexFields.length - 1;
    const deviceIndexInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.device_index || [{ key: '', value: '' }]);
    const [deviceIndexInputValues, setDeviceIndexInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.device_index || [{ key: '', value: '' }]);
    const [deviceIndexSwitchValues, setDeviceIndexSwitchValues] = React.useState<boolean>(defaultFormValues?.device_index_for_trigger || false);

    const deviceIndexConditionalFields = (formData: any) => {
        return deviceIndexSwitchValues ? 
            [
                ...formData.device_index.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `device_index.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
                }))
            ]
            :
            []
    }

    const { 
        fields: networkCardIndexFields,
        append: networkCardIndexAppend,
        remove: networkCardIndexRemove
    } = useFieldArray({
        control,
        name: 'network_card_index'
    });

    const networkCardIndexLastIndex      = networkCardIndexFields.length - 1;
    const networkCardIndexInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.network_card_index || [{ key: '', value: '' }]);
    const [networkCardIndexInputValues, setNetworkCardIndexInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.network_card_index || [{ key: '', value: '' }]);

    const { 
        fields: networkInterfaceIdFields,
        append: networkInterfaceIdAppend,
        remove: networkInterfaceIdRemove
    } = useFieldArray({
        control,
        name: 'network_interface_id'
    });
        
    const networkInterfaceIdLastIndex      = networkInterfaceIdFields.length - 1;
    const networkInterfaceIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.network_interface_id || [{ key: '', value: '' }]);
    const [networkInterfaceIdInputValues, setNetworkInterfaceIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.network_interface_id || [{ key: '', value: '' }]);
    const [networkInterfaceIdSwitchValues, setNetworkInterfaceIdSwitchValues] = React.useState<boolean>(defaultFormValues?.network_interface_id_for_trigger || false);

    const networkInterfaceIdConditionalFields = (formData: any) => {
        return networkInterfaceIdSwitchValues ? 
            [
                ...formData.network_interface_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `network_interface_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
                }))
            ]
            :
            []
    }

    const { 
        fields: rootTagsFields,
        append: rootTagsAppend,
        remove: rootTagsRemove
    } = useFieldArray({
        control,
        name: 'root_tags'
    });
       
    const rootTagsLastIndex                           = rootTagsFields.length - 1;
    const rootTagsInputValuesRef                      = React.useRef<{ key: string; value: string }[]>(defaultFormValues.root_tags || [{ key: '', value: '' }]);
    const [rootTagsInputValues, setRootTagsInputValues]   = React.useState<{ key: string; value: string }[]>(defaultFormValues.root_tags || [{ key: '', value: '' }]);
    const [rootTagsSwitchValues, setRootTagsSwitchValues] = React.useState<boolean>(defaultFormValues?.root_tags_for_trigger || false);
       
    const rootTagsConditionalFields = (formData: any) => {
        return rootTagsSwitchValues ? 
            [
                ...formData.root_tags.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `root_tags.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setStorageAccoIsOpen
                }))
            ]
            :
            []
    }

    const { 
        fields: secondaryPrivateIpsFields,
        append: secondaryPrivateIpsAppend,
        remove: secondaryPrivateIpsRemove
    } = useFieldArray({
        control,
        name: 'secondary_private_ips'
    });

    const secondaryPrivateIpsLastIndex      = secondaryPrivateIpsFields.length - 1;
    const secondaryPrivateIpsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.secondary_private_ips || [{ key: '', value: '' }]);
    const [secondaryPrivateIpsInputValues, setSecondaryPrivateIpsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.secondary_private_ips || [{ key: '', value: '' }]);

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
        fields: volumeTagsFields,
        append: volumeTagsAppend,
        remove: volumeTagsRemove
    } = useFieldArray({
        control,
        name: 'volume_tags'
    });
       
    const volumeTagsLastIndex                           = volumeTagsFields.length - 1;
    const volumeTagsInputValuesRef                      = React.useRef<{ key: string; value: string }[]>(defaultFormValues.volume_tags || [{ key: '', value: '' }]);
    const [volumeTagsInputValues, setVolumeTagsInputValues]   = React.useState<{ key: string; value: string }[]>(defaultFormValues.volume_tags || [{ key: '', value: '' }]);
    const [volumeTagsSwitchValues, setVolumeTagsSwitchValues] = React.useState<boolean>(defaultFormValues?.volume_tags_for_trigger || false);
       
    const volumeTagsConditionalFields = (formData: any) => {
        return volumeTagsSwitchValues ? 
            [
                ...formData.volume_tags.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `volume_tags.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setStorageAccoIsOpen
                }))
            ]
            :
            []
    }

    const { 
        fields: vpcSecurityGroupIdsFields,
        append: vpcSecurityGroupIdsAppend,
        remove: vpcSecurityGroupIdsRemove
    } = useFieldArray({
        control,
        name: 'vpc_security_group_ids'
    });

    const vpcSecurityGroupIdsLastIndex      = vpcSecurityGroupIdsFields.length - 1;
    const vpcSecurityGroupIdsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.vpc_security_group_ids || [{ key: '', value: '' }]);
    const [vpcSecurityGroupIdsInputValues, setVpcSecurityGroupIdsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.vpc_security_group_ids || [{ key: '', value: '' }]);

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

    const amiLaunchTemplateConditionalFields = (formData: any) => {

        if (formData.ami.trim() === '' && formData.lt_id.trim() === '' && formData.lt_name.trim() === '') {
            return [
                { field: '', name: 'ami', type: 'manual', message: 'One of ami, lt_id, or lt_name must be specified.', accoSetter: setBaseAccoIsOpen },
                { field: '', name: 'lt_id', type: 'manual', message: 'One of ami, lt_id, or lt_name must be specified.', accoSetter: setBaseAccoIsOpen },
                { field: '', name: 'lt_name', type: 'manual', message: 'One of ami, lt_id, or lt_name must be specified.', accoSetter: setBaseAccoIsOpen }
            ]
        }

        return [];
    }

    const instanceTypeLaunchTemplateConditionalFields = (formData: any) => {

        if (formData.instance_type.trim() === '' && formData.lt_id.trim() === '' && formData.lt_name.trim() === '') {
            return [
                { field: '', name: 'instance_type', type: 'manual', message: 'One of instance_type, lt_id, or lt_name must be specified.', accoSetter: setBaseAccoIsOpen },
                { field: '', name: 'lt_id', type: 'manual', message: 'One of instance_type, lt_id, or lt_name must be specified.', accoSetter: setBaseAccoIsOpen },
                { field: '', name: 'lt_name', type: 'manual', message: 'One of instance_type, lt_id, or lt_name must be specified.', accoSetter: setBaseAccoIsOpen }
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
                
            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                ...ebsDeviceNameConditionalFields(formData),
                ...ebsTagsConditionalFields(formData),
                ...ephemeralDeviceNameConditionalFields(formData),
                ...deviceIndexConditionalFields(formData),
                ...networkInterfaceIdConditionalFields(formData),
                ...rootTagsConditionalFields(formData),
                ...volumeTagsConditionalFields(formData),

                /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields */

                ...amiLaunchTemplateConditionalFields(formData),
                ...instanceTypeLaunchTemplateConditionalFields(formData),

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
                                    setNetworkAccoIsOpen(true);
                                    scrollTo(networkAccoRef);
                                }}
                            >
                                Network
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
                                    setNetworkAccoIsOpen(true);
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
                                    setNetworkAccoIsOpen(false);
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
                        title="Notice: EC2 Instance"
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

                        <Tooltip title="Specifying an AMI will override the AMI specified in the Launch Template." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ami
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='ami'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifying an AMI is required unless the Launch Template includes an AMI definition."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="If an instance type is specified in the Launch Template, setting instance_type will override the instance type specified in the Launch Template." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    instance_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='instance_type'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Instance type to use for the instance. Required unless launch_template is specified and the Launch Template specifies an instance type."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="The specified Key Pair allows secure SSH access to the instance, and the key must exist in the AWS region where the instance is launched." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    key_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='key_name'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Key name of the Key Pair to use for the instance; which can be managed using the aws_key_pair resource."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Specifying the launch template ID ensures the instance is created using the exact template version, providing consistency across deployments." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    lt_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='lt_id'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="ID of the launch template. Conflicts with name."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Using the launch template name lets Terraform reference the template without the ID, improving readability." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    lt_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='lt_name'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Name of the launch template. Conflicts with id."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="The default value is $Default." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    lt_version
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='lt_version'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Template version. Can be a specific version number, $Latest or $Default."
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

                <Accordion expanded={networkAccoIsOpen} onChange={() => setNetworkAccoIsOpen((prev) => !prev)} ref={networkAccoRef}>
                    
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Network Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="Specifying a private IP ensures consistent internal network addressing for the instance within the VPC." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    private_ip
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='private_ip'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Private IP address to associate with the instance in a VPC."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />
                        
                        <Tooltip title="Specifies the VPC subnet where the instance's primary network interface will be created." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    subnet_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='subnet_id'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="VPC Subnet ID to launch in."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="If not specified, a default Availability Zone is chosen by AWS." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    availability_zone
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='availability_zone'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Availability Zone in which to launch the instance."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="VPC only." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    vpc_security_group_ids
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            vpcSecurityGroupIdsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`vpc_security_group_ids.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            vpcSecurityGroupIdsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = vpcSecurityGroupIdsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `vpc_security_group_ids.${index}.key`, value: value || '', setter: setVpcSecurityGroupIdsInputValues, ref: vpcSecurityGroupIdsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === vpcSecurityGroupIdsLastIndex ? `List of security group IDs to associate with. a maximum of 20 items is allowed. (up to ${20 - vpcSecurityGroupIdsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (vpcSecurityGroupIdsFields.length >= 2) {
                                                vpcSecurityGroupIdsRemove(index);
                                                    
                                                vpcSecurityGroupIdsInputValuesRef.current.splice(index, 1);
                                                    
                                                setVpcSecurityGroupIdsInputValues((prev) => {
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
                                        disabled={vpcSecurityGroupIdsFields.length === 1 || (index === 0 && vpcSecurityGroupIdsFields.length >= 2)}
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
                                if (vpcSecurityGroupIdsFields.length < 20) {
                                    vpcSecurityGroupIdsAppend({ key: '', value: '' });
                                    
                                    vpcSecurityGroupIdsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setVpcSecurityGroupIdsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={vpcSecurityGroupIdsFields.length === 20}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="If not explicitly specified, the behavior is determined by the subnet's map_public_ip_on_launch setting." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    associate_public_ip_address
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='associate_public_ip_address'
                            label='optional'
                            control={control}
                            helperText="Whether to associate a public IP address with an instance within a VPC."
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

                        <Tooltip title="Once enabled, the primary IPv6 address cannot be changed, and disabling it requires recreating the instance." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    enable_primary_ipv6
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='enable_primary_ipv6'
                            label='optional'
                            control={control}
                            helperText="Whether to assign a primary IPv6 Global Unicast Address (GUA) to the instance when launched in a dual-stack or IPv6-only subnet."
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

                        <Tooltip title="Amazon EC2 chooses the IPv6 addresses from the range of your subnet." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ipv6_address_count
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='ipv6_address_count'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Number of IPv6 addresses to associate with the primary network interface."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 22,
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
                                    value: 22,
                                    message: 'The maximum value is 22.'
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

                        <Tooltip title="Each specified IPv6 address must fall within the subnet's allocated IPv6 range and be unique within the network interface." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ipv6_addresses
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            ipv6AddressesFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ipv6_addresses.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ipv6AddressesInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ipv6AddressesInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ipv6_addresses.${index}.key`, value: value || '', setter: setIpv6AddressesInputValues, ref: ipv6AddressesInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ipv6AddressesLastIndex ? `Assign IPv6 addresses from the subnet to the primary interface. a maximum of 55 items is allowed. (up to ${55 - ipv6AddressesInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ipv6AddressesFields.length >= 2) {
                                                ipv6AddressesRemove(index);
                                                    
                                                ipv6AddressesInputValuesRef.current.splice(index, 1);
                                                    
                                                setIpv6AddressesInputValues((prev) => {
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
                                        disabled={ipv6AddressesFields.length === 1 || (index === 0 && ipv6AddressesFields.length >= 2)}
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
                                if (ipv6AddressesFields.length < 55) {
                                    ipv6AddressesAppend({ key: '', value: '' });
                                    
                                    ipv6AddressesInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setIpv6AddressesInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ipv6AddressesFields.length === 55}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Limited by instance type." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    device_index

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />

                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_network_interface' to modify existing network interfaces.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new network interface. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='device_index_for_trigger'
                            label='Device index setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setDeviceIndexSwitchValues(e.target.checked);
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
                            deviceIndexSwitchValues ? (
                                <>
                                    {
                                        deviceIndexFields.map((field, index) => (
                                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                <ControlledTextField
                                                    name={`device_index.${index}.key`}
                                                    label='required'
                                                    control={control}
                                                    onChange={(e) => {
                                                        deviceIndexInputValuesRef.current[index].key = e.target.value;
                                                    }}
                                                    onBlur={() => {
                                                        const value = deviceIndexInputValuesRef.current[index].key;
                                
                                                        handleFieldCommit([
                                                            { index, name: `device_index.${index}.key`, value: value || '', setter: setDeviceIndexInputValues, ref: deviceIndexInputValuesRef }
                                                        ], setValue)
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === deviceIndexLastIndex ? `Integer index of the network interface attachment. A maximum of 55 items is allowed. (up to ${55 - deviceIndexInputValuesRef.current.length} more items can be added)` : undefined}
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
                                        
                                                        if (deviceIndexFields.length >= 2) {
                                                            deviceIndexRemove(index);
                                
                                                            deviceIndexInputValuesRef.current.splice(index, 1);
                                
                                                            setDeviceIndexInputValues((prev) => {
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
                                                    disabled={deviceIndexFields.length === 1 || (index === 0 && deviceIndexFields.length >= 2)}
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
                                            if (deviceIndexFields.length < 55) {
                                                deviceIndexAppend({ key: '', value: '' });
                                        
                                                deviceIndexInputValuesRef.current.push({ key: '', value: '' });
                                                    
                                                setDeviceIndexInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={deviceIndexFields.length === 55}
                                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                                    >
                                        Add
                                    </Button>
                                </>
                            )
                            : 
                            <><Box></Box></>
                        }

                        <Tooltip title="The specified network interface must exist in the same VPC and availability zone as the instance." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    network_interface_id

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />

                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_network_interface' to modify existing network interfaces.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new network interface. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='network_interface_id_for_trigger'
                            label='Network interface id setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setNetworkInterfaceIdSwitchValues(e.target.checked);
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
                            networkInterfaceIdSwitchValues ? (
                                <>
                                    {
                                        networkInterfaceIdFields.map((field, index) => (
                                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                <ControlledTextField
                                                    name={`network_interface_id.${index}.key`}
                                                    label='required'
                                                    control={control}
                                                    onChange={(e) => {
                                                        networkInterfaceIdInputValuesRef.current[index].key = e.target.value;
                                                    }}
                                                    onBlur={() => {
                                                        const value = networkInterfaceIdInputValuesRef.current[index].key;
                                
                                                        handleFieldCommit([
                                                            { index, name: `network_interface_id.${index}.key`, value: value || '', setter: setNetworkInterfaceIdInputValues, ref: networkInterfaceIdInputValuesRef }
                                                        ], setValue)
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === networkInterfaceIdLastIndex ? `ID of the network interface to attach. A maximum of 55 items is allowed. (up to ${55 - networkInterfaceIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                        
                                                        if (networkInterfaceIdFields.length >= 2) {
                                                            networkInterfaceIdRemove(index);
                                
                                                            networkInterfaceIdInputValuesRef.current.splice(index, 1);
                                
                                                            setNetworkInterfaceIdInputValues((prev) => {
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
                                                    disabled={networkInterfaceIdFields.length === 1 || (index === 0 && networkInterfaceIdFields.length >= 2)}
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
                                            if (networkInterfaceIdFields.length < 55) {
                                                networkInterfaceIdAppend({ key: '', value: '' });
                                        
                                                networkInterfaceIdInputValuesRef.current.push({ key: '', value: '' });
                                                    
                                                setNetworkInterfaceIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={networkInterfaceIdFields.length === 55}
                                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                                    >
                                        Add
                                    </Button>
                                </>
                            )
                            : 
                            <><Box></Box></>
                        }

                        <Tooltip title="Defaults to false. Valid value is false, only supported for new network interfaces at launch." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    eni_delete_on_termination

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />

                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_network_interface' to modify existing network interfaces.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new network interface. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        {
                            eniDeleteOnTerminationFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`eni_delete_on_termination.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            eniDeleteOnTerminationInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = eniDeleteOnTerminationInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `eni_delete_on_termination.${index}.key`, value: value || '', setter: setEniDeleteOnTerminationInputValues, ref: eniDeleteOnTerminationInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === eniDeleteOnTerminationLastIndex ? `Whether or not to delete the network interface on instance termination. a maximum of 55 items is allowed. (up to ${55 - eniDeleteOnTerminationInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (eniDeleteOnTerminationFields.length >= 2) {
                                                eniDeleteOnTerminationRemove(index);
                                                    
                                                eniDeleteOnTerminationInputValuesRef.current.splice(index, 1);
                                                    
                                                setEniDeleteOnTerminationInputValues((prev) => {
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
                                        disabled={eniDeleteOnTerminationFields.length === 1 || (index === 0 && eniDeleteOnTerminationFields.length >= 2)}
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
                                if (eniDeleteOnTerminationFields.length < 55) {
                                    eniDeleteOnTerminationAppend({ key: '', value: '' });
                                    
                                    eniDeleteOnTerminationInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEniDeleteOnTerminationInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={eniDeleteOnTerminationFields.length === 55}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="The default index is 0." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    network_card_index

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />

                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_network_interface' to modify existing network interfaces.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new network interface. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        {
                            networkCardIndexFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`network_card_index.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            networkCardIndexInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = networkCardIndexInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `network_card_index.${index}.key`, value: value || '', setter: setNetworkCardIndexInputValues, ref: networkCardIndexInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === networkCardIndexLastIndex ? `Integer index of the network card. Limited by instance type. a maximum of 55 items is allowed. (up to ${55 - networkCardIndexInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (networkCardIndexFields.length >= 2) {
                                                networkCardIndexRemove(index);
                                                    
                                                networkCardIndexInputValuesRef.current.splice(index, 1);
                                                    
                                                setNetworkCardIndexInputValues((prev) => {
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
                                        disabled={networkCardIndexFields.length === 1 || (index === 0 && networkCardIndexFields.length >= 2)}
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
                                if (networkCardIndexFields.length < 55) {
                                    networkCardIndexAppend({ key: '', value: '' });
                                    
                                    networkCardIndexInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setNetworkCardIndexInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={networkCardIndexFields.length === 55}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Can only be assigned to the primary network interface (eth0) created with the instance, not to a pre-existing one." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    secondary_private_ips
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            secondaryPrivateIpsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`secondary_private_ips.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            secondaryPrivateIpsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = secondaryPrivateIpsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `secondary_private_ips.${index}.key`, value: value || '', setter: setSecondaryPrivateIpsInputValues, ref: secondaryPrivateIpsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === secondaryPrivateIpsLastIndex ? `Secondary IPv4s for the instance's primary interface (eth0) in a VPC. a maximum of 50 items is allowed. (up to ${50 - secondaryPrivateIpsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (secondaryPrivateIpsFields.length >= 2) {
                                                secondaryPrivateIpsRemove(index);
                                                    
                                                secondaryPrivateIpsInputValuesRef.current.splice(index, 1);
                                                    
                                                setSecondaryPrivateIpsInputValues((prev) => {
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
                                        disabled={secondaryPrivateIpsFields.length === 1 || (index === 0 && secondaryPrivateIpsFields.length >= 2)}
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
                                if (secondaryPrivateIpsFields.length < 50) {
                                    secondaryPrivateIpsAppend({ key: '', value: '' });
                                    
                                    secondaryPrivateIpsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setSecondaryPrivateIpsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={secondaryPrivateIpsFields.length === 50}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="EC2-Classic and default VPC only." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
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
                                        helperText={index === securityGroupsLastIndex ? `List of security group names to associate with. a maximum of 10 items is allowed. (up to ${10 - securityGroupsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                if (securityGroupsFields.length < 10) {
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
                            disabled={securityGroupsFields.length === 10}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Used for NAT or VPNs. Defaults true." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    source_dest_check
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='source_dest_check'
                            label='optional'
                            control={control}
                            helperText="Controls if traffic is routed to the instance when the destination address does not match the instance."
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

                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={storageAccoIsOpen} onChange={() => setStorageAccoIsOpen((prev) => !prev)} ref={storageAccoRef}>
                    
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Storage Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>
                        
                        <Tooltip title="Defaults to true." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_delete_on_termination
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='root_delete_on_termination'
                            label='optional'
                            control={control}
                            helperText="Whether the volume should be destroyed on instance termination."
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

                        <Tooltip title="Must be configured to perform drift detection." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_encrypted
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='root_encrypted'
                            label='optional'
                            control={control}
                            helperText="Whether to enable volume encryption. Defaults to false."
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

                        <Tooltip title="Only valid for volume_type of io1, io2 or gp3." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_iops
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='root_iops'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Amount of provisioned IOPS."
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
                                    message: 'The maximum value is 300,000.'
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

                        <Tooltip title="Must be configured to perform drift detection." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_kms_key_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='root_kms_key_id'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Amazon Resource Name (ARN) of the KMS Key to use when encrypting the volume."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="This is only valid for volume_type of gp3." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_throughput
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='root_throughput'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Throughput to provision for a volume in mebibytes per second (MiB/s)."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 1200,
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
                                    value: 1200,
                                    message: 'The maximum value is 1,200.'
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

                        <Tooltip title="The root volume size must meet the AMI's minimum and AWS EBS type limits, with values beyond the maximum causing an error." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_volume_size
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='root_volume_size'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Size of the volume in gibibytes (GiB)."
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

                        <Tooltip title="Defaults to the volume type that the AMI uses." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_volume_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='root_volume_type'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Type of volume. Valid values include standard, gp2, gp3, io1, io2, sc1, or st1."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Key-value tags for managing the root volume, applied at creation." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_tags
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='root_tags_for_trigger'
                            label='Root tag setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setRootTagsSwitchValues(e.target.checked);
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
                            rootTagsSwitchValues ? (
                                <>
                                    {
                                        rootTagsFields.map((field, index) => (
                                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                <ControlledTextField
                                                    name={`root_tags.${index}.key`}
                                                    label='required'
                                                    control={control}
                                                    onChange={(e) => {
                                                        rootTagsInputValuesRef.current[index].key = e.target.value;
                                                    }}
                                                    onBlur={() => {
                                                        const value = rootTagsInputValuesRef.current[index].key;
                                
                                                        handleFieldCommit([
                                                            { index, name: `root_tags.${index}.key`, value: value || '', setter: setRootTagsInputValues, ref: rootTagsInputValuesRef }
                                                        ], setValue)
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === rootTagsLastIndex ? 'Map of tags to assign to the device.' : undefined}
                                                    idPrefix={formId.toString()}
                                                    sx={{
                                                        '& .MuiFormHelperText-root': {
                                                            marginTop: '10px',
                                                            fontSize: '0.65rem'
                                                        }
                                                    }}
                                                />
                                                <ControlledTextField
                                                    name={`root_tags.${index}.value`}
                                                    label='optional'
                                                    control={control}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === rootTagsLastIndex ? `(Up to ${50 - rootTagsInputValuesRef.current.length} can be added)` : undefined}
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
                                        
                                                        if (rootTagsFields.length >= 2) {
                                                            rootTagsRemove(index);
                                            
                                                            rootTagsInputValuesRef.current.splice(index, 1);
                                                
                                                            setRootTagsInputValues((prev) => {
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
                                                    disabled={rootTagsFields.length === 1 || (index === 0 && rootTagsFields.length >= 2)}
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
                                    
                                            const len = rootTagsFields.length;
                                    
                                            if (len <= 49) {
                                                rootTagsAppend({ key: '', value: '' });
                                    
                                                rootTagsInputValuesRef.current.push({ key: '', value: '' });
                                                
                                                setRootTagsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={rootTagsFields.length >= 50 }
                                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                                    >
                                        Add
                                    </Button>
                                </>
                            )
                            :
                            <Box></Box>
                        }

                        <Tooltip title="The valid values are true and false. Defaults to true." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_delete_on_termination

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                    
                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_ebs_volume' to modify existing volumes.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new volume. (ignore_changes registered)
                                        </Box>
                                    </Box>

                                </Box>
                            </Box>
                        </Tooltip>

                        {
                            ebsDeleteOnTerminationFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_delete_on_termination.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsDeleteOnTerminationInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsDeleteOnTerminationInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_delete_on_termination.${index}.key`, value: value || '', setter: setEbsDeleteOnTerminationInputValues, ref: ebsDeleteOnTerminationInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsDeleteOnTerminationLastIndex ? `Whether the volume should be destroyed on instance termination. a maximum of 32 items is allowed. (up to ${32 - ebsDeleteOnTerminationInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsDeleteOnTerminationFields.length >= 2) {
                                                ebsDeleteOnTerminationRemove(index);
                                                    
                                                ebsDeleteOnTerminationInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsDeleteOnTerminationInputValues((prev) => {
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
                                        disabled={ebsDeleteOnTerminationFields.length === 1 || (index === 0 && ebsDeleteOnTerminationFields.length >= 2)}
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
                                if (ebsDeleteOnTerminationFields.length < 32) {
                                    ebsDeleteOnTerminationAppend({ key: '', value: '' });
                                    
                                    ebsDeleteOnTerminationInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsDeleteOnTerminationInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsDeleteOnTerminationFields.length === 32}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Must be unique within the instance and may appear under a different name in the OS." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_device_name

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                    
                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_ebs_volume' to modify existing volumes.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new volume. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='ebs_device_name_for_trigger'
                            label='EBS device name setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setEbsDeviceNameSwitchValues(e.target.checked);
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
                            ebsDeviceNameSwitchValues ? (
                                <>
                                    {
                                        ebsDeviceNameFields.map((field, index) => (
                                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                <ControlledTextField
                                                    name={`ebs_device_name.${index}.key`}
                                                    label='required'
                                                    control={control}
                                                    onChange={(e) => {
                                                        ebsDeviceNameInputValuesRef.current[index].key = e.target.value;
                                                    }}
                                                    onBlur={() => {
                                                        const value = ebsDeviceNameInputValuesRef.current[index].key;
                                
                                                        handleFieldCommit([
                                                            { index, name: `ebs_device_name.${index}.key`, value: value || '', setter: setEbsDeviceNameInputValues, ref: ebsDeviceNameInputValuesRef }
                                                        ], setValue)
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === ebsDeviceNameLastIndex ? `Name of the device to mount. a maximum of 32 items is allowed. (up to ${32 - ebsDeviceNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                        
                                                        if (ebsDeviceNameFields.length >= 2) {
                                                            ebsDeviceNameRemove(index);
                                
                                                            ebsDeviceNameInputValuesRef.current.splice(index, 1);
                                
                                                            setEbsDeviceNameInputValues((prev) => {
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
                                                    disabled={ebsDeviceNameFields.length === 1 || (index === 0 && ebsDeviceNameFields.length >= 2)}
                                                    sx={{
                                                        marginTop: '10px',
                                                        whiteSpace: 'nowrap',
                                                        height: 'fit-content'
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
                                            if (ebsDeviceNameFields.length < 32) {
                                                ebsDeviceNameAppend({ key: '', value: '' });
                                        
                                                ebsDeviceNameInputValuesRef.current.push({ key: '', value: '' });
                                                    
                                                setEbsDeviceNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={ebsDeviceNameFields.length === 32}
                                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                                    >
                                        Add
                                    </Button>
                                </>
                            )
                            :
                            <><Box></Box></>
                        }

                        <Tooltip title="Must be configured to perform drift detection. Defaults to false." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_encrypted

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                    
                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_ebs_volume' to modify existing volumes.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new volume. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        {
                            ebsEncryptedFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_encrypted.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsEncryptedInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsEncryptedInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_encrypted.${index}.key`, value: value || '', setter: setEbsEncryptedInputValues, ref: ebsEncryptedInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsEncryptedLastIndex ? `Enables EBS encryption on the volume. Cannot be used with snapshot_id. a maximum of 32 items is allowed. (up to ${32 - ebsEncryptedInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsEncryptedFields.length >= 2) {
                                                ebsEncryptedRemove(index);
                                                    
                                                ebsEncryptedInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsEncryptedInputValues((prev) => {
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
                                        disabled={ebsEncryptedFields.length === 1 || (index === 0 && ebsEncryptedFields.length >= 2)}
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
                                if (ebsEncryptedFields.length < 32) {
                                    ebsEncryptedAppend({ key: '', value: '' });
                                    
                                    ebsEncryptedInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsEncryptedInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsEncryptedFields.length === 32}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Ensures consistent performance by allocating a predetermined number of IOPS." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_iops

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                    
                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_ebs_volume' to modify existing volumes.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new volume. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        {
                            ebsIopsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_iops.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsIopsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsIopsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_iops.${index}.key`, value: value || '', setter: setEbsIopsInputValues, ref: ebsIopsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsIopsLastIndex ? `Amount of provisioned IOPS. Only valid for volume_type of io1, io2 or gp3. a maximum of 32 items is allowed. (up to ${32 - ebsIopsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsIopsFields.length >= 2) {
                                                ebsIopsRemove(index);
                                                    
                                                ebsIopsInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsIopsInputValues((prev) => {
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
                                        disabled={ebsIopsFields.length === 1 || (index === 0 && ebsIopsFields.length >= 2)}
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
                                if (ebsIopsFields.length < 32) {
                                    ebsIopsAppend({ key: '', value: '' });
                                    
                                    ebsIopsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsIopsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsIopsFields.length === 32}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Must be configured to perform drift detection." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_kms_key_id

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                    
                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_ebs_volume' to modify existing volumes.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new volume. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        {
                            ebsKmsKeyIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_kms_key_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsKmsKeyIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsKmsKeyIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_kms_key_id.${index}.key`, value: value || '', setter: setEbsKmsKeyIdInputValues, ref: ebsKmsKeyIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsKmsKeyIdLastIndex ? `Amazon Resource Name of the KMS Key to use when encrypting the volume. a maximum of 32 items is allowed. (up to ${32 - ebsKmsKeyIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsKmsKeyIdFields.length >= 2) {
                                                ebsKmsKeyIdRemove(index);
                                                    
                                                ebsKmsKeyIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsKmsKeyIdInputValues((prev) => {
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
                                        disabled={ebsKmsKeyIdFields.length === 1 || (index === 0 && ebsKmsKeyIdFields.length >= 2)}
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
                                if (ebsKmsKeyIdFields.length < 32) {
                                    ebsKmsKeyIdAppend({ key: '', value: '' });
                                    
                                    ebsKmsKeyIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsKmsKeyIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsKmsKeyIdFields.length === 32}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Specifies the ID of the EBS snapshot from which the volume will be created and mounted." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    snapshot_id

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                    
                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_ebs_volume' to modify existing volumes.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new volume. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        {
                            snapshotIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`snapshot_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            snapshotIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = snapshotIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `snapshot_id.${index}.key`, value: value || '', setter: setSnapshotIdInputValues, ref: snapshotIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === snapshotIdLastIndex ? `Snapshot ID to mount. a maximum of 32 items is allowed. (up to ${32 - snapshotIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (snapshotIdFields.length >= 2) {
                                                snapshotIdRemove(index);
                                                    
                                                snapshotIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setSnapshotIdInputValues((prev) => {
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
                                        disabled={snapshotIdFields.length === 1 || (index === 0 && snapshotIdFields.length >= 2)}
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
                                if (snapshotIdFields.length < 32) {
                                    snapshotIdAppend({ key: '', value: '' });
                                    
                                    snapshotIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setSnapshotIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={snapshotIdFields.length === 32}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This is only valid for volume_type of gp3." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_throughput

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                    
                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_ebs_volume' to modify existing volumes.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new volume. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        {
                            ebsThroughputFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_throughput.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsThroughputInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsThroughputInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_throughput.${index}.key`, value: value || '', setter: setEbsThroughputInputValues, ref: ebsThroughputInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsThroughputLastIndex ? `Throughput to provision for a volume in mebibytes per second (MiB/s). a maximum of 32 items is allowed. (up to ${32 - ebsThroughputInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsThroughputFields.length >= 2) {
                                                ebsThroughputRemove(index);
                                                    
                                                ebsThroughputInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsThroughputInputValues((prev) => {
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
                                        disabled={ebsThroughputFields.length === 1 || (index === 0 && ebsThroughputFields.length >= 2)}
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
                                if (ebsThroughputFields.length < 32) {
                                    ebsThroughputAppend({ key: '', value: '' });
                                    
                                    ebsThroughputInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsThroughputInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsThroughputFields.length === 32}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="If not specified, it defaults to the size of the AMI's root volume." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_volume_size

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                    
                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_ebs_volume' to modify existing volumes.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new volume. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        {
                            ebsVolumeSizeFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_volume_size.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsVolumeSizeInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsVolumeSizeInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_volume_size.${index}.key`, value: value || '', setter: setEbsVolumeSizeInputValues, ref: ebsVolumeSizeInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsVolumeSizeLastIndex ? `Size of the volume in gibibytes (GiB). a maximum of 32 items is allowed. (up to ${32 - ebsVolumeSizeInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsVolumeSizeFields.length >= 2) {
                                                ebsVolumeSizeRemove(index);
                                                    
                                                ebsVolumeSizeInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsVolumeSizeInputValues((prev) => {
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
                                        disabled={ebsVolumeSizeFields.length === 1 || (index === 0 && ebsVolumeSizeFields.length >= 2)}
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
                                if (ebsVolumeSizeFields.length < 32) {
                                    ebsVolumeSizeAppend({ key: '', value: '' });
                                    
                                    ebsVolumeSizeInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsVolumeSizeInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsVolumeSizeFields.length === 32}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Type of volume. Defaults to gp2." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_volume_type

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                    
                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_ebs_volume' to modify existing volumes.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new volume. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        {
                            ebsVolumeTypeFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_volume_type.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsVolumeTypeInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsVolumeTypeInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_volume_type.${index}.key`, value: value || '', setter: setEbsVolumeTypeInputValues, ref: ebsVolumeTypeInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsVolumeTypeLastIndex ? `Valid values include standard, gp2, gp3, io1, io2, sc1, or st1. a maximum of 32 items is allowed. (up to ${32 - ebsVolumeTypeInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsVolumeTypeFields.length >= 2) {
                                                ebsVolumeTypeRemove(index);
                                                    
                                                ebsVolumeTypeInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsVolumeTypeInputValues((prev) => {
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
                                        disabled={ebsVolumeTypeFields.length === 1 || (index === 0 && ebsVolumeTypeFields.length >= 2)}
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
                                if (ebsVolumeTypeFields.length < 32) {
                                    ebsVolumeTypeAppend({ key: '', value: '' });
                                    
                                    ebsVolumeTypeInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsVolumeTypeInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsVolumeTypeFields.length === 32}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="To configure tags for the EBS volume, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_tags

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                    
                                    <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        <Box component="span" sx={{ color: 'red' }}>
                                            🔔 Use 'aws_ebs_volume' to modify existing volumes.
                                        </Box>{' '}
                                        <Box component="span" >
                                            Ignore this message when creating a new volume. (ignore_changes registered)
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='ebs_tags_for_trigger'
                            label='EBS tag setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setEbsTagsSwitchValues(e.target.checked);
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
                            ebsTagsSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                        
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>ebs_tags</span> entity</Typography>
                        
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (ebsTagsCountFields.length < 32) {
                                                    const newIndex = ebsTagsCountFields.length;
                            
                                                    const insertAt = ebsTagsFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : ebsTagsFields.length;
                            
                                                    ebsTagsInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    ebsTagsInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setEbsTagsInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    ebsTagsCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={ebsTagsCountFields.length === 32 }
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
                                        ebsTagsCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    <Tooltip title="These tags are applied directly to the created EBS volume resource." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                        <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                ebs_tags[{index}]
                                                            </Box>
                                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (ebsTagsCountFields.length >= 2) {
                                                                const currentValues = getValues('ebs_tags');
                                                                const targetEbsTagsIndexes = ebsTagsFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetEbsTagsIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetEbsTagsIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                ebsTagsInputValuesRef.current = updatedValues;
                                                                setEbsTagsInputValues([...updatedValues]);
                                                                for (let i = ebsTagsFields.length - 1; i >= 0; i--) { ebsTagsRemove(i); }
                                                                updatedValues.forEach((item) => { ebsTagsAppend(item); });
                                            
                                                                ebsTagsCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={ebsTagsCountFields.length === 1 || (index === 0 && ebsTagsCountFields.length >= 2)}
                                                        sx={{
                                                            whiteSpace: 'nowrap',
                                                            height: 'fit-content'
                                                        }}
                                                        >
                                                            <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                                
                                                {
                                                    ebsTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`ebs_tags.${innerField.originalIndex}.key`}
                                                                label={'required'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === ebsTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `Map of tags to assign to the device.` : undefined}
                                                                idPrefix={formId.toString()}
                                                                sx={{
                                                                    '& .MuiFormHelperText-root': {
                                                                        marginTop: '10px',
                                                                        fontSize: '0.65rem'
                                                                    }
                                                                }}
                                                            />
                                                            <ControlledTextField
                                                                name={`ebs_tags.${innerField.originalIndex}.value`}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === ebsTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `(Up to ${50 - ebsTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = ebsTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        ebsTagsRemove(target.originalIndex);
                                                                        ebsTagsInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setEbsTagsInputValues((prev) => {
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
                                                                disabled={ebsTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && ebsTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = ebsTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 50) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                ebsTagsFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    ebsTagsFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    ebsTagsFields.length;
                                                        
                                                            ebsTagsInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            ebsTagsInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setEbsTagsInputValues((prev) => {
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
                                                    disabled={ebsTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 50}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none' }}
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

                        <Tooltip title="Specifies the device name to attach the ephemeral block device on the instance." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ephemeral_device_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='ephemeral_device_name_for_trigger'
                            label='Ephemeral device name setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setEphemeralDeviceNameSwitchValues(e.target.checked);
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
                            ephemeralDeviceNameSwitchValues ? (
                                <>
                                    {
                                        ephemeralDeviceNameFields.map((field, index) => (
                                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                <ControlledTextField
                                                    name={`ephemeral_device_name.${index}.key`}
                                                    label='required'
                                                    control={control}
                                                    onChange={(e) => {
                                                        ephemeralDeviceNameInputValuesRef.current[index].key = e.target.value;
                                                    }}
                                                    onBlur={() => {
                                                        const value = ephemeralDeviceNameInputValuesRef.current[index].key;
                                
                                                        handleFieldCommit([
                                                            { index, name: `ephemeral_device_name.${index}.key`, value: value || '', setter: setEphemeralDeviceNameInputValues, ref: ephemeralDeviceNameInputValuesRef }
                                                        ], setValue)
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === ephemeralDeviceNameLastIndex ? `Name of the block device to mount on the instance. A maximum of 26 items is allowed. (up to ${26 - ephemeralDeviceNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                        
                                                        if (ephemeralDeviceNameFields.length >= 2) {
                                                            ephemeralDeviceNameRemove(index);
                                
                                                            ephemeralDeviceNameInputValuesRef.current.splice(index, 1);
                                
                                                            setEphemeralDeviceNameInputValues((prev) => {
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
                                                    disabled={ephemeralDeviceNameFields.length === 1 || (index === 0 && ephemeralDeviceNameFields.length >= 2)}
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
                                            if (ephemeralDeviceNameFields.length < 26) {
                                                ephemeralDeviceNameAppend({ key: '', value: '' });
                                        
                                                ephemeralDeviceNameInputValuesRef.current.push({ key: '', value: '' });
                                                    
                                                setEphemeralDeviceNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={ephemeralDeviceNameFields.length === 26}
                                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                                    >
                                        Add
                                    </Button>
                                </>
                            )
                            : 
                            <><Box></Box></>
                        }

                        <Tooltip title="Blocks the instance from exposing the specified AMI device." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    no_device
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            noDeviceFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`no_device.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            noDeviceInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = noDeviceInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `no_device.${index}.key`, value: value || '', setter: setNoDeviceInputValues, ref: noDeviceInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === noDeviceLastIndex ? `Suppresses the specified device included in the AMI's block device mapping. a maximum of 26 items is allowed. (up to ${26 - noDeviceInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (noDeviceFields.length >= 2) {
                                                noDeviceRemove(index);
                                                    
                                                noDeviceInputValuesRef.current.splice(index, 1);
                                                    
                                                setNoDeviceInputValues((prev) => {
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
                                        disabled={noDeviceFields.length === 1 || (index === 0 && noDeviceFields.length >= 2)}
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
                                if (noDeviceFields.length < 26) {
                                    noDeviceAppend({ key: '', value: '' });
                                    
                                    noDeviceInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setNoDeviceInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={noDeviceFields.length === 26}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Specifies the name for the ephemeral instance store device to attach." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    virtual_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        {
                            virtualNameFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`virtual_name.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            virtualNameInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = virtualNameInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `virtual_name.${index}.key`, value: value || '', setter: setVirtualNameInputValues, ref: virtualNameInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === virtualNameLastIndex ? `Instance Store Device Name (e.g., ephemeral0). a maximum of 26 items is allowed. (up to ${26 - virtualNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (virtualNameFields.length >= 2) {
                                                virtualNameRemove(index);
                                                    
                                                virtualNameInputValuesRef.current.splice(index, 1);
                                                    
                                                setVirtualNameInputValues((prev) => {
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
                                        disabled={virtualNameFields.length === 1 || (index === 0 && virtualNameFields.length >= 2)}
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
                                if (virtualNameFields.length < 26) {
                                    virtualNameAppend({ key: '', value: '' });
                                    
                                    virtualNameInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setVirtualNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={virtualNameFields.length === 26}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Tags are applied directly to the volume resources and persist independently of the instance lifecycle." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    volume_tags
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='volume_tags_for_trigger'
                            label='Volume tag setting'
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
                                    {
                                        volumeTagsFields.map((field, index) => (
                                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                <ControlledTextField
                                                    name={`volume_tags.${index}.key`}
                                                    label='required'
                                                    control={control}
                                                    onChange={(e) => {
                                                        volumeTagsInputValuesRef.current[index].key = e.target.value;
                                                    }}
                                                    onBlur={() => {
                                                        const value = volumeTagsInputValuesRef.current[index].key;
                                
                                                        handleFieldCommit([
                                                            { index, name: `volume_tags.${index}.key`, value: value || '', setter: setVolumeTagsInputValues, ref: volumeTagsInputValuesRef }
                                                        ], setValue)
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === volumeTagsLastIndex ? 'Tags to assign to root and EBS volumes at creation.' : undefined}
                                                    idPrefix={formId.toString()}
                                                    sx={{
                                                        '& .MuiFormHelperText-root': {
                                                            marginTop: '10px',
                                                            fontSize: '0.65rem'
                                                        }
                                                    }}
                                                />
                                                <ControlledTextField
                                                    name={`volume_tags.${index}.value`}
                                                    label='optional'
                                                    control={control}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === volumeTagsLastIndex ? `(Up to ${50 - volumeTagsInputValuesRef.current.length} can be added)` : undefined}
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
                                        
                                                        if (volumeTagsFields.length >= 2) {
                                                            volumeTagsRemove(index);
                                            
                                                            volumeTagsInputValuesRef.current.splice(index, 1);
                                                
                                                            setVolumeTagsInputValues((prev) => {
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
                                                    disabled={volumeTagsFields.length === 1 || (index === 0 && volumeTagsFields.length >= 2)}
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
                                    
                                            const len = volumeTagsFields.length;
                                    
                                            if (len <= 49) {
                                                volumeTagsAppend({ key: '', value: '' });
                                    
                                                volumeTagsInputValuesRef.current.push({ key: '', value: '' });
                                                
                                                setVolumeTagsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={volumeTagsFields.length >= 50 }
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

                <Accordion expanded={advancedAccoIsOpen} onChange={() => setAdvancedAccoIsOpen((prev) => !prev)} ref={advancedAccoRef}>
                    
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Advanced Settings</Typography>
                        </Box>
                    </AccordionSummary>
                    
                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>
                        
                        <Tooltip title="Can be 'open' or 'none'. (Default: 'open')." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    capacity_reservation_preference
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='capacity_reservation_preference'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Indicates the instance's Capacity Reservation preferences."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="If specified, the instance shall be launched within the designated Capacity Reservation." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    capacity_reservation_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='capacity_reservation_id'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="ID of the Capacity Reservation in which to run the instance."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="If specified, the instance will be launched within the Capacity Reservation resource group identified by the given ARN." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    capacity_reservation_resource_group_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='capacity_reservation_resource_group_arn'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="ARN of the Capacity Reservation resource group in which to run the instance."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Valid values are enabled and disabled." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    amd_sev_snp
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='amd_sev_snp'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Indicates whether to enable the instance for AMD SEV-SNP. AMD SEV-SNP is supported with M6a, R6a, and C6a instance types only."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="specifying this option for unsupported instance types will return an error from the EC2 API." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    core_count
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='core_count'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Sets the number of CPU cores for an instance. This option is only supported on creation of instance type that support CPU Options CPU Cores and Threads Per CPU Core Per Instance Type."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 1024,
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
                                    value: 1024,
                                    message: 'The maximum value is 1024.'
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

                        <Tooltip title="Defaults to 2 if not set." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    threads_per_core
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='threads_per_core'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="If set to 1, hyperthreading is disabled on the launched instance. has no effect unless core_count is also set."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 2,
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
                                    value: 2,
                                    message: 'The maximum value is 2.'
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

                        <Tooltip title="Valid values include standard or unlimited." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    cpu_credits
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='cpu_credits'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Credit option for CPU usage. T3 instances are launched as unlimited by default. T2 instances are launched as standard by default."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="It does not prevent instance termination." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    disable_api_stop
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='disable_api_stop'
                            label='optional'
                            control={control}
                            helperText="If true, enables EC2 Instance Stop Protection."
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

                        <Tooltip title="It does not prevent the instance from stopping." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    disable_api_termination
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='disable_api_termination'
                            label='optional'
                            control={control}
                            helperText="If true, enables EC2 Instance Termination Protection."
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

                        <Tooltip title="For instance types that are EBS-optimized by default, setting this parameter is unnecessary and disabling it has no effect." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_optimized
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='ebs_optimized'
                            label='optional'
                            control={control}
                            helperText="If true, the launched EC2 instance will be EBS-optimized."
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

                        <Tooltip title="Defaults to false." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    enabled
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='enabled'
                            label='optional'
                            control={control}
                            helperText="Whether Nitro Enclaves will be enabled on the instance."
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

                        <Tooltip title="The password data is exported to the password_data attribute." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    get_password_data
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='get_password_data'
                            label='optional'
                            control={control}
                            helperText="Useful for getting the administrator password for instances running Microsoft Windows."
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

                        <Tooltip title="Hibernation requires the root volume to be EBS and large enough to store the instance's RAM contents." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    hibernation
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='hibernation'
                            label='optional'
                            control={control}
                            helperText="If true, the launched EC2 instance will support hibernation."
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

                        <Tooltip title="Use when an instance is to be launched on a specific dedicated host." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    host_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='host_id'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="ID of a dedicated host that the instance will be assigned to."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="If you specify an ARN, omit the tenancy parameter or set it to host." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    host_resource_group_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='host_resource_group_arn'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="ARN of the host resource group in which to launch the instances."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Ensure your credentials have the correct permission to assign the instance profile according to the EC2 documentation, notably iam:PassRole." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    iam_instance_profile
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='iam_instance_profile'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="IAM Instance Profile to launch the instance with. Specified as the name of the Instance Profile."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Cannot be set on instance-store instances. See Shutdown Behavior for more information." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    instance_initiated_shutdown_behavior
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='instance_initiated_shutdown_behavior'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Shutdown behavior for the instance. Amazon defaults this to stop for EBS-backed instances and terminate for instance-store instances."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Defaults to spot. Required if spot_options is specified." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    market_type

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />

                                    <Box component="span" sx={{ color: 'red', fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        🔔 This can only be specified at creation. (ignore_changes registered)
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='market_type'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Type of market for the instance. Valid values are spot and capacity-block. "
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="The default is terminate." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    instance_interruption_behavior

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />

                                    <Box component="span" sx={{ color: 'red', fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        🔔 This can only be specified at creation. (ignore_changes registered)
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='instance_interruption_behavior'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="The behavior when a Spot Instance is interrupted. Valid values include hibernate, stop, terminate."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Specifying max_price allows you to limit the cost of a Spot Instance per hour, preventing charges above your set threshold." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    max_price

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />

                                    <Box component="span" sx={{ color: 'red', fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        🔔 This can only be specified at creation. (ignore_changes registered)
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='max_price'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="The maximum hourly price that you're willing to pay for a Spot Instance."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="The Spot Instance request type. The default is one-time." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    spot_instance_type

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />

                                    <Box component="span" sx={{ color: 'red', fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        🔔 This can only be specified at creation. (ignore_changes registered)
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='spot_instance_type'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Valid values include one-time, persistent. Persistent Spot Instance requests are only supported when the instance interruption behavior is either hibernate or stop."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Supported only for persistent requests." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    valid_until

                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />

                                    <Box component="span" sx={{ color: 'red', fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                        🔔 This can only be specified at creation. (ignore_changes registered)
                                    </Box>
                                </Box>
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='valid_until'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="The end date of the request, in UTC format (YYYY-MM-DDTHH:MM:SSZ)."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Can be 'default' or 'disabled'." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    auto_recovery
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='auto_recovery'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Automatic recovery behavior of the Instance."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Defaults to enabled." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    http_endpoint
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='http_endpoint'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Whether the metadata service is available. Valid values include enabled or disabled."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Defaults to disabled." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    http_protocol_ipv6
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='http_protocol_ipv6'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Whether the IPv6 endpoint for the instance metadata service is enabled."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Valid values are integer from 1 to 64. Defaults to 1." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    http_put_response_hop_limit
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='http_put_response_hop_limit'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 64,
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
                                    value: 64,
                                    message: 'The maximum value is 64.'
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

                        <Tooltip title="Valid values include optional or required." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    http_tokens
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='http_tokens'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Whether or not the metadata service requires session tokens, also referred to as Instance Metadata Service Version 2 (IMDSv2)."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Valid values include enabled or disabled. Defaults to disabled." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    instance_metadata_tags
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='instance_metadata_tags'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Enables or disables access to instance tags from the instance metadata service."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Available since v0.6.0" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    monitoring
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='monitoring'
                            label='optional'
                            control={control}
                            helperText="If true, the launched EC2 instance will have detailed monitoring enabled."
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

                        <Tooltip title="The specified placement group must exist in the same region and support the chosen instance type." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    placement_group
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='placement_group'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Placement Group to start the instance in."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="Valid only if the aws_placement_group resource's strategy argument is set to 'partition'." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    placement_partition_number
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='placement_partition_number'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Number of the partition the instance is in."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 999,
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
                                    value: 999,
                                    message: 'The maximum value is 999.'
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

                        <Tooltip title="Enabling this returns the instance’s private IPv4 for DNS queries, aiding internal resolution." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    enable_resource_name_dns_a_record
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='enable_resource_name_dns_a_record'
                            label='optional'
                            control={control}
                            helperText="Indicates whether to respond to DNS queries for instance hostnames with DNS A records."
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

                        <Tooltip title="Enabling this returns the instance’s IPv6 address for DNS queries, supporting internal IPv6 resolution." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    enable_resource_name_dns_aaaa_record
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='enable_resource_name_dns_aaaa_record'
                            label='optional'
                            control={control}
                            helperText="Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records."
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

                        <Tooltip title="For IPv6 native subnets, an instance DNS name must be based on the instance ID. Valid values: ip-name and resource-name." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    hostname_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='hostname_type'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Type of hostname for Amazon EC2 instances. For IPv4 only subnets, an instance DNS name must be based on the instance IPv4 address."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="The host tenancy is not supported for the import-instance command. Valid values are default, dedicated, and host." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    tenancy
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='tenancy'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of dedicated runs on single-tenant hardware."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    marginBottom: '10px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        <Tooltip title="If the user_data_replace_on_change is set then updates to this field will trigger a destroy and recreate of the EC2 instance." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    user_data
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='user_data'
                            label='optional'
                            control={control}
                            multiline={true}
                            rows={10}
                            onKeyDown={(e) => {
                                if (e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="User data to provide when launching the instance. Updates to this field will trigger a stop/start of the EC2 instance by default."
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

                        <Tooltip title="Defaults to false if not set." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    user_data_replace_on_change
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='user_data_replace_on_change'
                            label='optional'
                            control={control}
                            helperText="When used in combination with user_data or user_data_base64 will trigger a destroy and recreate of the EC2 instance when set to true."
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

export default AwsInstanceCreateForm;
