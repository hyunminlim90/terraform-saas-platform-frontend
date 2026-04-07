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

const AwsInstanceCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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
    const [accessAccoIsOpen, setAccessAccoIsOpen] = React.useState<boolean>(false);
    const [networkAccoIsOpen, setNetworkAccoIsOpen] = React.useState<boolean>(false);
    const [securityAccoIsOpen, setSecurityAccoIsOpen] = React.useState<boolean>(false);
    const [computeAccoIsOpen, setComputeAccoIsOpen] = React.useState<boolean>(false);
    const [placementAccoIsOpen, setPlacementAccoIsOpen] = React.useState<boolean>(false);
    const [storageAccoIsOpen, setStorageAccoIsOpen] = React.useState<boolean>(false);
    const [advancedAccoIsOpen, setAdvancedAccoIsOpen] = React.useState<boolean>(false);

    {/** Accordion Dom Ref */}

    const baseAccoRef     = React.useRef<HTMLDivElement>(null);
    const accessAccoRef = React.useRef<HTMLDivElement>(null);
    const networkAccoRef = React.useRef<HTMLDivElement>(null);
    const securityAccoRef = React.useRef<HTMLDivElement>(null);
    const computeAccoRef = React.useRef<HTMLDivElement>(null);
    const placementAccoRef = React.useRef<HTMLDivElement>(null);
    const storageAccoRef = React.useRef<HTMLDivElement>(null);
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

            root_dev_tags: isDuplicateMode || rootDevTagsSwitchValues ?
                serializeArrayToParams(formData?.root_dev_tags) : {},
            volume_tags: isDuplicateMode || volumeTagsSwitchValues ?
                serializeArrayToParams(formData?.volume_tags) : {},
            ipv6_addresses: filterParams(serializeKeyParams(formData?.ipv6_addresses)),
            secondary_private_ips: filterParams(serializeKeyParams(formData?.secondary_private_ips)),
            vpc_security_group_ids: filterParams(serializeKeyParams(formData?.vpc_security_group_ids)),
            security_groups: filterParams(serializeKeyParams(formData?.security_groups)),
            ebs_dev_device_name: filterKeepEmpty(serializeKeyParams(formData?.ebs_dev_device_name)),
            ebs_dev_kms_key_id: filterKeepEmpty(serializeKeyParams(formData?.ebs_dev_kms_key_id)),
            ebs_dev_snapshot_id: filterKeepEmpty(serializeKeyParams(formData?.ebs_dev_snapshot_id)),
            ebs_dev_volume_type: filterKeepEmpty(serializeKeyParams(formData?.ebs_dev_volume_type)),
            eph_dev_device_name: filterKeepEmpty(serializeKeyParams(formData?.eph_dev_device_name)),
            virtual_name: filterKeepEmpty(serializeKeyParams(formData?.virtual_name)),
            secondary_subnet_id: filterKeepEmpty(serializeKeyParams(formData?.secondary_subnet_id)),
            interface_type: filterKeepEmpty(serializeKeyParams(formData?.interface_type)),
            ebs_dev_iops: filterKeepEmpty(serializeKeyParams(formData?.ebs_dev_iops)),
            ebs_dev_throughput: filterKeepEmpty(serializeKeyParams(formData?.ebs_dev_throughput)),
            ebs_dev_volume_size: filterKeepEmpty(serializeKeyParams(formData?.ebs_dev_volume_size)),
            network_card_index: filterKeepEmpty(serializeKeyParams(formData?.network_card_index)),
            device_index: filterKeepEmpty(serializeKeyParams(formData?.device_index)),
            private_ip_address_count: filterKeepEmpty(serializeKeyParams(formData?.private_ip_address_count)),
            ebs_dev_delete_on_termination: filterKeepEmpty(serializeKeyParams(formData?.ebs_dev_delete_on_termination)),
            ebs_dev_encrypted: filterKeepEmpty(serializeKeyParams(formData?.ebs_dev_encrypted)),
            no_device: filterKeepEmpty(serializeKeyParams(formData?.no_device)),
            sec_eni_delete_on_termination: filterKeepEmpty(serializeKeyParams(formData?.sec_eni_delete_on_termination)),
            ebs_dev_tags: isDuplicateMode || ebsDevTagsSwitchValues ?
                serializeKeyValueParams(formData?.ebs_dev_tags, 'customIdArrayObjects') : [],
            private_ip_addresses: isDuplicateMode || privateIpAddressesSwitchValues ?
                serializeKeyValueParams(formData?.private_ip_addresses, 'customIdArrayList') : [],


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

            root_dev_tags: parseObjectToParams(formData?.root_dev_tags),
            root_dev_tags_for_trigger: safeArray(formData?.root_dev_tags).some((value: any) => isMeaningfulValue(value)),
            volume_tags: parseObjectToParams(formData?.volume_tags),
            volume_tags_for_trigger: safeArray(formData?.volume_tags).some((value: any) => isMeaningfulValue(value)),
            ipv6_addresses: parseKeyValueParams(formData?.ipv6_addresses),
            secondary_private_ips: parseKeyValueParams(formData?.secondary_private_ips),
            vpc_security_group_ids: parseKeyValueParams(formData?.vpc_security_group_ids),
            security_groups: parseKeyValueParams(formData?.security_groups),
            ebs_dev_device_name: parseKeyValueParams(formData?.ebs_dev_device_name),
            ebs_dev_kms_key_id: parseKeyValueParams(formData?.ebs_dev_kms_key_id),
            ebs_dev_snapshot_id: parseKeyValueParams(formData?.ebs_dev_snapshot_id),
            ebs_dev_volume_type: parseKeyValueParams(formData?.ebs_dev_volume_type),
            eph_dev_device_name: parseKeyValueParams(formData?.eph_dev_device_name),
            virtual_name: parseKeyValueParams(formData?.virtual_name),
            secondary_subnet_id: parseKeyValueParams(formData?.secondary_subnet_id),
            interface_type: parseKeyValueParams(formData?.interface_type),
            ebs_dev_iops: parseKeyValueParams(formData?.ebs_dev_iops),
            ebs_dev_throughput: parseKeyValueParams(formData?.ebs_dev_throughput),
            ebs_dev_volume_size: parseKeyValueParams(formData?.ebs_dev_volume_size),
            network_card_index: parseKeyValueParams(formData?.network_card_index),
            device_index: parseKeyValueParams(formData?.device_index),
            private_ip_address_count: parseKeyValueParams(formData?.private_ip_address_count),
            ebs_dev_delete_on_termination: parseKeyValueParams(formData?.ebs_dev_delete_on_termination),
            ebs_dev_encrypted: parseKeyValueParams(formData?.ebs_dev_encrypted),
            no_device: parseKeyValueParams(formData?.no_device),
            sec_eni_delete_on_termination: parseKeyValueParams(formData?.sec_eni_delete_on_termination),
            ebs_dev_tags_count: parseKeyValueParams(formData?.ebs_dev_tags, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            ebs_dev_tags: parseKeyValueParams(formData?.ebs_dev_tags, 'customIdArrayObjects'),
            ebs_dev_tags_for_trigger: safeArray(formData?.ebs_dev_tags).some((value: any) => isMeaningfulValue(value)),
            private_ip_addresses_count: parseKeyValueParams(formData?.private_ip_addresses, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            private_ip_addresses: parseKeyValueParams(formData?.private_ip_addresses, 'customIdArrayList'),
            private_ip_addresses_for_trigger: safeArray(formData?.private_ip_addresses).some((value: any) => isMeaningfulValue(value)),

            /** Convert to boolean value (due to a library issue) */

            

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: safeArray(formData?.tags).some((value: any) => isMeaningfulValue(value))
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {

            /** Accepted types include: string, boolean, list, and object */

            ami: '',
            instance_type: '',
            availability_zone: '',
            subnet_id: '',
            private_ip: '',
            key_name: '',
            iam_instance_profile: '',
            tenancy: '',
            host_id: '',
            placement_group: '',
            placement_group_id: '',
            host_resource_group_arn: '',
            market_type: '',
            instance_interruption_behavior: '',
            max_price: '',
            spot_instance_type: '',
            valid_until: '',
            lt_id: '',
            lt_name: '',
            lt_version: '',
            network_interface_id: '',
            capacity_reservation_preference: '',
            capacity_reservation_id: '',
            capacity_reservation_resource_group_arn: '',
            amd_sev_snp: '',
            nested_virtualization: '',
            cpu_credits: '',
            auto_recovery: '',
            http_endpoint: '',
            http_protocol_ipv6: '',
            http_tokens: '',
            instance_metadata_tags: '',
            hostname_type: '',
            root_dev_kms_key_id: '',
            root_dev_volume_type: '',
            ipv6_address_count: '',
            placement_partition_number: '',
            core_count: '',
            threads_per_core: '',
            http_put_response_hop_limit: '',
            root_dev_iops: '',
            root_dev_throughput: '',
            root_dev_volume_size: '',
            user_data: '',
            associate_public_ip_address: false,
            disable_api_stop: false,
            disable_api_termination: false,
            ebs_optimized: false,
            force_destroy: false,
            get_password_data: false,
            hibernation: false,
            monitoring: false,
            source_dest_check: false,
            user_data_replace_on_change: false,
            enable_primary_ipv6: false,
            pri_eni_delete_on_termination: false,
            enabled: false,
            enable_resource_name_dns_aaaa_record: false,
            enable_resource_name_dns_a_record: false,
            root_dev_delete_on_termination: false,
            root_dev_encrypted: false,
            root_dev_tags: {'': ''},
            volume_tags: {'': ''},
            ipv6_addresses: [''],
            secondary_private_ips: [''],
            vpc_security_group_ids: [''],
            security_groups: [''],
            ebs_dev_device_name: [''],
            ebs_dev_kms_key_id: [''],
            ebs_dev_snapshot_id: [''],
            ebs_dev_volume_type: [''],
            eph_dev_device_name: [''],
            virtual_name: [''],
            secondary_subnet_id: [''],
            interface_type: [''],
            ebs_dev_iops: [''],
            ebs_dev_throughput: [''],
            ebs_dev_volume_size: [''],
            network_card_index: [''],
            device_index: [''],
            private_ip_address_count: [''],
            ebs_dev_delete_on_termination: [''],
            ebs_dev_encrypted: [''],
            no_device: [''],
            sec_eni_delete_on_termination: [''],
            ebs_dev_tags: [''],
            private_ip_addresses: [''],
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
        fields: rootDevTagsFields,
        append: rootDevTagsAppend,
        remove: rootDevTagsRemove
    } = useFieldArray({
        control,
        name: 'root_dev_tags'
    });
    
    const rootDevTagsLastIndex                           = rootDevTagsFields.length - 1;
    const rootDevTagsInputValuesRef                      = React.useRef<{ key: string; value: string }[]>(defaultFormValues.root_dev_tags || [{ key: '', value: '' }]);
    const [rootDevTagsInputValues, setRootDevTagsInputValues]   = React.useState<{ key: string; value: string }[]>(defaultFormValues.root_dev_tags || [{ key: '', value: '' }]);
    const [rootDevTagsSwitchValues, setRootDevTagsSwitchValues] = React.useState<boolean>(defaultFormValues?.root_dev_tags_for_trigger || false);
    
    // const rootDevTagsConditionalFields = (formData: any) => {
    //     return rootDevTagsSwitchValues ? 
    //         [
    //             ...formData.root_dev_tags.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `root_dev_tags.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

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
    
    // const volumeTagsConditionalFields = (formData: any) => {
    //     return volumeTagsSwitchValues ? 
    //         [
    //             ...formData.volume_tags.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `volume_tags.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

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

    // const ipv6AddressesConditionalFields = (formData: any) => {
    //     return ipv6AddressesSwitchValues ? 
    //         [
    //             ...formData.ipv6_addresses.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ipv6_addresses.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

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

    // const secondaryPrivateIpsConditionalFields = (formData: any) => {
    //     return secondaryPrivateIpsSwitchValues ? 
    //         [
    //             ...formData.secondary_private_ips.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `secondary_private_ips.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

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

    // const vpcSecurityGroupIdsConditionalFields = (formData: any) => {
    //     return vpcSecurityGroupIdsSwitchValues ? 
    //         [
    //             ...formData.vpc_security_group_ids.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `vpc_security_group_ids.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setSecurityAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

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

    // const securityGroupsConditionalFields = (formData: any) => {
    //     return securityGroupsSwitchValues ? 
    //         [
    //             ...formData.security_groups.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `security_groups.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setSecurityAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ebsDevDeviceNameFields,
        append: ebsDevDeviceNameAppend,
        remove: ebsDevDeviceNameRemove
    } = useFieldArray({
        control,
        name: 'ebs_dev_device_name'
    });
        
    const ebsDevDeviceNameLastIndex      = ebsDevDeviceNameFields.length - 1;
    const ebsDevDeviceNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_device_name || [{ key: '', value: '' }]);
    const [ebsDevDeviceNameInputValues, setEbsDevDeviceNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_device_name || [{ key: '', value: '' }]);

    // const ebsDevDeviceNameConditionalFields = (formData: any) => {
    //     return ebsDevDeviceNameSwitchValues ? 
    //         [
    //             ...formData.ebs_dev_device_name.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ebs_dev_device_name.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ebsDevKmsKeyIdFields,
        append: ebsDevKmsKeyIdAppend,
        remove: ebsDevKmsKeyIdRemove
    } = useFieldArray({
        control,
        name: 'ebs_dev_kms_key_id'
    });
        
    const ebsDevKmsKeyIdLastIndex      = ebsDevKmsKeyIdFields.length - 1;
    const ebsDevKmsKeyIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_kms_key_id || [{ key: '', value: '' }]);
    const [ebsDevKmsKeyIdInputValues, setEbsDevKmsKeyIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_kms_key_id || [{ key: '', value: '' }]);

    // const ebsDevKmsKeyIdConditionalFields = (formData: any) => {
    //     return ebsDevKmsKeyIdSwitchValues ? 
    //         [
    //             ...formData.ebs_dev_kms_key_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ebs_dev_kms_key_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ebsDevSnapshotIdFields,
        append: ebsDevSnapshotIdAppend,
        remove: ebsDevSnapshotIdRemove
    } = useFieldArray({
        control,
        name: 'ebs_dev_snapshot_id'
    });
        
    const ebsDevSnapshotIdLastIndex      = ebsDevSnapshotIdFields.length - 1;
    const ebsDevSnapshotIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_snapshot_id || [{ key: '', value: '' }]);
    const [ebsDevSnapshotIdInputValues, setEbsDevSnapshotIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_snapshot_id || [{ key: '', value: '' }]);

    // const ebsDevSnapshotIdConditionalFields = (formData: any) => {
    //     return ebsDevSnapshotIdSwitchValues ? 
    //         [
    //             ...formData.ebs_dev_snapshot_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ebs_dev_snapshot_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ebsDevVolumeTypeFields,
        append: ebsDevVolumeTypeAppend,
        remove: ebsDevVolumeTypeRemove
    } = useFieldArray({
        control,
        name: 'ebs_dev_volume_type'
    });
        
    const ebsDevVolumeTypeLastIndex      = ebsDevVolumeTypeFields.length - 1;
    const ebsDevVolumeTypeInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_volume_type || [{ key: '', value: '' }]);
    const [ebsDevVolumeTypeInputValues, setEbsDevVolumeTypeInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_volume_type || [{ key: '', value: '' }]);

    // const ebsDevVolumeTypeConditionalFields = (formData: any) => {
    //     return ebsDevVolumeTypeSwitchValues ? 
    //         [
    //             ...formData.ebs_dev_volume_type.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ebs_dev_volume_type.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ephDevDeviceNameFields,
        append: ephDevDeviceNameAppend,
        remove: ephDevDeviceNameRemove
    } = useFieldArray({
        control,
        name: 'eph_dev_device_name'
    });
        
    const ephDevDeviceNameLastIndex      = ephDevDeviceNameFields.length - 1;
    const ephDevDeviceNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.eph_dev_device_name || [{ key: '', value: '' }]);
    const [ephDevDeviceNameInputValues, setEphDevDeviceNameInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.eph_dev_device_name || [{ key: '', value: '' }]);

    // const ephDevDeviceNameConditionalFields = (formData: any) => {
    //     return ephDevDeviceNameSwitchValues ? 
    //         [
    //             ...formData.eph_dev_device_name.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `eph_dev_device_name.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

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

    // const virtualNameConditionalFields = (formData: any) => {
    //     return virtualNameSwitchValues ? 
    //         [
    //             ...formData.virtual_name.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `virtual_name.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: secondarySubnetIdFields,
        append: secondarySubnetIdAppend,
        remove: secondarySubnetIdRemove
    } = useFieldArray({
        control,
        name: 'secondary_subnet_id'
    });
        
    const secondarySubnetIdLastIndex      = secondarySubnetIdFields.length - 1;
    const secondarySubnetIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.secondary_subnet_id || [{ key: '', value: '' }]);
    const [secondarySubnetIdInputValues, setSecondarySubnetIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.secondary_subnet_id || [{ key: '', value: '' }]);

    // const secondarySubnetIdConditionalFields = (formData: any) => {
    //     return secondarySubnetIdSwitchValues ? 
    //         [
    //             ...formData.secondary_subnet_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `secondary_subnet_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: interfaceTypeFields,
        append: interfaceTypeAppend,
        remove: interfaceTypeRemove
    } = useFieldArray({
        control,
        name: 'interface_type'
    });
        
    const interfaceTypeLastIndex      = interfaceTypeFields.length - 1;
    const interfaceTypeInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.interface_type || [{ key: '', value: '' }]);
    const [interfaceTypeInputValues, setInterfaceTypeInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.interface_type || [{ key: '', value: '' }]);

    // const interfaceTypeConditionalFields = (formData: any) => {
    //     return interfaceTypeSwitchValues ? 
    //         [
    //             ...formData.interface_type.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `interface_type.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ebsDevIopsFields,
        append: ebsDevIopsAppend,
        remove: ebsDevIopsRemove
    } = useFieldArray({
        control,
        name: 'ebs_dev_iops'
    });
        
    const ebsDevIopsLastIndex      = ebsDevIopsFields.length - 1;
    const ebsDevIopsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_iops || [{ key: '', value: '' }]);
    const [ebsDevIopsInputValues, setEbsDevIopsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_iops || [{ key: '', value: '' }]);

    // const ebsDevIopsConditionalFields = (formData: any) => {
    //     return ebsDevIopsSwitchValues ? 
    //         [
    //             ...formData.ebs_dev_iops.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ebs_dev_iops.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ebsDevThroughputFields,
        append: ebsDevThroughputAppend,
        remove: ebsDevThroughputRemove
    } = useFieldArray({
        control,
        name: 'ebs_dev_throughput'
    });
        
    const ebsDevThroughputLastIndex      = ebsDevThroughputFields.length - 1;
    const ebsDevThroughputInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_throughput || [{ key: '', value: '' }]);
    const [ebsDevThroughputInputValues, setEbsDevThroughputInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_throughput || [{ key: '', value: '' }]);

    // const ebsDevThroughputConditionalFields = (formData: any) => {
    //     return ebsDevThroughputSwitchValues ? 
    //         [
    //             ...formData.ebs_dev_throughput.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ebs_dev_throughput.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ebsDevVolumeSizeFields,
        append: ebsDevVolumeSizeAppend,
        remove: ebsDevVolumeSizeRemove
    } = useFieldArray({
        control,
        name: 'ebs_dev_volume_size'
    });
        
    const ebsDevVolumeSizeLastIndex      = ebsDevVolumeSizeFields.length - 1;
    const ebsDevVolumeSizeInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_volume_size || [{ key: '', value: '' }]);
    const [ebsDevVolumeSizeInputValues, setEbsDevVolumeSizeInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_volume_size || [{ key: '', value: '' }]);

    // const ebsDevVolumeSizeConditionalFields = (formData: any) => {
    //     return ebsDevVolumeSizeSwitchValues ? 
    //         [
    //             ...formData.ebs_dev_volume_size.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ebs_dev_volume_size.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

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

    // const networkCardIndexConditionalFields = (formData: any) => {
    //     return networkCardIndexSwitchValues ? 
    //         [
    //             ...formData.network_card_index.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `network_card_index.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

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

    // const deviceIndexConditionalFields = (formData: any) => {
    //     return deviceIndexSwitchValues ? 
    //         [
    //             ...formData.device_index.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `device_index.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: privateIpAddressCountFields,
        append: privateIpAddressCountAppend,
        remove: privateIpAddressCountRemove
    } = useFieldArray({
        control,
        name: 'private_ip_address_count'
    });
        
    const privateIpAddressCountLastIndex      = privateIpAddressCountFields.length - 1;
    const privateIpAddressCountInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.private_ip_address_count || [{ key: '', value: '' }]);
    const [privateIpAddressCountInputValues, setPrivateIpAddressCountInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.private_ip_address_count || [{ key: '', value: '' }]);

    // const privateIpAddressCountConditionalFields = (formData: any) => {
    //     return privateIpAddressCountSwitchValues ? 
    //         [
    //             ...formData.private_ip_address_count.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `private_ip_address_count.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ebsDevDeleteOnTerminationFields,
        append: ebsDevDeleteOnTerminationAppend,
        remove: ebsDevDeleteOnTerminationRemove
    } = useFieldArray({
        control,
        name: 'ebs_dev_delete_on_termination'
    });
        
    const ebsDevDeleteOnTerminationLastIndex      = ebsDevDeleteOnTerminationFields.length - 1;
    const ebsDevDeleteOnTerminationInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_delete_on_termination || [{ key: '', value: '' }]);
    const [ebsDevDeleteOnTerminationInputValues, setEbsDevDeleteOnTerminationInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_delete_on_termination || [{ key: '', value: '' }]);

    // const ebsDevDeleteOnTerminationConditionalFields = (formData: any) => {
    //     return ebsDevDeleteOnTerminationSwitchValues ? 
    //         [
    //             ...formData.ebs_dev_delete_on_termination.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ebs_dev_delete_on_termination.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ebsDevEncryptedFields,
        append: ebsDevEncryptedAppend,
        remove: ebsDevEncryptedRemove
    } = useFieldArray({
        control,
        name: 'ebs_dev_encrypted'
    });
        
    const ebsDevEncryptedLastIndex      = ebsDevEncryptedFields.length - 1;
    const ebsDevEncryptedInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_encrypted || [{ key: '', value: '' }]);
    const [ebsDevEncryptedInputValues, setEbsDevEncryptedInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ebs_dev_encrypted || [{ key: '', value: '' }]);

    // const ebsDevEncryptedConditionalFields = (formData: any) => {
    //     return ebsDevEncryptedSwitchValues ? 
    //         [
    //             ...formData.ebs_dev_encrypted.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ebs_dev_encrypted.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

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

    // const noDeviceConditionalFields = (formData: any) => {
    //     return noDeviceSwitchValues ? 
    //         [
    //             ...formData.no_device.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `no_device.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: secEniDeleteOnTerminationFields,
        append: secEniDeleteOnTerminationAppend,
        remove: secEniDeleteOnTerminationRemove
    } = useFieldArray({
        control,
        name: 'sec_eni_delete_on_termination'
    });
        
    const secEniDeleteOnTerminationLastIndex      = secEniDeleteOnTerminationFields.length - 1;
    const secEniDeleteOnTerminationInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.sec_eni_delete_on_termination || [{ key: '', value: '' }]);
    const [secEniDeleteOnTerminationInputValues, setSecEniDeleteOnTerminationInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.sec_eni_delete_on_termination || [{ key: '', value: '' }]);

    // const secEniDeleteOnTerminationConditionalFields = (formData: any) => {
    //     return secEniDeleteOnTerminationSwitchValues ? 
    //         [
    //             ...formData.sec_eni_delete_on_termination.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `sec_eni_delete_on_termination.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setNetworkAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ebsDevTagsCountFields,
        append: ebsDevTagsCountAppend,
        remove: ebsDevTagsCountRemove
    } = useFieldArray({
        control,
        name: 'ebs_dev_tags_count'
    });
        
    const {
        fields: ebsDevTagsFields,
        append: ebsDevTagsAppend,
        insert: ebsDevTagsInsert,
        remove: ebsDevTagsRemove
    } = useFieldArray<{
        ebs_dev_tags: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'ebs_dev_tags'>
    ({
        control,
        name: 'ebs_dev_tags'
    });

    const ebsDevTagsFieldsWithOriginalIdx = ebsDevTagsFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const ebsDevTagsInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.ebs_dev_tags || [{ customId: 0, key: '', value: '' }]);
    const [ebsDevTagsInputValues, setEbsDevTagsInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.ebs_dev_tags || [{ customId: 0, key: '', value: '' }]);
    const [ebsDevTagsSwitchValues, setEbsDevTagsSwitchValues] = React.useState<boolean>(defaultFormValues?.ebs_dev_tags_for_trigger || false);

    // const ebsDevTagsConditionalFields = (formData: any) => {
    //     return ebsDevTagsSwitchValues ? 
    //         [
    //             ...formData.ebs_dev_tags.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ebs_dev_tags.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setStorageAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: privateIpAddressesCountFields,
        append: privateIpAddressesCountAppend,
        remove: privateIpAddressesCountRemove
    } = useFieldArray({
        control,
        name: 'private_ip_addresses_count'
    });
        
    const {
        fields: privateIpAddressesFields,
        append: privateIpAddressesAppend,
        insert: privateIpAddressesInsert,
        remove: privateIpAddressesRemove
    } = useFieldArray<{
        private_ip_addresses: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'private_ip_addresses'>
    ({
        control,
        name: 'private_ip_addresses'
    });
                            
    const privateIpAddressesFieldsWithOriginalIdx = privateIpAddressesFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const privateIpAddressesInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.private_ip_addresses || [{ customId: 0, key: '', value: '' }]);
    const [privateIpAddressesInputValues, setPrivateIpAddressesInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.private_ip_addresses || [{ customId: 0, key: '', value: '' }]);
    const [privateIpAddressesSwitchValues, setPrivateIpAddressesSwitchValues] = React.useState<boolean>(defaultFormValues?.private_ip_addresses_for_trigger || false);

    // const privateIpAddressesConditionalFields = (formData: any) => {
    //     return privateIpAddressesSwitchValues ? 
    //         [
    //             ...formData.private_ip_addresses.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `private_ip_addresses.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setNetworkAccoIsOpen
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

    const amiInstanceTypeLtIdLtNameConditionalFields = (formData: any) => {

        if (formData.ami.trim() === '' && formData.instance_type.trim() === '' && formData.lt_id.trim() === '' && formData.lt_name.trim() === '') {
            return [
                { field: '', name: 'ami', type: 'manual', message: 'One of ami, instance_type, lt_id, or lt_name must be specified.', accoSetter: setBaseAccoIsOpen },
                { field: '', name: 'instance_type', type: 'manual', message: 'One of ami, instance_type, lt_id, or lt_name must be specified.', accoSetter: setBaseAccoIsOpen },
                { field: '', name: 'lt_id', type: 'manual', message: 'One of ami, instance_type, lt_id, or lt_name must be specified.', accoSetter: setAdvancedAccoIsOpen },
                { field: '', name: 'lt_name', type: 'manual', message: 'One of ami, instance_type, lt_id, or lt_name must be specified.', accoSetter: setAdvancedAccoIsOpen }
            ]
        }
        return [];
    }

    const instanceTypeLtIdLtNameConditionalFields = (formData: any) => {

        if (formData.instance_type.trim() === '' && formData.lt_id.trim() === '' && formData.lt_name.trim() === '') {
            return [
                { field: '', name: 'instance_type', type: 'manual', message: 'One of instance_type, lt_id, or lt_name must be specified.', accoSetter: setBaseAccoIsOpen },
                { field: '', name: 'lt_id', type: 'manual', message: 'One of instance_type, lt_id, or lt_name must be specified.', accoSetter: setAdvancedAccoIsOpen },
                { field: '', name: 'lt_name', type: 'manual', message: 'One of instance_type, lt_id, or lt_name must be specified.', accoSetter: setAdvancedAccoIsOpen }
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

    React.useEffect(() => {
        setRefreshResource(null);
    }, [selectedAccount, selectedRegion, tab]);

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

                // ...rootDevTagsConditionalFields(formData),
                // ...volumeTagsConditionalFields(formData),
                // ...ipv6AddressesConditionalFields(formData),
                // ...secondaryPrivateIpsConditionalFields(formData),
                // ...vpcSecurityGroupIdsConditionalFields(formData),
                // ...securityGroupsConditionalFields(formData),
                // ...ebsDevDeviceNameConditionalFields(formData),
                // ...ebsDevKmsKeyIdConditionalFields(formData),
                // ...ebsDevSnapshotIdConditionalFields(formData),
                // ...ebsDevVolumeTypeConditionalFields(formData),
                // ...ephDevDeviceNameConditionalFields(formData),
                // ...virtualNameConditionalFields(formData),
                // ...secondarySubnetIdConditionalFields(formData),
                // ...interfaceTypeConditionalFields(formData),
                // ...ebsDevIopsConditionalFields(formData),
                // ...ebsDevThroughputConditionalFields(formData),
                // ...ebsDevVolumeSizeConditionalFields(formData),
                // ...networkCardIndexConditionalFields(formData),
                // ...deviceIndexConditionalFields(formData),
                // ...privateIpAddressCountConditionalFields(formData),
                // ...ebsDevDeleteOnTerminationConditionalFields(formData),
                // ...ebsDevEncryptedConditionalFields(formData),
                // ...noDeviceConditionalFields(formData),
                // ...secEniDeleteOnTerminationConditionalFields(formData),
                // ...ebsDevTagsConditionalFields(formData),
                // ...privateIpAddressesConditionalFields(formData),
                



                /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields (Configuration) */
                ...amiInstanceTypeLtIdLtNameConditionalFields(formData),
                ...instanceTypeLtIdLtNameConditionalFields(formData),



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
                                    setAccessAccoIsOpen(true);
                                    scrollTo(accessAccoRef);
                                }}
                            >
                                Access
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
                                    setComputeAccoIsOpen(true);
                                    scrollTo(computeAccoRef);
                                }}
                            >
                                Compute
                            </button>
                            <button
                                onClick={() => {  
                                    setPlacementAccoIsOpen(true);
                                    scrollTo(placementAccoRef);
                                }}
                            >
                                Placement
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
                                    setAccessAccoIsOpen(true);
                                    setNetworkAccoIsOpen(true);
                                    setSecurityAccoIsOpen(true);
                                    setComputeAccoIsOpen(true);
                                    setPlacementAccoIsOpen(true);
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
                                    setAccessAccoIsOpen(false);
                                    setNetworkAccoIsOpen(false);
                                    setSecurityAccoIsOpen(false);
                                    setComputeAccoIsOpen(false);
                                    setPlacementAccoIsOpen(false);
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
                        title="Notice: EC2 Instance"
                        description={
                            <>
                                The following arguments are not supported by the Describe API.<br />
                                They must be entered manually when retrieving existing resources.
                            </>
                        }
                    >
                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Access Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>get_password_data</li>
                            <li>user_data_replace_on_change</li>
                        </ul>

                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Network Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>ipv6_address_count</li>
                            <li>associate_public_ip_address</li>
                            <li>enable_primary_ipv6</li>
                            <li>private_ip_address_count</li>
                        </ul>

                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Storage Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>eph_dev_device_name</li>
                            <li>virtual_name</li>
                            <li>no_device</li>
                            <li>volume_tags</li>
                        </ul>

                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Advanced Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>market_type</li>
                            <li>instance_interruption_behavior</li>
                            <li>max_price</li>
                            <li>spot_instance_type</li>
                            <li>valid_until</li>
                            <li>lt_id</li>
                            <li>lt_name</li>
                            <li>lt_version</li>
                            <li>force_destroy</li>
                        </ul>
                        
                        <p style={{ fontSize: "13px", color: "#555", fontFamily: "Verdana", marginTop:"40px", marginBottom: "20px" }}>
                            Ensure that unintended issues do not occur ✅
                        </p>

                    </InfoDialog>
            }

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

                        <Tooltip title="If both this parameter and a launch template AMI are specified, the value defined here will override the AMI in the launch template." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ami
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='ami'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the AMI to use for the instance; this parameter is required unless a launch template with an AMI is provided."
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

                        <Tooltip title="If both this parameter and a launch template instance type are specified, the value defined here will override the launch template setting, and updates will trigger a stop and start of the EC2 instance." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    instance_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='instance_type'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the instance type to use for the instance; this parameter is required unless a launch template defining an instance type is provided."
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

                        <Tooltip title="If not specified, the Availability Zone will be automatically selected based on the subnet or AWS placement logic." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    availability_zone
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='availability_zone'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the Availability Zone in which the instance will be launched."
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

                        <Tooltip title="If not specified, the subnet may be determined by other configuration settings or the associated network context." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    subnet_id
                                </Box>
                                <RefreshIcon
                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                    fontSize="small"
                                    onClick={() => { handleLoadResource('awsSubnet'); }}
                                    titleAccess="Refresh resources"
                                />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='subnet_id'
                            control={control}
                            type='select'
                            helperText="Specifies the VPC subnet in which the instance will be launched."
                            idPrefix={formId.toString()}
                            options={
                                [
                                    { id: '', name: 'None' },
                                    ...(defaultValues?.subnet_id ? [{ id: defaultValues.subnet_id, name: 'init' }] : []),
                                    ...(refreshResource?.awsSubnet ?? []).map((entity: any) => (
                                        { 
                                            id: entity?.subnet_id || '',
                                            name: entity?.tags?.Name || 'No Name'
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

                        <Tooltip title="If not specified, a private IP address will be automatically assigned from the subnet’s available address range." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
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
                            helperText="Specifies the private IPv4 address to assign to the instance within the VPC."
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

                        {/* form-end-default */}

                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={accessAccoIsOpen} onChange={() => setAccessAccoIsOpen((prev) => !prev)} ref={accessAccoRef}>
                
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Access Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="This key pair can be managed separately using the aws_key_pair resource." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    key_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='key_name'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the name of the key pair to associate with the instance for SSH access."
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

                        <Tooltip title="Ensure that the credentials used have sufficient permissions to assign the instance profile, particularly the iam:PassRole permission." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    iam_instance_profile
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='iam_instance_profile'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the IAM instance profile to associate with the instance, provided as the profile name."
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

                        <Tooltip title="This is primarily used to obtain the administrator password for Windows instances, with the result exported to the password_data attribute." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    get_password_data
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='get_password_data'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether to wait for and retrieve the instance password data when set to true."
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

                        <Tooltip title="If not specified, the default value is false." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    user_data_replace_on_change
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='user_data_replace_on_change'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether changes to user_data or user_data_base64 trigger the recreation of the EC2 instance when set to true."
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

                        <Tooltip title="Updates to this field trigger a stop/start by default, or a full recreation if user_data_replace_on_change is set, and gzip-compressed data should be provided via user_data_base64 instead." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    user_data
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='user_data'
                            // label='required'
                            label='optional'
                            control={control}
                            multiline={true}
                            rows={4}
                            onKeyDown={(e) => {
                                if (e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the user data script to provide when launching the instance."
                            idPrefix={formId.toString()}
                            sx={{
                                '& .MuiInputBase-input': {
                                    resize: 'vertical'
                                },
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    // marginBottom: '10px',
                                    marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        {/* form-end-access */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={networkAccoIsOpen} onChange={() => setNetworkAccoIsOpen((prev) => !prev)} ref={networkAccoRef}>
                
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Network Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="This parameter is required and must reference an existing network interface." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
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
                            helperText="(Primary Network Interface) Specifies the ID of the network interface to attach to the instance."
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

                        <Tooltip title="The IPv6 addresses are automatically assigned by Amazon EC2 from the subnet’s address range." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ipv6_address_count
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='ipv6_address_count'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the number of IPv6 addresses to associate with the primary network interface."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 999999,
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
                                    value: 999999,
                                    message: 'The maximum value is 999999 addresses.'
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

                        <Tooltip title="This determines if the instance is directly accessible from the internet." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    associate_public_ip_address
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='associate_public_ip_address'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether a public IP address is associated with the instance in a VPC."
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

                        <Tooltip title="Disabling this is required for use cases such as NAT or VPN instances, and the default value is true." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    source_dest_check
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='source_dest_check'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether the instance performs source/destination checking for network traffic."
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

                        <Tooltip title="Once enabled, the primary IPv6 address persists for the lifetime of the instance or ENI and cannot be disabled without recreating the instance." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    enable_primary_ipv6
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='enable_primary_ipv6'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether a primary IPv6 Global Unicast Address (GUA) is assigned to the instance at launch."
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

                        <Tooltip title="This attribute is read-only and cannot be modified by the user." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    pri_eni_delete_on_termination
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='pri_eni_delete_on_termination'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="(Primary Network Interface) Indicates whether the network interface will be deleted when the instance is terminated."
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

                        <Tooltip title="The specified addresses must be within the IPv6 address range of the subnet." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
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
                                        helperText={index === ipv6AddressesLastIndex ? `Specifies one or more IPv6 addresses to associate with the primary network interface. a maximum of 999999 items is allowed. (up to ${999999 - ipv6AddressesInputValuesRef.current.length} more items can be added)` : undefined}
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
                                if (ipv6AddressesFields.length < 999999) {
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
                            disabled={ipv6AddressesFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="These addresses can only be assigned at instance creation to the primary interface and are subject to instance type limits on the number of private IPs per interface." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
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
                                        helperText={index === secondaryPrivateIpsLastIndex ? `Specifies a list of secondary private IPv4 addresses to assign to the instance’s primary network interface (eth0). a maximum of 999999 items is allowed. (up to ${999999 - secondaryPrivateIpsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                if (secondaryPrivateIpsFields.length < 999999) {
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
                            disabled={secondaryPrivateIpsFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip 
                            title={
                                refreshResource?.awsSubnet ?
                                    ( 
                                        (refreshResource?.awsSubnet ?? [])
                                            .map((entity: any) => 
                                                `${entity?.tags?.Name || 'No Name'} (${entity?.subnet_id || ''})`
                                            )
                                            .join('\n')
                                            || 'No available resources found.'
                                    )
                                    :
                                    'Click Refresh to load available resources.'
                            }
                            slotProps={{
                                tooltip: { sx: { maxWidth: '700px', whiteSpace: 'pre-line', fontSize: '14px', lineHeight: 2, py: 0.6 }},
                                popper: { modifiers: [{ name: 'offset', options: { offset: [0, -40] } }] }
                            }}
                        >
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    secondary_subnet_id
                                </Box>
                                <RefreshIcon
                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                    fontSize="small"
                                    onClick={() => { handleLoadResource('awsSubnet'); }}
                                    titleAccess="Refresh resources"
                                />
                            </Box>
                        </Tooltip>

                        {
                            secondarySubnetIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`secondary_subnet_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            secondarySubnetIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = secondarySubnetIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `secondary_subnet_id.${index}.key`, value: value || '', setter: setSecondarySubnetIdInputValues, ref: secondarySubnetIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === secondarySubnetIdLastIndex ? `Specifies the ID of the secondary subnet in which the network interface will be created. a maximum of 30 items is allowed. (up to ${30 - secondarySubnetIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (secondarySubnetIdFields.length >= 2) {
                                                secondarySubnetIdRemove(index);
                                                    
                                                secondarySubnetIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setSecondarySubnetIdInputValues((prev) => {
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
                                        disabled={secondarySubnetIdFields.length === 1 || (index === 0 && secondarySubnetIdFields.length >= 2)}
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
                                if (secondarySubnetIdFields.length < 30) {
                                    secondarySubnetIdAppend({ key: '', value: '' });
                                    
                                    secondarySubnetIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setSecondarySubnetIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={secondarySubnetIdFields.length === 30}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="The default value is secondary, and changes to this parameter will force resource replacement." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    interface_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            interfaceTypeFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`interface_type.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            interfaceTypeInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = interfaceTypeInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `interface_type.${index}.key`, value: value || '', setter: setInterfaceTypeInputValues, ref: interfaceTypeInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === interfaceTypeLastIndex ? `Specifies the type of network interface, with secondary as the only supported value. a maximum of 999999 items is allowed. (up to ${999999 - interfaceTypeInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (interfaceTypeFields.length >= 2) {
                                                interfaceTypeRemove(index);
                                                    
                                                interfaceTypeInputValuesRef.current.splice(index, 1);
                                                    
                                                setInterfaceTypeInputValues((prev) => {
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
                                        disabled={interfaceTypeFields.length === 1 || (index === 0 && interfaceTypeFields.length >= 2)}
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
                                if (interfaceTypeFields.length < 999999) {
                                    interfaceTypeAppend({ key: '', value: '' });
                                    
                                    interfaceTypeInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setInterfaceTypeInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={interfaceTypeFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Changes to this parameter will force the resource to be replaced." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    network_card_index
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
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
                                        helperText={index === networkCardIndexLastIndex ? `(Secondary Network Interface) Specifies the network card index for the interface, where each network card can have one secondary interface. a maximum of 30 items is allowed. (up to ${30 - networkCardIndexInputValuesRef.current.length} more items can be added)` : undefined}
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
                                if (networkCardIndexFields.length < 30) {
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
                            disabled={networkCardIndexFields.length === 30}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="The default value is 0, and changes to this parameter will force the resource to be replaced." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    device_index
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            deviceIndexFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`device_index.${index}.key`}
                                        label='optional'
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
                                        helperText={index === deviceIndexLastIndex ? `(Secondary Network Interface) Specifies the device index for the network interface attachment. a maximum of 30 items is allowed. (up to ${30 - deviceIndexInputValuesRef.current.length} more items can be added)` : undefined}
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
                                if (deviceIndexFields.length < 30) {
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
                            disabled={deviceIndexFields.length === 30}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="The default value is 1, and changes to this parameter will force the resource to be replaced." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    private_ip_address_count
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            privateIpAddressCountFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`private_ip_address_count.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            privateIpAddressCountInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = privateIpAddressCountInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `private_ip_address_count.${index}.key`, value: value || '', setter: setPrivateIpAddressCountInputValues, ref: privateIpAddressCountInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === privateIpAddressCountLastIndex ? `Specifies the number of private IP addresses to assign to the network interface. a maximum of 999999 items is allowed. (up to ${999999 - privateIpAddressCountInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (privateIpAddressCountFields.length >= 2) {
                                                privateIpAddressCountRemove(index);
                                                    
                                                privateIpAddressCountInputValuesRef.current.splice(index, 1);
                                                    
                                                setPrivateIpAddressCountInputValues((prev) => {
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
                                        disabled={privateIpAddressCountFields.length === 1 || (index === 0 && privateIpAddressCountFields.length >= 2)}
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
                                if (privateIpAddressCountFields.length < 999999) {
                                    privateIpAddressCountAppend({ key: '', value: '' });
                                    
                                    privateIpAddressCountInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setPrivateIpAddressCountInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={privateIpAddressCountFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="The default value is true, and changes to this parameter will force the resource to be replaced." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    sec_eni_delete_on_termination
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            secEniDeleteOnTerminationFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`sec_eni_delete_on_termination.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            secEniDeleteOnTerminationInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = secEniDeleteOnTerminationInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `sec_eni_delete_on_termination.${index}.key`, value: value || '', setter: setSecEniDeleteOnTerminationInputValues, ref: secEniDeleteOnTerminationInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === secEniDeleteOnTerminationLastIndex ? `Specifies whether the network interface is deleted when the instance is terminated. a maximum of 999999 items is allowed. (up to ${999999 - secEniDeleteOnTerminationInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (secEniDeleteOnTerminationFields.length >= 2) {
                                                secEniDeleteOnTerminationRemove(index);
                                                    
                                                secEniDeleteOnTerminationInputValuesRef.current.splice(index, 1);
                                                    
                                                setSecEniDeleteOnTerminationInputValues((prev) => {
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
                                        disabled={secEniDeleteOnTerminationFields.length === 1 || (index === 0 && secEniDeleteOnTerminationFields.length >= 2)}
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
                                if (secEniDeleteOnTerminationFields.length < 999999) {
                                    secEniDeleteOnTerminationAppend({ key: '', value: '' });
                                    
                                    secEniDeleteOnTerminationInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setSecEniDeleteOnTerminationInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={secEniDeleteOnTerminationFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="To configure for the Private Ip Addresses, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    private_ip_addresses
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='private_ip_addresses_for_trigger'
                            label='Private Ip Addresses setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setPrivateIpAddressesSwitchValues(e.target.checked);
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
                            privateIpAddressesSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                            
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>private_ip_addresses</span> entity</Typography>
                                            
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (privateIpAddressesCountFields.length < 999999) {
                                                    const newIndex = privateIpAddressesCountFields.length;
                            
                                                    const insertAt = privateIpAddressesFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : privateIpAddressesFields.length;
                            
                                                    privateIpAddressesInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    privateIpAddressesInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setPrivateIpAddressesInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    privateIpAddressesCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={privateIpAddressesCountFields.length === 999999}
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
                                        privateIpAddressesCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    {/* 의존 리소스 참조 파라미터 툴팁 교체 부분 */}

                                                    <Tooltip title="If not specified, IP addresses are automatically assigned based on private_ip_address_count, and changes to this parameter will force resource replacement." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                        <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                private_ip_addresses[{index}]
                                                            </Box>
                                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (privateIpAddressesCountFields.length >= 2) {
                                                                const currentValues = getValues('private_ip_addresses');
                                                                const targetPrivateIpAddressesIndexes = privateIpAddressesFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetPrivateIpAddressesIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetPrivateIpAddressesIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                privateIpAddressesInputValuesRef.current = updatedValues;
                                                                setPrivateIpAddressesInputValues([...updatedValues]);
                                                                for (let i = privateIpAddressesFields.length - 1; i >= 0; i--) { privateIpAddressesRemove(i); }
                                                                updatedValues.forEach((item) => { privateIpAddressesAppend(item); });
                                            
                                                                privateIpAddressesCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={privateIpAddressesCountFields.length === 1 || (index === 0 && privateIpAddressesCountFields.length >= 2)}
                                                        sx={{
                                                            marginLeft: 'auto',
                                                            whiteSpace: 'nowrap',
                                                            height: 'fit-content'
                                                        }}
                                                        >
                                                            <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                                
                                                {
                                                    privateIpAddressesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`private_ip_addresses.${innerField.originalIndex}.key`}
                                                                // label={'required'}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === privateIpAddressesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `Specifies a list of private IP addresses to assign to the network interface. (Up to ${999999 - privateIpAddressesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = privateIpAddressesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        privateIpAddressesRemove(target.originalIndex);
                                                                        privateIpAddressesInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setPrivateIpAddressesInputValues((prev) => {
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
                                                                disabled={privateIpAddressesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && privateIpAddressesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = privateIpAddressesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 999999) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                privateIpAddressesFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    privateIpAddressesFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    privateIpAddressesFields.length;
                                                        
                                                            privateIpAddressesInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            privateIpAddressesInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setPrivateIpAddressesInputValues((prev) => {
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
                                                    disabled={privateIpAddressesFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 999999}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === privateIpAddressesCountFields.length - 1 ? '20px' : '0px' }}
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

                        {/* form-end-network */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={securityAccoIsOpen} onChange={() => setSecurityAccoIsOpen((prev) => !prev)} ref={securityAccoRef}>
                
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Security Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="The default value is enabled." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    http_endpoint
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='http_endpoint'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies whether the instance metadata service endpoint is enabled or disabled."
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

                        <Tooltip title="The default value is disabled." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    http_protocol_ipv6
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='http_protocol_ipv6'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies whether the IPv6 endpoint for the instance metadata service is enabled."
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

                        <Tooltip title="Valid values are optional or required." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    http_tokens
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='http_tokens'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies whether the instance metadata service requires session tokens (IMDSv2)."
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

                        <Tooltip title="The default value is disabled." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    instance_metadata_tags
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='instance_metadata_tags'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies whether access to instance tags via the instance metadata service is enabled or disabled."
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

                        <Tooltip title="The resulting DNS name format depends on the subnet configuration (IPv4-only, IPv6-only, or dual-stack), determining whether it is based on the instance IP address or instance ID." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    hostname_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='hostname_type'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the hostname type for the EC2 instance, with valid values of ip-name or resource-name."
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

                        <Tooltip title="Valid values range from 1 to 64, with a default of 1, where higher values allow the requests to traverse more network hops." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    http_put_response_hop_limit
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='http_put_response_hop_limit'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the hop limit for HTTP PUT responses to instance metadata requests, controlling how far the requests can travel."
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
                                    message: 'The maximum value is 64 hop.'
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

                        <Tooltip title="When enabled, the instance cannot be stopped through API calls." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    disable_api_stop
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='disable_api_stop'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether EC2 Instance Stop Protection is enabled when set to true."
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

                        <Tooltip title="When enabled, the instance cannot be terminated through API calls." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    disable_api_termination
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='disable_api_termination'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether EC2 Instance Termination Protection is enabled when set to true."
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

                        <Tooltip title="Enabling this allows the hostname to resolve to an IPv6 address." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    enable_resource_name_dns_aaaa_record
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='enable_resource_name_dns_aaaa_record'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether the instance responds to DNS queries for its hostname with AAAA records."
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

                        <Tooltip title="Enabling this allows the hostname to resolve to an IPv4 address." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    enable_resource_name_dns_a_record
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='enable_resource_name_dns_a_record'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether the instance responds to DNS queries for its hostname with A records."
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

                        <Tooltip title="This parameter applies only to instances launched within a VPC environment." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    vpc_security_group_ids
                                </Box>
                                <RefreshIcon
                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                    fontSize="small"
                                    onClick={() => { handleLoadResource('awsSecurityGroup'); }}
                                    titleAccess="Refresh resources"
                                />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='vpc_security_group_ids'
                            control={control}
                            type='multi-select'
                            helperText='Specifies a list of security group IDs to associate with the instance in a VPC.'
                            idPrefix={formId.toString()}
                            onChange={(e) => {
                                const value = e.target.value as unknown as string[];
                            
                                let nextValue: string[];
                            
                                if (value.length > 1 && value.includes('')) {
                                    nextValue = value.filter(v => v !== '');
                                } else {
                                    nextValue = value;
                                }
                                setValue('vpc_security_group_ids', nextValue, { shouldDirty: true });
                            }}
                            options={
                                [
                                    { id: '', name: 'None' },
                                    ...(defaultValues?.vpc_security_group_ids ? defaultValues.vpc_security_group_ids.map((id: any) => ({ id, name: 'init' })) : []),
                                    ...(refreshResource?.awsSecurityGroup ?? []).map((entity: any) => (
                                        { id: entity?.security_group_id || '', name: entity?.tags?.Name || 'No Name' }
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

                        <Tooltip title="This parameter is applicable only for EC2-Classic and default VPC environments." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    security_groups
                                </Box>
                                <RefreshIcon
                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                    fontSize="small"
                                    onClick={() => { handleLoadResource('awsSecurityGroup'); }}
                                    titleAccess="Refresh resources"
                                />
                            </Box>
                        </Tooltip>

                        <ControlledTextField
                            name='security_groups'
                            control={control}
                            type='multi-select'
                            helperText='Specifies a list of security group names to associate with the instance.'
                            idPrefix={formId.toString()}
                            onChange={(e) => {
                                const value = e.target.value as unknown as string[];
                            
                                let nextValue: string[];
                            
                                if (value.length > 1 && value.includes('')) {
                                    nextValue = value.filter(v => v !== '');
                                } else {
                                    nextValue = value;
                                }
                                setValue('security_groups', nextValue, { shouldDirty: true });
                            }}
                            options={
                                [
                                    { id: '', name: 'None' },
                                    ...(defaultValues?.security_groups ? defaultValues.security_groups.map((id: any) => ({ id, name: 'init' })) : []),
                                    ...(refreshResource?.awsSecurityGroup ?? []).map((entity: any) => (
                                        { id: entity?.security_group_id || '', name: entity?.tags?.Name || 'No Name' }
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

                        {/* form-end-security */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={computeAccoIsOpen} onChange={() => setComputeAccoIsOpen((prev) => !prev)} ref={computeAccoRef}>
                
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Compute Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="Valid values are default, dedicated, and host, and note that host tenancy is not supported for the import-instance command." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    tenancy
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='tenancy'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the tenancy of the instance within a VPC, determining whether it runs on shared or dedicated hardware."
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

                        <Tooltip title="This feature is supported only on M6a, R6a, and C6a instance types, with valid values of enabled or disabled." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    amd_sev_snp
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='amd_sev_snp'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies whether AMD SEV-SNP is enabled for the instance."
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

                        <Tooltip title="This feature is supported only on certain 8th generation Intel-based instance types, and enabling it automatically disables Virtual Secure Mode (VSM)." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    nested_virtualization
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='nested_virtualization'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies whether nested virtualization is enabled for the instance."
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

                        <Tooltip title="By default, T3 instances use unlimited, while T2 instances use standard." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    cpu_credits
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='cpu_credits'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the CPU credit option for the instance, with valid values of standard or unlimited."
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

                        <Tooltip title="Refer to the instance recovery documentation for additional details on how recovery is handled." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    auto_recovery
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='auto_recovery'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the automatic recovery behavior of the instance, with valid values of default or disabled."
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

                        <Tooltip title="This option is supported only for instance types that allow CPU options, and specifying it for unsupported types will result in an EC2 API error." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    core_count
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='core_count'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the number of CPU cores to allocate to the instance."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 999999,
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
                                    value: 999999,
                                    message: 'The maximum value is 999999 cores.'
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

                        <Tooltip title="This parameter has no effect unless core_count is also set, and defaults to 2 if not specified." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    threads_per_core
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='threads_per_core'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the number of threads per CPU core, where setting it to 1 disables hyperthreading."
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
                                    message: 'The maximum value is 2 threads per core.'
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

                        <Tooltip title="For instance types that are EBS-optimized by default, this setting has no effect, while for others it controls whether EBS optimization is applied." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_optimized
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='ebs_optimized'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether the EC2 instance is launched with EBS optimization enabled."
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

                        <Tooltip title="When enabled, the instance can be stopped and resumed with its in-memory state preserved." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    hibernation
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='hibernation'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether the EC2 instance is launched with hibernation support enabled."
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

                        <Tooltip title="This enables enhanced CloudWatch metrics collection at a higher granularity." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    monitoring
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='monitoring'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether detailed monitoring is enabled for the EC2 instance."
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

                        <Tooltip title="The default value is false if not explicitly configured." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    enabled
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='enabled'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether Nitro Enclaves are enabled for the instance."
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

                        {/* form-end-compute */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={placementAccoIsOpen} onChange={() => setPlacementAccoIsOpen((prev) => !prev)} ref={placementAccoRef}>
                
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Placement Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="Use this parameter when the instance must run on a specific dedicated host." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    host_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='host_id'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the ID of the dedicated host on which the instance will be launched."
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

                        <Tooltip title="This parameter conflicts with placement_group_id and cannot be used together." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    placement_group
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='placement_group'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the placement group in which the instance will be launched."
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

                        <Tooltip title="This parameter conflicts with placement_group and cannot be used together." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    placement_group_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='placement_group_id'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the ID of the placement group in which the instance will be launched."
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

                        <Tooltip title="If this parameter is set, omit the tenancy parameter or set it to host." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    host_resource_group_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='host_resource_group_arn'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the ARN of the host resource group in which the instance will be launched."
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

                        <Tooltip title="If not specified, the default value is open." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    capacity_reservation_preference
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='capacity_reservation_preference'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the instance’s Capacity Reservation preference, such as open or none."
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

                        <Tooltip title="Use this parameter to target a specific existing Capacity Reservation." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    capacity_reservation_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='capacity_reservation_id'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the ID of the Capacity Reservation in which the instance will run."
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

                        <Tooltip title="Use this parameter to target a Capacity Reservation group rather than an individual reservation." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    capacity_reservation_resource_group_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='capacity_reservation_resource_group_arn'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the ARN of the Capacity Reservation resource group in which the instance will run."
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

                        <Tooltip title="This parameter is valid only when the associated placement group uses the partition strategy." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    placement_partition_number
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='placement_partition_number'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the partition number in which the instance will be placed."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 999999,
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
                                    value: 999999,
                                    message: 'The maximum value is 999999 Partition Index.'
                                }
                            }}
                            sx={{
                                '& .MuiFormHelperText-root': {
                                    marginTop: '10px',
                                    // marginBottom: '10px',
                                    marginBottom: '20px',
                                    fontSize: '0.65rem'
                                }
                            }}
                        />

                        {/* form-end-placement */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={storageAccoIsOpen} onChange={() => setStorageAccoIsOpen((prev) => !prev)} ref={storageAccoRef}>
                
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Storage Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="This parameter must be explicitly configured to enable drift detection." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_dev_kms_key_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='root_dev_kms_key_id'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the ARN of the KMS key to use for volume encryption."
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

                        <Tooltip title="If not specified, the volume type defaults to the one defined by the AMI." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_dev_volume_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='root_dev_volume_type'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the type of volume to use, such as gp3, io2, or st1."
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

                        <Tooltip title="This parameter is applicable only when the volume type is io1, io2, or gp3." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_dev_iops
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='root_dev_iops'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the amount of provisioned IOPS (Input/Output Operations Per Second) for the volume."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 999999,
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
                                    value: 999999,
                                    message: 'The maximum value is 999999 IOPS.'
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

                        <Tooltip title="This parameter is applicable only when the volume type is gp3." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_dev_throughput
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='root_dev_throughput'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the provisioned throughput for the volume in mebibytes per second (MiB/s)."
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

                        <Tooltip title="This value represents the storage capacity allocated to the volume." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_dev_volume_size
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='root_dev_volume_size'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the size of the volume in gibibytes (GiB)."
                            idPrefix={formId.toString()}
                            type="number"
                            htmlInputProps={{ 
                                min: 0, 
                                max: 999999,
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
                                    value: 999999,
                                    message: 'The maximum value is 999999 GiB.'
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

                        <Tooltip title="The default value is true if not explicitly configured." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_dev_delete_on_termination
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='root_dev_delete_on_termination'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether the volume is deleted when the instance is terminated."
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

                        <Tooltip title="The default value is false, and it must be explicitly configured to enable drift detection." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_dev_encrypted
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='root_dev_encrypted'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether encryption is enabled for the volume."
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

                        <Tooltip title="These tags are applied after instance creation and therefore cannot be used for creation-time IAM policies; use volume_tags instead when such policies are required." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    root_dev_tags
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='root_dev_tags_for_trigger'
                            label='Root Dev Tags setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setRootDevTagsSwitchValues(e.target.checked);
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
                            rootDevTagsSwitchValues ? (
                                <>
                                    {
                                        rootDevTagsFields.map((field, index) => (
                                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                <ControlledTextField
                                                    name={`root_dev_tags.${index}.key`}
                                                    label='required'
                                                    control={control}
                                                    onChange={(e) => {
                                                        rootDevTagsInputValuesRef.current[index].key = e.target.value;
                                                    }}
                                                    onBlur={() => {
                                                        const value = rootDevTagsInputValuesRef.current[index].key;
                                
                                                        handleFieldCommit([
                                                            { index, name: `root_dev_tags.${index}.key`, value: value || '', setter: setRootDevTagsInputValues, ref: rootDevTagsInputValuesRef }
                                                        ], setValue)
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === rootDevTagsLastIndex ? 'Specifies a map of tags to assign to the device.' : undefined}
                                                    idPrefix={formId.toString()}
                                                    sx={{
                                                        '& .MuiFormHelperText-root': {
                                                            marginTop: '10px',
                                                            fontSize: '0.65rem'
                                                        }
                                                    }}
                                                />
                                                <ControlledTextField
                                                    name={`root_dev_tags.${index}.value`}
                                                    label='optional'
                                                    control={control}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === rootDevTagsLastIndex ? `(Up to ${50 - rootDevTagsInputValuesRef.current.length} can be added)` : undefined}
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
                                        
                                                        if (rootDevTagsFields.length >= 2) {
                                                            rootDevTagsRemove(index);
                                            
                                                            rootDevTagsInputValuesRef.current.splice(index, 1);
                                                
                                                            setRootDevTagsInputValues((prev) => {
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
                                                    disabled={rootDevTagsFields.length === 1 || (index === 0 && rootDevTagsFields.length >= 2)}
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
                                    
                                            const len = rootDevTagsFields.length;
                                    
                                            if (len <= 50 -1) {
                                                rootDevTagsAppend({ key: '', value: '' });
                                    
                                                rootDevTagsInputValuesRef.current.push({ key: '', value: '' });
                                                
                                                setRootDevTagsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={rootDevTagsFields.length >= 50 }
                                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                                    >
                                        Add
                                    </Button>
                                </>
                            )
                            :
                            <Box></Box>
                        }

                        <Tooltip title="These tags are applied during resource creation, making them suitable for policies that require tags at creation time." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    volume_tags
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='volume_tags_for_trigger'
                            label='Volume Tags setting'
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
                                                    helperText={index === volumeTagsLastIndex ? 'Specifies a map of tags to assign to root and EBS volumes at instance creation time.' : undefined}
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
                                    
                                            if (len <= 50 -1) {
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

                        <Tooltip title="This parameter is required and determines how the device is identified within the instance." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_dev_device_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ebsDevDeviceNameFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_dev_device_name.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsDevDeviceNameInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsDevDeviceNameInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_dev_device_name.${index}.key`, value: value || '', setter: setEbsDevDeviceNameInputValues, ref: ebsDevDeviceNameInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsDevDeviceNameLastIndex ? `Specifies the name of the device to mount. a maximum of 999999 items is allowed. (up to ${999999 - ebsDevDeviceNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsDevDeviceNameFields.length >= 2) {
                                                ebsDevDeviceNameRemove(index);
                                                    
                                                ebsDevDeviceNameInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsDevDeviceNameInputValues((prev) => {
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
                                        disabled={ebsDevDeviceNameFields.length === 1 || (index === 0 && ebsDevDeviceNameFields.length >= 2)}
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
                                if (ebsDevDeviceNameFields.length < 999999) {
                                    ebsDevDeviceNameAppend({ key: '', value: '' });
                                    
                                    ebsDevDeviceNameInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsDevDeviceNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsDevDeviceNameFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This parameter must be explicitly configured to enable drift detection." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_dev_kms_key_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ebsDevKmsKeyIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_dev_kms_key_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsDevKmsKeyIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsDevKmsKeyIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_dev_kms_key_id.${index}.key`, value: value || '', setter: setEbsDevKmsKeyIdInputValues, ref: ebsDevKmsKeyIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsDevKmsKeyIdLastIndex ? `Specifies the ARN of the KMS key to use for encrypting the volume. a maximum of 999999 items is allowed. (up to ${999999 - ebsDevKmsKeyIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsDevKmsKeyIdFields.length >= 2) {
                                                ebsDevKmsKeyIdRemove(index);
                                                    
                                                ebsDevKmsKeyIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsDevKmsKeyIdInputValues((prev) => {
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
                                        disabled={ebsDevKmsKeyIdFields.length === 1 || (index === 0 && ebsDevKmsKeyIdFields.length >= 2)}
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
                                if (ebsDevKmsKeyIdFields.length < 999999) {
                                    ebsDevKmsKeyIdAppend({ key: '', value: '' });
                                    
                                    ebsDevKmsKeyIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsDevKmsKeyIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsDevKmsKeyIdFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This parameter allows the volume to be initialized with data from an existing snapshot." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_dev_snapshot_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ebsDevSnapshotIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_dev_snapshot_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsDevSnapshotIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsDevSnapshotIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_dev_snapshot_id.${index}.key`, value: value || '', setter: setEbsDevSnapshotIdInputValues, ref: ebsDevSnapshotIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsDevSnapshotIdLastIndex ? `Specifies the ID of the snapshot to use when creating and mounting the volume. a maximum of 999999 items is allowed. (up to ${999999 - ebsDevSnapshotIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsDevSnapshotIdFields.length >= 2) {
                                                ebsDevSnapshotIdRemove(index);
                                                    
                                                ebsDevSnapshotIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsDevSnapshotIdInputValues((prev) => {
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
                                        disabled={ebsDevSnapshotIdFields.length === 1 || (index === 0 && ebsDevSnapshotIdFields.length >= 2)}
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
                                if (ebsDevSnapshotIdFields.length < 999999) {
                                    ebsDevSnapshotIdAppend({ key: '', value: '' });
                                    
                                    ebsDevSnapshotIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsDevSnapshotIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsDevSnapshotIdFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="If not specified, the default value is gp2." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_dev_volume_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ebsDevVolumeTypeFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_dev_volume_type.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsDevVolumeTypeInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsDevVolumeTypeInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_dev_volume_type.${index}.key`, value: value || '', setter: setEbsDevVolumeTypeInputValues, ref: ebsDevVolumeTypeInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsDevVolumeTypeLastIndex ? `Specifies the type of volume to use, such as gp2, gp3, io1, io2, sc1, st1, or standard. a maximum of 999999 items is allowed. (up to ${999999 - ebsDevVolumeTypeInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsDevVolumeTypeFields.length >= 2) {
                                                ebsDevVolumeTypeRemove(index);
                                                    
                                                ebsDevVolumeTypeInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsDevVolumeTypeInputValues((prev) => {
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
                                        disabled={ebsDevVolumeTypeFields.length === 1 || (index === 0 && ebsDevVolumeTypeFields.length >= 2)}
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
                                if (ebsDevVolumeTypeFields.length < 999999) {
                                    ebsDevVolumeTypeAppend({ key: '', value: '' });
                                    
                                    ebsDevVolumeTypeInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsDevVolumeTypeInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsDevVolumeTypeFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This name determines how the device is identified and accessed within the operating system." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    eph_dev_device_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ephDevDeviceNameFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`eph_dev_device_name.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ephDevDeviceNameInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ephDevDeviceNameInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `eph_dev_device_name.${index}.key`, value: value || '', setter: setEphDevDeviceNameInputValues, ref: ephDevDeviceNameInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ephDevDeviceNameLastIndex ? `Specifies the name of the block device to mount on the instance. a maximum of 999999 items is allowed. (up to ${999999 - ephDevDeviceNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ephDevDeviceNameFields.length >= 2) {
                                                ephDevDeviceNameRemove(index);
                                                    
                                                ephDevDeviceNameInputValuesRef.current.splice(index, 1);
                                                    
                                                setEphDevDeviceNameInputValues((prev) => {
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
                                        disabled={ephDevDeviceNameFields.length === 1 || (index === 0 && ephDevDeviceNameFields.length >= 2)}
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
                                if (ephDevDeviceNameFields.length < 999999) {
                                    ephDevDeviceNameAppend({ key: '', value: '' });
                                    
                                    ephDevDeviceNameInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEphDevDeviceNameInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ephDevDeviceNameFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This typically follows the format ephemeralN (e.g., ephemeral0)." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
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
                                        helperText={index === virtualNameLastIndex ? `Specifies the instance store device name to attach to the instance. a maximum of 999999 items is allowed. (up to ${999999 - virtualNameInputValuesRef.current.length} more items can be added)` : undefined}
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
                                if (virtualNameFields.length < 999999) {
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
                            disabled={virtualNameFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This parameter is applicable only when the volume type is io1, io2, or gp3." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_dev_iops
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ebsDevIopsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_dev_iops.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsDevIopsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsDevIopsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_dev_iops.${index}.key`, value: value || '', setter: setEbsDevIopsInputValues, ref: ebsDevIopsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsDevIopsLastIndex ? `Specifies the amount of provisioned IOPS for the volume. a maximum of 999999 items is allowed. (up to ${999999 - ebsDevIopsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsDevIopsFields.length >= 2) {
                                                ebsDevIopsRemove(index);
                                                    
                                                ebsDevIopsInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsDevIopsInputValues((prev) => {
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
                                        disabled={ebsDevIopsFields.length === 1 || (index === 0 && ebsDevIopsFields.length >= 2)}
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
                                if (ebsDevIopsFields.length < 999999) {
                                    ebsDevIopsAppend({ key: '', value: '' });
                                    
                                    ebsDevIopsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsDevIopsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsDevIopsFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This parameter is applicable only when the volume type is gp3." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_dev_throughput
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ebsDevThroughputFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_dev_throughput.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsDevThroughputInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsDevThroughputInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_dev_throughput.${index}.key`, value: value || '', setter: setEbsDevThroughputInputValues, ref: ebsDevThroughputInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsDevThroughputLastIndex ? `Specifies the provisioned throughput for the volume in mebibytes per second (MiB/s). a maximum of 999999 items is allowed. (up to ${999999 - ebsDevThroughputInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsDevThroughputFields.length >= 2) {
                                                ebsDevThroughputRemove(index);
                                                    
                                                ebsDevThroughputInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsDevThroughputInputValues((prev) => {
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
                                        disabled={ebsDevThroughputFields.length === 1 || (index === 0 && ebsDevThroughputFields.length >= 2)}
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
                                if (ebsDevThroughputFields.length < 999999) {
                                    ebsDevThroughputAppend({ key: '', value: '' });
                                    
                                    ebsDevThroughputInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsDevThroughputInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsDevThroughputFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This value determines the total storage capacity allocated to the volume." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_dev_volume_size
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ebsDevVolumeSizeFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_dev_volume_size.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsDevVolumeSizeInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsDevVolumeSizeInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_dev_volume_size.${index}.key`, value: value || '', setter: setEbsDevVolumeSizeInputValues, ref: ebsDevVolumeSizeInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsDevVolumeSizeLastIndex ? `Specifies the size of the volume in gibibytes (GiB). a maximum of 999999 items is allowed. (up to ${999999 - ebsDevVolumeSizeInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsDevVolumeSizeFields.length >= 2) {
                                                ebsDevVolumeSizeRemove(index);
                                                    
                                                ebsDevVolumeSizeInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsDevVolumeSizeInputValues((prev) => {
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
                                        disabled={ebsDevVolumeSizeFields.length === 1 || (index === 0 && ebsDevVolumeSizeFields.length >= 2)}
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
                                if (ebsDevVolumeSizeFields.length < 999999) {
                                    ebsDevVolumeSizeAppend({ key: '', value: '' });
                                    
                                    ebsDevVolumeSizeInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsDevVolumeSizeInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsDevVolumeSizeFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="The default value is true if not explicitly configured." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_dev_delete_on_termination
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ebsDevDeleteOnTerminationFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_dev_delete_on_termination.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsDevDeleteOnTerminationInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsDevDeleteOnTerminationInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_dev_delete_on_termination.${index}.key`, value: value || '', setter: setEbsDevDeleteOnTerminationInputValues, ref: ebsDevDeleteOnTerminationInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsDevDeleteOnTerminationLastIndex ? `Specifies whether the volume is deleted when the instance is terminated. a maximum of 999999 items is allowed. (up to ${999999 - ebsDevDeleteOnTerminationInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsDevDeleteOnTerminationFields.length >= 2) {
                                                ebsDevDeleteOnTerminationRemove(index);
                                                    
                                                ebsDevDeleteOnTerminationInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsDevDeleteOnTerminationInputValues((prev) => {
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
                                        disabled={ebsDevDeleteOnTerminationFields.length === 1 || (index === 0 && ebsDevDeleteOnTerminationFields.length >= 2)}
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
                                if (ebsDevDeleteOnTerminationFields.length < 999999) {
                                    ebsDevDeleteOnTerminationAppend({ key: '', value: '' });
                                    
                                    ebsDevDeleteOnTerminationInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsDevDeleteOnTerminationInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsDevDeleteOnTerminationFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="The default value is false, it cannot be used with snapshot_id, and must be explicitly configured to enable drift detection." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_dev_encrypted
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ebsDevEncryptedFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ebs_dev_encrypted.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ebsDevEncryptedInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ebsDevEncryptedInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ebs_dev_encrypted.${index}.key`, value: value || '', setter: setEbsDevEncryptedInputValues, ref: ebsDevEncryptedInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ebsDevEncryptedLastIndex ? `Specifies whether encryption is enabled for the EBS volume. a maximum of 999999 items is allowed. (up to ${999999 - ebsDevEncryptedInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ebsDevEncryptedFields.length >= 2) {
                                                ebsDevEncryptedRemove(index);
                                                    
                                                ebsDevEncryptedInputValuesRef.current.splice(index, 1);
                                                    
                                                setEbsDevEncryptedInputValues((prev) => {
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
                                        disabled={ebsDevEncryptedFields.length === 1 || (index === 0 && ebsDevEncryptedFields.length >= 2)}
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
                                if (ebsDevEncryptedFields.length < 999999) {
                                    ebsDevEncryptedAppend({ key: '', value: '' });
                                    
                                    ebsDevEncryptedInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEbsDevEncryptedInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ebsDevEncryptedFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="When set, the corresponding device will not be created during instance launch." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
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
                                        helperText={index === noDeviceLastIndex ? `Specifies whether the device defined in the AMI’s block device mapping is suppressed. a maximum of 999999 items is allowed. (up to ${999999 - noDeviceInputValuesRef.current.length} more items can be added)` : undefined}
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
                                if (noDeviceFields.length < 999999) {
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
                            disabled={noDeviceFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="To configure for the Ebs Dev Tags, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ebs_dev_tags
                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />                                        
                                </Box>
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='ebs_dev_tags_for_trigger'
                            label='Ebs Dev Tags setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setEbsDevTagsSwitchValues(e.target.checked);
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
                            ebsDevTagsSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                            
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>ebs_dev_tags</span> entity</Typography>
                                            
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (ebsDevTagsCountFields.length < 999999) {
                                                    const newIndex = ebsDevTagsCountFields.length;
                            
                                                    const insertAt = ebsDevTagsFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : ebsDevTagsFields.length;
                            
                                                    ebsDevTagsInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    ebsDevTagsInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setEbsDevTagsInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    ebsDevTagsCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={ebsDevTagsCountFields.length === 999999}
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
                                        ebsDevTagsCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    <Tooltip title="These tags are applied after instance creation and cannot be used for creation-time IAM policies; use volume_tags instead for such requirements." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                        <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                ebs_dev_tags[{index}]
                                                            </Box>
                                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (ebsDevTagsCountFields.length >= 2) {
                                                                const currentValues = getValues('ebs_dev_tags');
                                                                const targetEbsDevTagsIndexes = ebsDevTagsFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetEbsDevTagsIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetEbsDevTagsIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                ebsDevTagsInputValuesRef.current = updatedValues;
                                                                setEbsDevTagsInputValues([...updatedValues]);
                                                                for (let i = ebsDevTagsFields.length - 1; i >= 0; i--) { ebsDevTagsRemove(i); }
                                                                updatedValues.forEach((item) => { ebsDevTagsAppend(item); });
                                            
                                                                ebsDevTagsCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={ebsDevTagsCountFields.length === 1 || (index === 0 && ebsDevTagsCountFields.length >= 2)}
                                                        sx={{
                                                            whiteSpace: 'nowrap',
                                                            height: 'fit-content'
                                                        }}
                                                        >
                                                            <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                                
                                                {
                                                    ebsDevTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`ebs_dev_tags.${innerField.originalIndex}.key`}
                                                                // label={'required'}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === ebsDevTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `Specifies a map of tags to assign to the device.` : undefined}
                                                                idPrefix={formId.toString()}
                                                                sx={{
                                                                    '& .MuiFormHelperText-root': {
                                                                        marginTop: '10px',
                                                                        fontSize: '0.65rem'
                                                                    }
                                                                }}
                                                            />
                                                            <ControlledTextField
                                                                name={`ebs_dev_tags.${innerField.originalIndex}.value`}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === ebsDevTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `(Up to ${50 - ebsDevTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = ebsDevTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        ebsDevTagsRemove(target.originalIndex);
                                                                        ebsDevTagsInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setEbsDevTagsInputValues((prev) => {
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
                                                                disabled={ebsDevTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && ebsDevTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = ebsDevTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 50) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                ebsDevTagsFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    ebsDevTagsFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    ebsDevTagsFields.length;
                                                        
                                                            ebsDevTagsInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            ebsDevTagsInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setEbsDevTagsInputValues((prev) => {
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
                                                    disabled={ebsDevTagsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 50}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === ebsDevTagsCountFields.length - 1 ? '20px' : '0px' }}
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

                        {/* form-end-storage */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={advancedAccoIsOpen} onChange={() => setAdvancedAccoIsOpen((prev) => !prev)} ref={advancedAccoRef}>
                
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Advanced Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="The default value is spot if not explicitly specified." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    market_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='market_type'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the market type for the instance, such as spot or capacity-block, and is required when spot options are configured."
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

                        <Tooltip title="Valid values are hibernate, stop, and terminate, with terminate as the default." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    instance_interruption_behavior
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='instance_interruption_behavior'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the behavior of the instance when a Spot Instance interruption occurs."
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

                        <Tooltip title="If not specified, the instance will use the current Spot market price." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    max_price
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='max_price'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the maximum hourly price you are willing to pay for a Spot Instance."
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

                        <Tooltip title="The default is one-time, and persistent requests are supported only when the interruption behavior is set to hibernate or stop." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    spot_instance_type
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='spot_instance_type'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the Spot Instance request type, such as one-time or persistent."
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

                        <Tooltip title="This parameter is supported only for persistent Spot Instance requests." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    valid_until
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='valid_until'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the end date of the request in UTC format (YYYY-MM-DDTHH:MM:SSZ)."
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

                        <Tooltip title="This parameter conflicts with name and cannot be used together." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    lt_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='lt_id'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the ID of the launch template to use."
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

                        <Tooltip title="This parameter conflicts with id and cannot be used together." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    lt_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='lt_name'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the name of the launch template to use."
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

                        <Tooltip title="If not specified, the default value is $Default." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    lt_version
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='lt_version'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Specifies the version of the launch template to use, which can be a specific version number, $Latest, or $Default."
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

                        <Tooltip title="This setting requires a prior successful Terraform apply to take effect in state and may not work if configured during the same operation that replaces or destroys the instance." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    force_destroy
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='force_destroy'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="Specifies whether the instance can be destroyed even when stop or termination protection is enabled."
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
    );
}, (prevProps, nextProps) => {
    return prevProps.formId === nextProps.formId;
});

export default AwsInstanceCreateForm;
