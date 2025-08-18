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

import { AwsCreateFormProps } from '../../types/AwsCreateForm'

import '../../css/nav.css';

import { GlobalContext } from '../../context/GlobalContext';
import { ToastContext } from '../../context/ToastContext';
import { ParsingContext } from '../../context/ParsingContext';
import { FormattingContext } from '../../context/FormattingContext';
import { FormFieldHandleContext } from '../../context/FormFieldHandleContext';

import { ControlledTextField } from '../../component/FormFields'

const AwsInstanceCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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
    const [baseAccoIsOpen, setBaseAccoIsOpen]       = React.useState<boolean>(false);
    const [networkAccoIsOpen, setNetworkAccoIsOpen] = React.useState<boolean>(false);
    const [storageAccoIsOpen, setStorageAccoIsOpen] = React.useState<boolean>(false);
    const [advancedAccoIsOpen, setAdvancedAccoIsOpen] = React.useState<boolean>(false);

    const serializeFormData = (formData: any, mode: string) => {
        const isDuplicateMode = mode === 'duplicate';

        const filterParams = (arr: string[]) =>
            (arr ?? []).filter((item) => item !== '' && item !== '{{__:__}}' && !/^:/.test(item));

        {/** Flag Checkers */}

        const accountId = selectedAccount.split(',')[0];
        const regionCode = selectedRegion.split(' ')[0];

        return {
            ...formData,
            account_id: accountId,
            region: regionCode,
            id: uuidv4(),

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            ebs_delete_on_termination: filterParams(serializeKeyParams(formData?.ebs_delete_on_termination)),
            ebs_device_name: isDuplicateMode || ebsDeviceNameSwitchValues ?
                filterParams(serializeKeyParams(formData?.ebs_device_name)) : [],
            ebs_encrypted: filterParams(serializeKeyParams(formData?.ebs_encrypted)),
            ebs_iops: filterParams(serializeKeyParams(formData?.ebs_iops)),
            ebs_kms_key_id: filterParams(serializeKeyParams(formData?.ebs_kms_key_id)),
            snapshot_id: filterParams(serializeKeyParams(formData?.snapshot_id)),
            ebs_tags: isDuplicateMode || ebsTagsSwitchValues ?
                filterParams(serializeKeyValueParams(formData?.ebs_tags, 'customIdArrayObjects')) : [],
            ebs_throughput: filterParams(serializeKeyParams(formData?.ebs_throughput)),
            ebs_volume_size: filterParams(serializeKeyParams(formData?.ebs_volume_size)),
            ebs_volume_type: filterParams(serializeKeyParams(formData?.ebs_volume_type)),
            ephemeral_device_name: isDuplicateMode || ephemeralDeviceNameSwitchValues ?
                filterParams(serializeKeyParams(formData?.ephemeral_device_name)) : [],
            no_device: filterParams(serializeKeyParams(formData?.no_device)),
            virtual_name: filterParams(serializeKeyParams(formData?.virtual_name)),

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
          
        return {
            ...formData,

            /** Transform into {...}[] format, validate whether the parameter for switchValues is empty, and assign an appropriate value to switchValues. */

            ebs_delete_on_termination: parseKeyValueParams(formData?.ebs_delete_on_termination),
            ebs_device_name: parseKeyValueParams(formData?.ebs_device_name),
            ebs_device_name_for_trigger: formData?.ebs_device_name.some((value: any) => isMeaningfulValue(value)),
            ebs_encrypted: parseKeyValueParams(formData?.ebs_encrypted),
            ebs_iops: parseKeyValueParams(formData?.ebs_iops),
            ebs_kms_key_id: parseKeyValueParams(formData?.ebs_kms_key_id),
            snapshot_id: parseKeyValueParams(formData?.snapshot_id),
            ebs_tags_count: parseKeyValueParams(formData?.ebs_tags, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            ebs_tags: parseKeyValueParams(formData?.ebs_tags, 'customIdArrayObjects'),
            ebs_tags_for_trigger: formData?.ebs_tags.some((value: any) => isMeaningfulValue(value)),
            ebs_throughput: parseKeyValueParams(formData?.ebs_throughput),
            ebs_volume_size: parseKeyValueParams(formData?.ebs_volume_size),
            ebs_volume_type: parseKeyValueParams(formData?.ebs_volume_type),
            ephemeral_device_name: parseKeyValueParams(formData?.ephemeral_device_name),
            ephemeral_device_name_for_trigger: formData?.ephemeral_device_name.some((value: any) => isMeaningfulValue(value)),
            no_device: parseKeyValueParams(formData?.no_device),
            virtual_name: parseKeyValueParams(formData?.virtual_name),

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: Object.keys(formData?.tags).some((value: any) => isMeaningfulValue(value))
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
            // hibernation
            // host_id
            // host_resource_group_arn
            // iam_instance_profile
            // instance_initiated_shutdown_behavior
            // market_type
            // instance_interruption_behavior
            // max_price
            // spot_instance_type
            // valid_until
            // instance_type
            // ipv6_address_count
            // ipv6_addresses
            // key_name
            // lt_id
            // lt_name
            // lt_version
            // auto_recovery
            // http_endpoint
            // http_protocol_ipv6
            // http_put_response_hop_limit
            // http_tokens
            // instance_metadata_tags
            // monitoring
            // eni_delete_on_termination
            // device_index
            // network_card_index
            // network_interface_id
            // placement_group
            // placement_partition_number
            // enable_resource_name_dns_a_record
            // enable_resource_name_dns_aaaa_record
            // hostname_type
            // private_ip
            // root_delete_on_termination
            // root_encrypted
            // root_iops
            // root_kms_key_id
            // root_throughput
            // root_volume_size
            // root_volume_type
            // root_tags
            // secondary_private_ips
            // security_groups
            // source_dest_check
            // subnet_id
            // tenancy
            // user_data
            // user_data_replace_on_change
            // volume_tags
            // vpc_security_group_ids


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

            <Accordion expanded={networkAccoIsOpen} onChange={() => setNetworkAccoIsOpen((prev) => !prev)}>
                
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Network Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>
                    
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
























                </AccordionDetails>
            </Accordion>

            <Accordion expanded={storageAccoIsOpen} onChange={() => setStorageAccoIsOpen((prev) => !prev)}>
                
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Storage Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>
                    
                    <Tooltip title="The valid values are true and false. Defaults to true." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                ebs_delete_on_termination
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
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
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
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
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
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
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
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
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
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
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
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
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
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
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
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
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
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
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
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































                </AccordionDetails>
            </Accordion>

            <Accordion expanded={advancedAccoIsOpen} onChange={() => setAdvancedAccoIsOpen((prev) => !prev)}>
                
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
                            min: 1, 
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
                                value: 1,
                                message: 'The minimum value is 1.',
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
                            min: 1, 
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
                                value: 1,
                                message: 'The minimum value is 1.',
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

                    <Tooltip title="" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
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
                        helperText="main_description"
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


{/** start */}





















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

export default AwsInstanceCreateForm;
