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

const AwsSecurityGroupCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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
    const [ingressAccoIsOpen, setIngressAccoIsOpen] = React.useState<boolean>(false);
    const [egressAccoIsOpen, setEgressAccoIsOpen] = React.useState<boolean>(false);
    const [securityAccoIsOpen, setSecurityAccoIsOpen] = React.useState<boolean>(false);




    {/** Accordion Dom Ref */}

    const baseAccoRef     = React.useRef<HTMLDivElement>(null);
    const ingressAccoRef = React.useRef<HTMLDivElement>(null);
    const egressAccoRef = React.useRef<HTMLDivElement>(null);
    const securityAccoRef = React.useRef<HTMLDivElement>(null);
    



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

            ...(location.pathname === '/aws/resource/create' && {security_group_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            ingress_protocol: filterKeepEmpty(serializeKeyParams(formData?.ingress_protocol)),
            ingress_description: filterKeepEmpty(serializeKeyParams(formData?.ingress_description)),
            egress_protocol: filterKeepEmpty(serializeKeyParams(formData?.egress_protocol)),
            egress_description: filterKeepEmpty(serializeKeyParams(formData?.egress_description)),
            ingress_from_port: filterKeepEmpty(serializeKeyParams(formData?.ingress_from_port)),
            ingress_to_port: filterKeepEmpty(serializeKeyParams(formData?.ingress_to_port)),
            egress_from_port: filterKeepEmpty(serializeKeyParams(formData?.egress_from_port)),
            egress_to_port: filterKeepEmpty(serializeKeyParams(formData?.egress_to_port)),
            ingress_self: filterKeepEmpty(serializeKeyParams(formData?.ingress_self)),
            egress_self: filterKeepEmpty(serializeKeyParams(formData?.egress_self)),
            ingress_cidr_blocks: isDuplicateMode || ingressCidrBlocksSwitchValues ?
                serializeKeyValueParams(formData?.ingress_cidr_blocks, 'customIdArrayList') : [],
            ingress_ipv6_cidr_blocks: isDuplicateMode || ingressIpv6CidrBlocksSwitchValues ?
                serializeKeyValueParams(formData?.ingress_ipv6_cidr_blocks, 'customIdArrayList') : [],
            ingress_prefix_list_ids: isDuplicateMode || ingressPrefixListIdsSwitchValues ?
                serializeKeyValueParams(formData?.ingress_prefix_list_ids, 'customIdArrayList') : [],
            egress_cidr_blocks: isDuplicateMode || egressCidrBlocksSwitchValues ?
                serializeKeyValueParams(formData?.egress_cidr_blocks, 'customIdArrayList') : [],
            egress_ipv6_cidr_blocks: isDuplicateMode || egressIpv6CidrBlocksSwitchValues ?
                serializeKeyValueParams(formData?.egress_ipv6_cidr_blocks, 'customIdArrayList') : [],
            egress_prefix_list_ids: isDuplicateMode || egressPrefixListIdsSwitchValues ?
                serializeKeyValueParams(formData?.egress_prefix_list_ids, 'customIdArrayList') : [],
            ingress_security_groups: isDuplicateMode || ingressSecurityGroupsSwitchValues ?
                serializeKeyValueParams(formData?.ingress_security_groups, 'customIdArrayList') : [],
            egress_security_groups: isDuplicateMode || egressSecurityGroupsSwitchValues ?
                serializeKeyValueParams(formData?.egress_security_groups, 'customIdArrayList') : [],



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

            ingress_protocol: parseKeyValueParams(formData?.ingress_protocol),
            ingress_description: parseKeyValueParams(formData?.ingress_description),
            egress_protocol: parseKeyValueParams(formData?.egress_protocol),
            egress_description: parseKeyValueParams(formData?.egress_description),
            ingress_from_port: parseKeyValueParams(formData?.ingress_from_port),
            ingress_to_port: parseKeyValueParams(formData?.ingress_to_port),
            egress_from_port: parseKeyValueParams(formData?.egress_from_port),
            egress_to_port: parseKeyValueParams(formData?.egress_to_port),
            ingress_self: parseKeyValueParams(formData?.ingress_self),
            egress_self: parseKeyValueParams(formData?.egress_self),
            ingress_cidr_blocks_count: parseKeyValueParams(formData?.ingress_cidr_blocks, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            ingress_cidr_blocks: parseKeyValueParams(formData?.ingress_cidr_blocks, 'customIdArrayList'),
            ingress_cidr_blocks_for_trigger: safeArray(formData?.ingress_cidr_blocks).some((value: any) => isMeaningfulValue(value)),
            ingress_ipv6_cidr_blocks_count: parseKeyValueParams(formData?.ingress_ipv6_cidr_blocks, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            ingress_ipv6_cidr_blocks: parseKeyValueParams(formData?.ingress_ipv6_cidr_blocks, 'customIdArrayList'),
            ingress_ipv6_cidr_blocks_for_trigger: safeArray(formData?.ingress_ipv6_cidr_blocks).some((value: any) => isMeaningfulValue(value)),
            ingress_prefix_list_ids_count: parseKeyValueParams(formData?.ingress_prefix_list_ids, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            ingress_prefix_list_ids: parseKeyValueParams(formData?.ingress_prefix_list_ids, 'customIdArrayList'),
            ingress_prefix_list_ids_for_trigger: safeArray(formData?.ingress_prefix_list_ids).some((value: any) => isMeaningfulValue(value)),
            egress_cidr_blocks_count: parseKeyValueParams(formData?.egress_cidr_blocks, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            egress_cidr_blocks: parseKeyValueParams(formData?.egress_cidr_blocks, 'customIdArrayList'),
            egress_cidr_blocks_for_trigger: safeArray(formData?.egress_cidr_blocks).some((value: any) => isMeaningfulValue(value)),
            egress_ipv6_cidr_blocks_count: parseKeyValueParams(formData?.egress_ipv6_cidr_blocks, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            egress_ipv6_cidr_blocks: parseKeyValueParams(formData?.egress_ipv6_cidr_blocks, 'customIdArrayList'),
            egress_ipv6_cidr_blocks_for_trigger: safeArray(formData?.egress_ipv6_cidr_blocks).some((value: any) => isMeaningfulValue(value)),
            egress_prefix_list_ids_count: parseKeyValueParams(formData?.egress_prefix_list_ids, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            egress_prefix_list_ids: parseKeyValueParams(formData?.egress_prefix_list_ids, 'customIdArrayList'),
            egress_prefix_list_ids_for_trigger: safeArray(formData?.egress_prefix_list_ids).some((value: any) => isMeaningfulValue(value)),
            ingress_security_groups_count: parseKeyValueParams(formData?.ingress_security_groups, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            ingress_security_groups: parseKeyValueParams(formData?.ingress_security_groups, 'customIdArrayList'),
            ingress_security_groups_for_trigger: safeArray(formData?.ingress_security_groups).some((value: any) => isMeaningfulValue(value)),
            egress_security_groups_count: parseKeyValueParams(formData?.egress_security_groups, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            egress_security_groups: parseKeyValueParams(formData?.egress_security_groups, 'customIdArrayList'),
            egress_security_groups_for_trigger: safeArray(formData?.egress_security_groups).some((value: any) => isMeaningfulValue(value)),



            /** Convert to boolean value (due to a library issue) */

            

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: safeArray(formData?.tags).some((value: any) => isMeaningfulValue(value))
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {

            /** Accepted types include: string, boolean, list, and object */

            description: '',
            security_group_name: '',
            name_prefix: '',
            region: '',
            vpc_id: '',
            revoke_rules_on_delete: false,
            ingress_protocol: [''],
            ingress_description: [''],
            egress_protocol: [''],
            egress_description: [''],
            ingress_from_port: [''],
            ingress_to_port: [''],
            egress_from_port: [''],
            egress_to_port: [''],
            ingress_self: [''],
            egress_self: [''],
            ingress_cidr_blocks: [''],
            ingress_ipv6_cidr_blocks: [''],
            ingress_prefix_list_ids: [''],
            ingress_security_groups: [''],
            egress_cidr_blocks: [''],
            egress_ipv6_cidr_blocks: [''],
            egress_prefix_list_ids: [''],
            egress_security_groups: [''],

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
        fields: ingressProtocolFields,
        append: ingressProtocolAppend,
        remove: ingressProtocolRemove
    } = useFieldArray({
        control,
        name: 'ingress_protocol'
    });
        
    const ingressProtocolLastIndex      = ingressProtocolFields.length - 1;
    const ingressProtocolInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ingress_protocol || [{ key: '', value: '' }]);
    const [ingressProtocolInputValues, setIngressProtocolInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ingress_protocol || [{ key: '', value: '' }]);

    // const ingressProtocolConditionalFields = (formData: any) => {
    //     return ingressProtocolSwitchValues ? 
    //         [
    //             ...formData.ingress_protocol.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ingress_protocol.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setIngressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ingressDescriptionFields,
        append: ingressDescriptionAppend,
        remove: ingressDescriptionRemove
    } = useFieldArray({
        control,
        name: 'ingress_description'
    });
        
    const ingressDescriptionLastIndex      = ingressDescriptionFields.length - 1;
    const ingressDescriptionInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ingress_description || [{ key: '', value: '' }]);
    const [ingressDescriptionInputValues, setIngressDescriptionInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ingress_description || [{ key: '', value: '' }]);

    // const ingressDescriptionConditionalFields = (formData: any) => {
    //     return ingressDescriptionSwitchValues ? 
    //         [
    //             ...formData.ingress_description.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ingress_description.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setIngressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: egressProtocolFields,
        append: egressProtocolAppend,
        remove: egressProtocolRemove
    } = useFieldArray({
        control,
        name: 'egress_protocol'
    });
        
    const egressProtocolLastIndex      = egressProtocolFields.length - 1;
    const egressProtocolInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.egress_protocol || [{ key: '', value: '' }]);
    const [egressProtocolInputValues, setEgressProtocolInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.egress_protocol || [{ key: '', value: '' }]);

    // const egressProtocolConditionalFields = (formData: any) => {
    //     return egressProtocolSwitchValues ? 
    //         [
    //             ...formData.egress_protocol.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `egress_protocol.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setEgressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: egressDescriptionFields,
        append: egressDescriptionAppend,
        remove: egressDescriptionRemove
    } = useFieldArray({
        control,
        name: 'egress_description'
    });
        
    const egressDescriptionLastIndex      = egressDescriptionFields.length - 1;
    const egressDescriptionInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.egress_description || [{ key: '', value: '' }]);
    const [egressDescriptionInputValues, setEgressDescriptionInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.egress_description || [{ key: '', value: '' }]);

    // const egressDescriptionConditionalFields = (formData: any) => {
    //     return egressDescriptionSwitchValues ? 
    //         [
    //             ...formData.egress_description.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `egress_description.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setEgressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ingressFromPortFields,
        append: ingressFromPortAppend,
        remove: ingressFromPortRemove
    } = useFieldArray({
        control,
        name: 'ingress_from_port'
    });
        
    const ingressFromPortLastIndex      = ingressFromPortFields.length - 1;
    const ingressFromPortInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ingress_from_port || [{ key: '', value: '' }]);
    const [ingressFromPortInputValues, setIngressFromPortInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ingress_from_port || [{ key: '', value: '' }]);

    // const ingressFromPortConditionalFields = (formData: any) => {
    //     return ingressFromPortSwitchValues ? 
    //         [
    //             ...formData.ingress_from_port.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ingress_from_port.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setIngressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ingressToPortFields,
        append: ingressToPortAppend,
        remove: ingressToPortRemove
    } = useFieldArray({
        control,
        name: 'ingress_to_port'
    });
        
    const ingressToPortLastIndex      = ingressToPortFields.length - 1;
    const ingressToPortInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ingress_to_port || [{ key: '', value: '' }]);
    const [ingressToPortInputValues, setIngressToPortInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ingress_to_port || [{ key: '', value: '' }]);

    // const ingressToPortConditionalFields = (formData: any) => {
    //     return ingressToPortSwitchValues ? 
    //         [
    //             ...formData.ingress_to_port.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ingress_to_port.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setIngressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: egressFromPortFields,
        append: egressFromPortAppend,
        remove: egressFromPortRemove
    } = useFieldArray({
        control,
        name: 'egress_from_port'
    });
        
    const egressFromPortLastIndex      = egressFromPortFields.length - 1;
    const egressFromPortInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.egress_from_port || [{ key: '', value: '' }]);
    const [egressFromPortInputValues, setEgressFromPortInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.egress_from_port || [{ key: '', value: '' }]);

    // const egressFromPortConditionalFields = (formData: any) => {
    //     return egressFromPortSwitchValues ? 
    //         [
    //             ...formData.egress_from_port.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `egress_from_port.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setEgressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: egressToPortFields,
        append: egressToPortAppend,
        remove: egressToPortRemove
    } = useFieldArray({
        control,
        name: 'egress_to_port'
    });
        
    const egressToPortLastIndex      = egressToPortFields.length - 1;
    const egressToPortInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.egress_to_port || [{ key: '', value: '' }]);
    const [egressToPortInputValues, setEgressToPortInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.egress_to_port || [{ key: '', value: '' }]);

    // const egressToPortConditionalFields = (formData: any) => {
    //     return egressToPortSwitchValues ? 
    //         [
    //             ...formData.egress_to_port.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `egress_to_port.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setEgressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ingressSelfFields,
        append: ingressSelfAppend,
        remove: ingressSelfRemove
    } = useFieldArray({
        control,
        name: 'ingress_self'
    });
        
    const ingressSelfLastIndex      = ingressSelfFields.length - 1;
    const ingressSelfInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ingress_self || [{ key: '', value: '' }]);
    const [ingressSelfInputValues, setIngressSelfInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ingress_self || [{ key: '', value: '' }]);

    // const ingressSelfConditionalFields = (formData: any) => {
    //     return ingressSelfSwitchValues ? 
    //         [
    //             ...formData.ingress_self.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ingress_self.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setIngressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: egressSelfFields,
        append: egressSelfAppend,
        remove: egressSelfRemove
    } = useFieldArray({
        control,
        name: 'egress_self'
    });
        
    const egressSelfLastIndex      = egressSelfFields.length - 1;
    const egressSelfInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.egress_self || [{ key: '', value: '' }]);
    const [egressSelfInputValues, setEgressSelfInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.egress_self || [{ key: '', value: '' }]);

    // const egressSelfConditionalFields = (formData: any) => {
    //     return egressSelfSwitchValues ? 
    //         [
    //             ...formData.egress_self.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `egress_self.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setEgressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ingressCidrBlocksCountFields,
        append: ingressCidrBlocksCountAppend,
        remove: ingressCidrBlocksCountRemove
    } = useFieldArray({
        control,
        name: 'ingress_cidr_blocks_count'
    });
        
    const {
        fields: ingressCidrBlocksFields,
        append: ingressCidrBlocksAppend,
        insert: ingressCidrBlocksInsert,
        remove: ingressCidrBlocksRemove
    } = useFieldArray<{
        ingress_cidr_blocks: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'ingress_cidr_blocks'>
    ({
        control,
        name: 'ingress_cidr_blocks'
    });
                            
    const ingressCidrBlocksFieldsWithOriginalIdx = ingressCidrBlocksFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const ingressCidrBlocksInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.ingress_cidr_blocks || [{ customId: 0, key: '', value: '' }]);
    const [ingressCidrBlocksInputValues, setIngressCidrBlocksInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.ingress_cidr_blocks || [{ customId: 0, key: '', value: '' }]);
    const [ingressCidrBlocksSwitchValues, setIngressCidrBlocksSwitchValues] = React.useState<boolean>(defaultFormValues?.ingress_cidr_blocks_for_trigger || false);

    // const ingressCidrBlocksConditionalFields = (formData: any) => {
    //     return ingressCidrBlocksSwitchValues ? 
    //         [
    //             ...formData.ingress_cidr_blocks.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ingress_cidr_blocks.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setIngressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ingressIpv6CidrBlocksCountFields,
        append: ingressIpv6CidrBlocksCountAppend,
        remove: ingressIpv6CidrBlocksCountRemove
    } = useFieldArray({
        control,
        name: 'ingress_ipv6_cidr_blocks_count'
    });
        
    const {
        fields: ingressIpv6CidrBlocksFields,
        append: ingressIpv6CidrBlocksAppend,
        insert: ingressIpv6CidrBlocksInsert,
        remove: ingressIpv6CidrBlocksRemove
    } = useFieldArray<{
        ingress_ipv6_cidr_blocks: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'ingress_ipv6_cidr_blocks'>
    ({
        control,
        name: 'ingress_ipv6_cidr_blocks'
    });
                            
    const ingressIpv6CidrBlocksFieldsWithOriginalIdx = ingressIpv6CidrBlocksFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const ingressIpv6CidrBlocksInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.ingress_ipv6_cidr_blocks || [{ customId: 0, key: '', value: '' }]);
    const [ingressIpv6CidrBlocksInputValues, setIngressIpv6CidrBlocksInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.ingress_ipv6_cidr_blocks || [{ customId: 0, key: '', value: '' }]);
    const [ingressIpv6CidrBlocksSwitchValues, setIngressIpv6CidrBlocksSwitchValues] = React.useState<boolean>(defaultFormValues?.ingress_ipv6_cidr_blocks_for_trigger || false);

    // const ingressIpv6CidrBlocksConditionalFields = (formData: any) => {
    //     return ingressIpv6CidrBlocksSwitchValues ? 
    //         [
    //             ...formData.ingress_ipv6_cidr_blocks.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ingress_ipv6_cidr_blocks.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setIngressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ingressPrefixListIdsCountFields,
        append: ingressPrefixListIdsCountAppend,
        remove: ingressPrefixListIdsCountRemove
    } = useFieldArray({
        control,
        name: 'ingress_prefix_list_ids_count'
    });
        
    const {
        fields: ingressPrefixListIdsFields,
        append: ingressPrefixListIdsAppend,
        insert: ingressPrefixListIdsInsert,
        remove: ingressPrefixListIdsRemove
    } = useFieldArray<{
        ingress_prefix_list_ids: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'ingress_prefix_list_ids'>
    ({
        control,
        name: 'ingress_prefix_list_ids'
    });
                            
    const ingressPrefixListIdsFieldsWithOriginalIdx = ingressPrefixListIdsFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const ingressPrefixListIdsInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.ingress_prefix_list_ids || [{ customId: 0, key: '', value: '' }]);
    const [ingressPrefixListIdsInputValues, setIngressPrefixListIdsInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.ingress_prefix_list_ids || [{ customId: 0, key: '', value: '' }]);
    const [ingressPrefixListIdsSwitchValues, setIngressPrefixListIdsSwitchValues] = React.useState<boolean>(defaultFormValues?.ingress_prefix_list_ids_for_trigger || false);

    // const ingressPrefixListIdsConditionalFields = (formData: any) => {
    //     return ingressPrefixListIdsSwitchValues ? 
    //         [
    //             ...formData.ingress_prefix_list_ids.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ingress_prefix_list_ids.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setIngressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: egressCidrBlocksCountFields,
        append: egressCidrBlocksCountAppend,
        remove: egressCidrBlocksCountRemove
    } = useFieldArray({
        control,
        name: 'egress_cidr_blocks_count'
    });
        
    const {
        fields: egressCidrBlocksFields,
        append: egressCidrBlocksAppend,
        insert: egressCidrBlocksInsert,
        remove: egressCidrBlocksRemove
    } = useFieldArray<{
        egress_cidr_blocks: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'egress_cidr_blocks'>
    ({
        control,
        name: 'egress_cidr_blocks'
    });
                            
    const egressCidrBlocksFieldsWithOriginalIdx = egressCidrBlocksFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const egressCidrBlocksInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.egress_cidr_blocks || [{ customId: 0, key: '', value: '' }]);
    const [egressCidrBlocksInputValues, setEgressCidrBlocksInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.egress_cidr_blocks || [{ customId: 0, key: '', value: '' }]);
    const [egressCidrBlocksSwitchValues, setEgressCidrBlocksSwitchValues] = React.useState<boolean>(defaultFormValues?.egress_cidr_blocks_for_trigger || false);

    // const egressCidrBlocksConditionalFields = (formData: any) => {
    //     return egressCidrBlocksSwitchValues ? 
    //         [
    //             ...formData.egress_cidr_blocks.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `egress_cidr_blocks.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setEgressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: egressIpv6CidrBlocksCountFields,
        append: egressIpv6CidrBlocksCountAppend,
        remove: egressIpv6CidrBlocksCountRemove
    } = useFieldArray({
        control,
        name: 'egress_ipv6_cidr_blocks_count'
    });
        
    const {
        fields: egressIpv6CidrBlocksFields,
        append: egressIpv6CidrBlocksAppend,
        insert: egressIpv6CidrBlocksInsert,
        remove: egressIpv6CidrBlocksRemove
    } = useFieldArray<{
        egress_ipv6_cidr_blocks: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'egress_ipv6_cidr_blocks'>
    ({
        control,
        name: 'egress_ipv6_cidr_blocks'
    });
                            
    const egressIpv6CidrBlocksFieldsWithOriginalIdx = egressIpv6CidrBlocksFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const egressIpv6CidrBlocksInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.egress_ipv6_cidr_blocks || [{ customId: 0, key: '', value: '' }]);
    const [egressIpv6CidrBlocksInputValues, setEgressIpv6CidrBlocksInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.egress_ipv6_cidr_blocks || [{ customId: 0, key: '', value: '' }]);
    const [egressIpv6CidrBlocksSwitchValues, setEgressIpv6CidrBlocksSwitchValues] = React.useState<boolean>(defaultFormValues?.egress_ipv6_cidr_blocks_for_trigger || false);

    // const egressIpv6CidrBlocksConditionalFields = (formData: any) => {
    //     return egressIpv6CidrBlocksSwitchValues ? 
    //         [
    //             ...formData.egress_ipv6_cidr_blocks.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `egress_ipv6_cidr_blocks.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setEgressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: egressPrefixListIdsCountFields,
        append: egressPrefixListIdsCountAppend,
        remove: egressPrefixListIdsCountRemove
    } = useFieldArray({
        control,
        name: 'egress_prefix_list_ids_count'
    });
        
    const {
        fields: egressPrefixListIdsFields,
        append: egressPrefixListIdsAppend,
        insert: egressPrefixListIdsInsert,
        remove: egressPrefixListIdsRemove
    } = useFieldArray<{
        egress_prefix_list_ids: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'egress_prefix_list_ids'>
    ({
        control,
        name: 'egress_prefix_list_ids'
    });
                            
    const egressPrefixListIdsFieldsWithOriginalIdx = egressPrefixListIdsFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const egressPrefixListIdsInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.egress_prefix_list_ids || [{ customId: 0, key: '', value: '' }]);
    const [egressPrefixListIdsInputValues, setEgressPrefixListIdsInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.egress_prefix_list_ids || [{ customId: 0, key: '', value: '' }]);
    const [egressPrefixListIdsSwitchValues, setEgressPrefixListIdsSwitchValues] = React.useState<boolean>(defaultFormValues?.egress_prefix_list_ids_for_trigger || false);

    // const egressPrefixListIdsConditionalFields = (formData: any) => {
    //     return egressPrefixListIdsSwitchValues ? 
    //         [
    //             ...formData.egress_prefix_list_ids.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `egress_prefix_list_ids.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setEgressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ingressSecurityGroupsCountFields,
        append: ingressSecurityGroupsCountAppend,
        remove: ingressSecurityGroupsCountRemove
    } = useFieldArray({
        control,
        name: 'ingress_security_groups_count'
    });
        
    const {
        fields: ingressSecurityGroupsFields,
        append: ingressSecurityGroupsAppend,
        insert: ingressSecurityGroupsInsert,
        remove: ingressSecurityGroupsRemove
    } = useFieldArray<{
        ingress_security_groups: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'ingress_security_groups'>
    ({
        control,
        name: 'ingress_security_groups'
    });
                            
    const ingressSecurityGroupsFieldsWithOriginalIdx = ingressSecurityGroupsFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const ingressSecurityGroupsInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.ingress_security_groups || [{ customId: 0, key: '', value: '' }]);
    const [ingressSecurityGroupsInputValues, setIngressSecurityGroupsInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.ingress_security_groups || [{ customId: 0, key: '', value: '' }]);
    const [ingressSecurityGroupsSwitchValues, setIngressSecurityGroupsSwitchValues] = React.useState<boolean>(defaultFormValues?.ingress_security_groups_for_trigger || false);

    // const ingressSecurityGroupsConditionalFields = (formData: any) => {
    //     return ingressSecurityGroupsSwitchValues ? 
    //         [
    //             ...formData.ingress_security_groups.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ingress_security_groups.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setIngressAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: egressSecurityGroupsCountFields,
        append: egressSecurityGroupsCountAppend,
        remove: egressSecurityGroupsCountRemove
    } = useFieldArray({
        control,
        name: 'egress_security_groups_count'
    });
        
    const {
        fields: egressSecurityGroupsFields,
        append: egressSecurityGroupsAppend,
        insert: egressSecurityGroupsInsert,
        remove: egressSecurityGroupsRemove
    } = useFieldArray<{
        egress_security_groups: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'egress_security_groups'>
    ({
        control,
        name: 'egress_security_groups'
    });
                            
    const egressSecurityGroupsFieldsWithOriginalIdx = egressSecurityGroupsFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const egressSecurityGroupsInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.egress_security_groups || [{ customId: 0, key: '', value: '' }]);
    const [egressSecurityGroupsInputValues, setEgressSecurityGroupsInputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.egress_security_groups || [{ customId: 0, key: '', value: '' }]);
    const [egressSecurityGroupsSwitchValues, setEgressSecurityGroupsSwitchValues] = React.useState<boolean>(defaultFormValues?.egress_security_groups_for_trigger || false);

    // const egressSecurityGroupsConditionalFields = (formData: any) => {
    //     return egressSecurityGroupsSwitchValues ? 
    //         [
    //             ...formData.egress_security_groups.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `egress_security_groups.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: setEgressAccoIsOpen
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

                

            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                // ...ingressProtocolConditionalFields(formData),
                // ...ingressDescriptionConditionalFields(formData),
                // ...egressProtocolConditionalFields(formData),
                // ...egressDescriptionConditionalFields(formData),
                // ...ingressFromPortConditionalFields(formData),
                // ...ingressToPortConditionalFields(formData),
                // ...egressFromPortConditionalFields(formData),
                // ...egressToPortConditionalFields(formData),
                // ...ingressSelfConditionalFields(formData),
                // ...egressSelfConditionalFields(formData),
                // ...ingressCidrBlocksConditionalFields(formData),
                // ...ingressIpv6CidrBlocksConditionalFields(formData),
                // ...ingressPrefixListIdsConditionalFields(formData),
                // ...egressCidrBlocksConditionalFields(formData),
                // ...egressIpv6CidrBlocksConditionalFields(formData),
                // ...egressPrefixListIdsConditionalFields(formData),
                // ...ingressSecurityGroupsConditionalFields(formData),
                // ...egressSecurityGroupsConditionalFields(formData),

                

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
                                    setIngressAccoIsOpen(true);
                                    scrollTo(ingressAccoRef);
                                }}
                            >
                                Ingress
                            </button>
                            <button
                                onClick={() => {  
                                    setEgressAccoIsOpen(true);
                                    scrollTo(egressAccoRef);
                                }}
                            >
                                Egress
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

                                    /** Sticky Side Menu Expand ALL Button */

                                    setBaseAccoIsOpen(true);
                                    setIngressAccoIsOpen(true);
                                    setEgressAccoIsOpen(true);
                                    setSecurityAccoIsOpen(true);
                                    
                                }}
                            >
                                Expand ALL
                            </button>
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Collapse ALL Button */

                                    setBaseAccoIsOpen(false);
                                    setIngressAccoIsOpen(false);
                                    setEgressAccoIsOpen(false);
                                    setSecurityAccoIsOpen(false);
                                    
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
                        title="Notice: Security Group"
                        description={
                            <>
                                The following arguments are not supported by the Describe API.<br />
                                They must be entered manually when retrieving existing resources.
                            </>
                        }
                    >
                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Default Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>name_prefix</li>
                        </ul>

                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Ingress Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>ingress_self</li>
                        </ul>

                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Egress Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>egress_self</li>
                        </ul>

                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Security Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>revoke_rules_on_delete</li>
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

                        <Tooltip title="When not specified, Terraform assigns a random, unique name automatically." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    security_group_name
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='security_group_name'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="This value defines the name of the security group and cannot be changed after creation."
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

                        <Tooltip title="It conflicts with the name attribute and only one of them may be specified." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    name_prefix
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='name_prefix'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="This attribute generates a unique security group name based on the given prefix and is immutable after creation."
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

                        <Tooltip title="For mutable classification or metadata, use tags instead." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    description
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='description'
                            // label='required'
                            label='optional'
                            control={control}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    (e.target as HTMLInputElement).blur();
                                }
                            }}
                            helperText="Changing this value requires recreating the security group."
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

                        <Tooltip title="If not provided, the security group is associated with the region’s default VPC." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    vpc_id
                                </Box>
                                <RefreshIcon
                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                    fontSize="small"
                                    onClick={() => { handleLoadResource('awsVpc'); }}
                                    titleAccess="Refresh resources"
                                />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='vpc_id'
                            control={control}
                            type='select'
                            helperText="This attribute specifies the VPC in which the security group is created, and changing it requires the resource to be recreated."
                            idPrefix={formId.toString()}
                            options={
                                [
                                    { id: '', name: 'None' },
                                    ...(defaultValues?.vpc_id ? [{ id: defaultValues.vpc_id, name: 'init' }] : []),
                                    ...(refreshResource?.awsVpc ?? []).map((entity: any) => (
                                        { id: entity?.vpc_id || '', name: entity?.tags?.Name || 'No Name' }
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

                <Accordion expanded={ingressAccoIsOpen} onChange={() => setIngressAccoIsOpen((prev) => !prev)} ref={ingressAccoRef}>
            
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Ingress Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="Supported protocol values follow the AWS IpPermission API specification and are normalized to lowercase to meet AWS API requirements." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ingress_protocol
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ingressProtocolFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ingress_protocol.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ingressProtocolInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ingressProtocolInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ingress_protocol.${index}.key`, value: value || '', setter: setIngressProtocolInputValues, ref: ingressProtocolInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ingressProtocolLastIndex ? `This field specifies the network protocol for the rule, and when set to -1 (all), both from_port and to_port must be 0. a maximum of 999 items is allowed. (up to ${999 - ingressProtocolInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ingressProtocolFields.length >= 2) {
                                                ingressProtocolRemove(index);
                                                    
                                                ingressProtocolInputValuesRef.current.splice(index, 1);
                                                    
                                                setIngressProtocolInputValues((prev) => {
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
                                        disabled={ingressProtocolFields.length === 1 || (index === 0 && ingressProtocolFields.length >= 2)}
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
                                if (ingressProtocolFields.length < 999) {
                                    ingressProtocolAppend({ key: '', value: '' });
                                    
                                    ingressProtocolInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setIngressProtocolInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ingressProtocolFields.length === 999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="It is intended for documentation purposes and does not affect rule behavior." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ingress_description
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ingressDescriptionFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ingress_description.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ingressDescriptionInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ingressDescriptionInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ingress_description.${index}.key`, value: value || '', setter: setIngressDescriptionInputValues, ref: ingressDescriptionInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ingressDescriptionLastIndex ? `This field defines a human-readable description for the ingress rule. a maximum of 999 items is allowed. (up to ${999 - ingressDescriptionInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ingressDescriptionFields.length >= 2) {
                                                ingressDescriptionRemove(index);
                                                    
                                                ingressDescriptionInputValuesRef.current.splice(index, 1);
                                                    
                                                setIngressDescriptionInputValues((prev) => {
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
                                        disabled={ingressDescriptionFields.length === 1 || (index === 0 && ingressDescriptionFields.length >= 2)}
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
                                if (ingressDescriptionFields.length < 999) {
                                    ingressDescriptionAppend({ key: '', value: '' });
                                    
                                    ingressDescriptionInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setIngressDescriptionInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ingressDescriptionFields.length === 999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="When using the icmp or icmpv6 protocol, this value represents the ICMP type number." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ingress_from_port
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ingressFromPortFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ingress_from_port.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ingressFromPortInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ingressFromPortInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ingress_from_port.${index}.key`, value: value || '', setter: setIngressFromPortInputValues, ref: ingressFromPortInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ingressFromPortLastIndex ? `This attribute specifies the starting port for the rule. a maximum of 999 items is allowed. (up to ${999 - ingressFromPortInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ingressFromPortFields.length >= 2) {
                                                ingressFromPortRemove(index);
                                                    
                                                ingressFromPortInputValuesRef.current.splice(index, 1);
                                                    
                                                setIngressFromPortInputValues((prev) => {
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
                                        disabled={ingressFromPortFields.length === 1 || (index === 0 && ingressFromPortFields.length >= 2)}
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
                                if (ingressFromPortFields.length < 999) {
                                    ingressFromPortAppend({ key: '', value: '' });
                                    
                                    ingressFromPortInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setIngressFromPortInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ingressFromPortFields.length === 999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="When using the icmp or icmpv6 protocol, this value represents the ICMP code." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ingress_to_port
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ingressToPortFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ingress_to_port.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ingressToPortInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ingressToPortInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ingress_to_port.${index}.key`, value: value || '', setter: setIngressToPortInputValues, ref: ingressToPortInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ingressToPortLastIndex ? `This attribute specifies the ending port for the rule. a maximum of 999 items is allowed. (up to ${999 - ingressToPortInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ingressToPortFields.length >= 2) {
                                                ingressToPortRemove(index);
                                                    
                                                ingressToPortInputValuesRef.current.splice(index, 1);
                                                    
                                                setIngressToPortInputValues((prev) => {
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
                                        disabled={ingressToPortFields.length === 1 || (index === 0 && ingressToPortFields.length >= 2)}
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
                                if (ingressToPortFields.length < 999) {
                                    ingressToPortAppend({ key: '', value: '' });
                                    
                                    ingressToPortInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setIngressToPortInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ingressToPortFields.length === 999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="When enabled, traffic originating from resources associated with the same security group is permitted." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ingress_self
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ingressSelfFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ingress_self.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ingressSelfInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ingressSelfInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ingress_self.${index}.key`, value: value || '', setter: setIngressSelfInputValues, ref: ingressSelfInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ingressSelfLastIndex ? `This attribute determines whether the security group itself is allowed as a source for the ingress rule. a maximum of 999 items is allowed. (up to ${999 - ingressSelfInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ingressSelfFields.length >= 2) {
                                                ingressSelfRemove(index);
                                                    
                                                ingressSelfInputValuesRef.current.splice(index, 1);
                                                    
                                                setIngressSelfInputValues((prev) => {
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
                                        disabled={ingressSelfFields.length === 1 || (index === 0 && ingressSelfFields.length >= 2)}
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
                                if (ingressSelfFields.length < 999) {
                                    ingressSelfAppend({ key: '', value: '' });
                                    
                                    ingressSelfInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setIngressSelfInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ingressSelfFields.length === 999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="To configure for the Ingress Cidr Blocks, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ingress_cidr_blocks
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />                                                        
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='ingress_cidr_blocks_for_trigger'
                            label='Ingress Cidr Blocks setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setIngressCidrBlocksSwitchValues(e.target.checked);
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
                            ingressCidrBlocksSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                            
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>ingress_cidr_blocks</span> entity</Typography>
                                            
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (ingressCidrBlocksCountFields.length < 999) {
                                                    const newIndex = ingressCidrBlocksCountFields.length;
                            
                                                    const insertAt = ingressCidrBlocksFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : ingressCidrBlocksFields.length;
                            
                                                    ingressCidrBlocksInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    ingressCidrBlocksInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setIngressCidrBlocksInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    ingressCidrBlocksCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={ingressCidrBlocksCountFields.length === 999}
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
                                        ingressCidrBlocksCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    <Tooltip title="Multiple CIDR ranges may be provided to apply the rule to more than one network range." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                        <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                ingress_cidr_blocks[{index}]
                                                            </Box>
                                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (ingressCidrBlocksCountFields.length >= 2) {
                                                                const currentValues = getValues('ingress_cidr_blocks');
                                                                const targetIngressCidrBlocksIndexes = ingressCidrBlocksFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetIngressCidrBlocksIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetIngressCidrBlocksIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                ingressCidrBlocksInputValuesRef.current = updatedValues;
                                                                setIngressCidrBlocksInputValues([...updatedValues]);
                                                                for (let i = ingressCidrBlocksFields.length - 1; i >= 0; i--) { ingressCidrBlocksRemove(i); }
                                                                updatedValues.forEach((item) => { ingressCidrBlocksAppend(item); });
                                            
                                                                ingressCidrBlocksCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={ingressCidrBlocksCountFields.length === 1 || (index === 0 && ingressCidrBlocksCountFields.length >= 2)}
                                                        sx={{
                                                            whiteSpace: 'nowrap',
                                                            height: 'fit-content'
                                                        }}
                                                        >
                                                            <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                                
                                                {
                                                    ingressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`ingress_cidr_blocks.${innerField.originalIndex}.key`}
                                                                // label={'required'}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === ingressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `This attribute specifies the list of CIDR blocks used to define the traffic source or destination. (Up to ${999 - ingressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = ingressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        ingressCidrBlocksRemove(target.originalIndex);
                                                                        ingressCidrBlocksInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setIngressCidrBlocksInputValues((prev) => {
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
                                                                disabled={ingressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && ingressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = ingressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 999) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                ingressCidrBlocksFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    ingressCidrBlocksFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    ingressCidrBlocksFields.length;
                                                        
                                                            ingressCidrBlocksInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            ingressCidrBlocksInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setIngressCidrBlocksInputValues((prev) => {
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
                                                    disabled={ingressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 999}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === ingressCidrBlocksCountFields.length - 1 ? '20px' : '0px' }}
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

                        <Tooltip title="To configure for the Ingress Ipv6 Cidr Blocks, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ingress_ipv6_cidr_blocks
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='ingress_ipv6_cidr_blocks_for_trigger'
                            label='Ingress Ipv6 Cidr Blocks setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setIngressIpv6CidrBlocksSwitchValues(e.target.checked);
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
                            ingressIpv6CidrBlocksSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                            
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>ingress_ipv6_cidr_blocks</span> entity</Typography>
                                            
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (ingressIpv6CidrBlocksCountFields.length < 999) {
                                                    const newIndex = ingressIpv6CidrBlocksCountFields.length;
                            
                                                    const insertAt = ingressIpv6CidrBlocksFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : ingressIpv6CidrBlocksFields.length;
                            
                                                    ingressIpv6CidrBlocksInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    ingressIpv6CidrBlocksInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setIngressIpv6CidrBlocksInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    ingressIpv6CidrBlocksCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={ingressIpv6CidrBlocksCountFields.length === 999}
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
                                        ingressIpv6CidrBlocksCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    <Tooltip title="Multiple IPv6 ranges may be provided to apply the rule to more than one network range." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                        <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                ingress_ipv6_cidr_blocks[{index}]
                                                            </Box>
                                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (ingressIpv6CidrBlocksCountFields.length >= 2) {
                                                                const currentValues = getValues('ingress_ipv6_cidr_blocks');
                                                                const targetIngressIpv6CidrBlocksIndexes = ingressIpv6CidrBlocksFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetIngressIpv6CidrBlocksIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetIngressIpv6CidrBlocksIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                ingressIpv6CidrBlocksInputValuesRef.current = updatedValues;
                                                                setIngressIpv6CidrBlocksInputValues([...updatedValues]);
                                                                for (let i = ingressIpv6CidrBlocksFields.length - 1; i >= 0; i--) { ingressIpv6CidrBlocksRemove(i); }
                                                                updatedValues.forEach((item) => { ingressIpv6CidrBlocksAppend(item); });
                                            
                                                                ingressIpv6CidrBlocksCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={ingressIpv6CidrBlocksCountFields.length === 1 || (index === 0 && ingressIpv6CidrBlocksCountFields.length >= 2)}
                                                        sx={{
                                                            whiteSpace: 'nowrap',
                                                            height: 'fit-content'
                                                        }}
                                                        >
                                                            <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                                
                                                {
                                                    ingressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`ingress_ipv6_cidr_blocks.${innerField.originalIndex}.key`}
                                                                // label={'required'}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === ingressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `This attribute specifies the list of IPv6 CIDR blocks used to define the traffic source or destination. (Up to ${999 - ingressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = ingressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        ingressIpv6CidrBlocksRemove(target.originalIndex);
                                                                        ingressIpv6CidrBlocksInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setIngressIpv6CidrBlocksInputValues((prev) => {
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
                                                                disabled={ingressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && ingressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = ingressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 999) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                ingressIpv6CidrBlocksFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    ingressIpv6CidrBlocksFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    ingressIpv6CidrBlocksFields.length;
                                                        
                                                            ingressIpv6CidrBlocksInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            ingressIpv6CidrBlocksInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setIngressIpv6CidrBlocksInputValues((prev) => {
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
                                                    disabled={ingressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 999}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === ingressIpv6CidrBlocksCountFields.length - 1 ? '20px' : '0px' }}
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

                        <Tooltip title="To configure for the Ingress Prefix List Ids, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ingress_prefix_list_ids
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='ingress_prefix_list_ids_for_trigger'
                            label='Ingress Prefix List Ids setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setIngressPrefixListIdsSwitchValues(e.target.checked);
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
                            ingressPrefixListIdsSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                            
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>ingress_prefix_list_ids</span> entity</Typography>
                                            
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (ingressPrefixListIdsCountFields.length < 999) {
                                                    const newIndex = ingressPrefixListIdsCountFields.length;
                            
                                                    const insertAt = ingressPrefixListIdsFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : ingressPrefixListIdsFields.length;
                            
                                                    ingressPrefixListIdsInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    ingressPrefixListIdsInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setIngressPrefixListIdsInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    ingressPrefixListIdsCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={ingressPrefixListIdsCountFields.length === 999}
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
                                        ingressPrefixListIdsCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    <Tooltip title="Prefix lists allow grouping and reusing managed network ranges across multiple rules." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                        <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                ingress_prefix_list_ids[{index}]
                                                            </Box>
                                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (ingressPrefixListIdsCountFields.length >= 2) {
                                                                const currentValues = getValues('ingress_prefix_list_ids');
                                                                const targetIngressPrefixListIdsIndexes = ingressPrefixListIdsFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetIngressPrefixListIdsIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetIngressPrefixListIdsIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                ingressPrefixListIdsInputValuesRef.current = updatedValues;
                                                                setIngressPrefixListIdsInputValues([...updatedValues]);
                                                                for (let i = ingressPrefixListIdsFields.length - 1; i >= 0; i--) { ingressPrefixListIdsRemove(i); }
                                                                updatedValues.forEach((item) => { ingressPrefixListIdsAppend(item); });
                                            
                                                                ingressPrefixListIdsCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={ingressPrefixListIdsCountFields.length === 1 || (index === 0 && ingressPrefixListIdsCountFields.length >= 2)}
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
                                                    ingressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`ingress_prefix_list_ids.${innerField.originalIndex}.key`}
                                                                // label={'required'}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === ingressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `This attribute specifies the list of prefix list IDs used to define the traffic source or destination. (Up to ${999 - ingressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = ingressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        ingressPrefixListIdsRemove(target.originalIndex);
                                                                        ingressPrefixListIdsInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setIngressPrefixListIdsInputValues((prev) => {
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
                                                                disabled={ingressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && ingressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = ingressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 999) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                ingressPrefixListIdsFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    ingressPrefixListIdsFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    ingressPrefixListIdsFields.length;
                                                        
                                                            ingressPrefixListIdsInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            ingressPrefixListIdsInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setIngressPrefixListIdsInputValues((prev) => {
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
                                                    disabled={ingressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 999}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === ingressPrefixListIdsCountFields.length - 1 ? '20px' : '0px' }}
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

                        <Tooltip title="To configure for the Ingress Security Groups, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ingress_security_groups
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='ingress_security_groups_for_trigger'
                            label='Ingress Security Groups setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setIngressSecurityGroupsSwitchValues(e.target.checked);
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
                            ingressSecurityGroupsSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                            
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>ingress_security_groups</span> entity</Typography>
                                            
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (ingressSecurityGroupsCountFields.length < 999) {
                                                    const newIndex = ingressSecurityGroupsCountFields.length;
                            
                                                    const insertAt = ingressSecurityGroupsFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : ingressSecurityGroupsFields.length;
                            
                                                    ingressSecurityGroupsInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    ingressSecurityGroupsInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setIngressSecurityGroupsInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    ingressSecurityGroupsCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={ingressSecurityGroupsCountFields.length === 999}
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
                                        ingressSecurityGroupsCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">

                                                    <Tooltip 
                                                        title={
                                                            refreshResource?.awsSecurityGroup ?
                                                                ( 
                                                                    (refreshResource?.awsSecurityGroup ?? [])
                                                                        .map((entity: any) => 
                                                                            `${entity?.tags?.Name || 'No Name'} (${entity?.security_group_id || ''})`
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
                                                        <Box display="flex" alignItems="center" width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                                ingress_security_groups[{index}]
                                                            </Box>
                                                            <RefreshIcon
                                                                style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                                fontSize="small"
                                                                onClick={() => { handleLoadResource('awsSecurityGroup'); }}
                                                                titleAccess="Refresh resources"
                                                            />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (ingressSecurityGroupsCountFields.length >= 2) {
                                                                const currentValues = getValues('ingress_security_groups');
                                                                const targetIngressSecurityGroupsIndexes = ingressSecurityGroupsFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetIngressSecurityGroupsIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetIngressSecurityGroupsIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                ingressSecurityGroupsInputValuesRef.current = updatedValues;
                                                                setIngressSecurityGroupsInputValues([...updatedValues]);
                                                                for (let i = ingressSecurityGroupsFields.length - 1; i >= 0; i--) { ingressSecurityGroupsRemove(i); }
                                                                updatedValues.forEach((item) => { ingressSecurityGroupsAppend(item); });
                                            
                                                                ingressSecurityGroupsCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={ingressSecurityGroupsCountFields.length === 1 || (index === 0 && ingressSecurityGroupsCountFields.length >= 2)}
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
                                                    ingressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`ingress_security_groups.${innerField.originalIndex}.key`}
                                                                // label={'required'}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === ingressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `This field specifies an optional list of security groups, where each entry may be provided either as a group ID or as a group name. (Up to ${999 - ingressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = ingressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        ingressSecurityGroupsRemove(target.originalIndex);
                                                                        ingressSecurityGroupsInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setIngressSecurityGroupsInputValues((prev) => {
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
                                                                disabled={ingressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && ingressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = ingressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 999) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                ingressSecurityGroupsFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    ingressSecurityGroupsFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    ingressSecurityGroupsFields.length;
                                                        
                                                            ingressSecurityGroupsInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            ingressSecurityGroupsInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setIngressSecurityGroupsInputValues((prev) => {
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
                                                    disabled={ingressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 999}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === ingressSecurityGroupsCountFields.length - 1 ? '20px' : '0px' }}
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

                        {/* form-end-ingress */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={egressAccoIsOpen} onChange={() => setEgressAccoIsOpen((prev) => !prev)} ref={egressAccoRef}>
            
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Egress Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="Supported protocol values follow the AWS IpPermission API specification and are normalized to lowercase to comply with AWS API requirements, particularly when using older Terraform versions." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    egress_protocol
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            egressProtocolFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`egress_protocol.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            egressProtocolInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = egressProtocolInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `egress_protocol.${index}.key`, value: value || '', setter: setEgressProtocolInputValues, ref: egressProtocolInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === egressProtocolLastIndex ? `This attribute specifies the protocol for the rule, and when set to -1 (all), both from_port and to_port must be 0. a maximum of 999 items is allowed. (up to ${999 - egressProtocolInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (egressProtocolFields.length >= 2) {
                                                egressProtocolRemove(index);
                                                    
                                                egressProtocolInputValuesRef.current.splice(index, 1);
                                                    
                                                setEgressProtocolInputValues((prev) => {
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
                                        disabled={egressProtocolFields.length === 1 || (index === 0 && egressProtocolFields.length >= 2)}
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
                                if (egressProtocolFields.length < 999) {
                                    egressProtocolAppend({ key: '', value: '' });
                                    
                                    egressProtocolInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEgressProtocolInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={egressProtocolFields.length === 999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="It is intended for documentation purposes only and does not affect traffic behavior." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    egress_description
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            egressDescriptionFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`egress_description.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            egressDescriptionInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = egressDescriptionInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `egress_description.${index}.key`, value: value || '', setter: setEgressDescriptionInputValues, ref: egressDescriptionInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === egressDescriptionLastIndex ? `This field defines a human-readable description for the egress rule. a maximum of 999 items is allowed. (up to ${999 - egressDescriptionInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (egressDescriptionFields.length >= 2) {
                                                egressDescriptionRemove(index);
                                                    
                                                egressDescriptionInputValuesRef.current.splice(index, 1);
                                                    
                                                setEgressDescriptionInputValues((prev) => {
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
                                        disabled={egressDescriptionFields.length === 1 || (index === 0 && egressDescriptionFields.length >= 2)}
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
                                if (egressDescriptionFields.length < 999) {
                                    egressDescriptionAppend({ key: '', value: '' });
                                    
                                    egressDescriptionInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEgressDescriptionInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={egressDescriptionFields.length === 999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="When the protocol is set to icmp, this value represents the ICMP type number." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    egress_from_port
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            egressFromPortFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`egress_from_port.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            egressFromPortInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = egressFromPortInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `egress_from_port.${index}.key`, value: value || '', setter: setEgressFromPortInputValues, ref: egressFromPortInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === egressFromPortLastIndex ? `This attribute specifies the starting port for the rule. a maximum of 999 items is allowed. (up to ${999 - egressFromPortInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (egressFromPortFields.length >= 2) {
                                                egressFromPortRemove(index);
                                                    
                                                egressFromPortInputValuesRef.current.splice(index, 1);
                                                    
                                                setEgressFromPortInputValues((prev) => {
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
                                        disabled={egressFromPortFields.length === 1 || (index === 0 && egressFromPortFields.length >= 2)}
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
                                if (egressFromPortFields.length < 999) {
                                    egressFromPortAppend({ key: '', value: '' });
                                    
                                    egressFromPortInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEgressFromPortInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={egressFromPortFields.length === 999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="When the protocol is set to icmp, this value represents the ICMP code." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    egress_to_port
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            egressToPortFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`egress_to_port.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            egressToPortInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = egressToPortInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `egress_to_port.${index}.key`, value: value || '', setter: setEgressToPortInputValues, ref: egressToPortInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === egressToPortLastIndex ? `This attribute specifies the ending port for the rule. a maximum of 999 items is allowed. (up to ${999 - egressToPortInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (egressToPortFields.length >= 2) {
                                                egressToPortRemove(index);
                                                    
                                                egressToPortInputValuesRef.current.splice(index, 1);
                                                    
                                                setEgressToPortInputValues((prev) => {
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
                                        disabled={egressToPortFields.length === 1 || (index === 0 && egressToPortFields.length >= 2)}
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
                                if (egressToPortFields.length < 999) {
                                    egressToPortAppend({ key: '', value: '' });
                                    
                                    egressToPortInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEgressToPortInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={egressToPortFields.length === 999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="When enabled, traffic destined for resources associated with the same security group is permitted." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    egress_self
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            egressSelfFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`egress_self.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            egressSelfInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = egressSelfInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `egress_self.${index}.key`, value: value || '', setter: setEgressSelfInputValues, ref: egressSelfInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === egressSelfLastIndex ? `This attribute determines whether the security group itself is allowed as a destination for the egress rule. a maximum of 999 items is allowed. (up to ${999 - egressSelfInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (egressSelfFields.length >= 2) {
                                                egressSelfRemove(index);
                                                    
                                                egressSelfInputValuesRef.current.splice(index, 1);
                                                    
                                                setEgressSelfInputValues((prev) => {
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
                                        disabled={egressSelfFields.length === 1 || (index === 0 && egressSelfFields.length >= 2)}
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
                                if (egressSelfFields.length < 999) {
                                    egressSelfAppend({ key: '', value: '' });
                                    
                                    egressSelfInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEgressSelfInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={egressSelfFields.length === 999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="To configure for the Egress Cidr Blocks, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    egress_cidr_blocks
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />                                                        
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='egress_cidr_blocks_for_trigger'
                            label='Egress Cidr Blocks setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setEgressCidrBlocksSwitchValues(e.target.checked);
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
                            egressCidrBlocksSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                            
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>egress_cidr_blocks</span> entity</Typography>
                                            
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (egressCidrBlocksCountFields.length < 999) {
                                                    const newIndex = egressCidrBlocksCountFields.length;
                            
                                                    const insertAt = egressCidrBlocksFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : egressCidrBlocksFields.length;
                            
                                                    egressCidrBlocksInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    egressCidrBlocksInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setEgressCidrBlocksInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    egressCidrBlocksCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={egressCidrBlocksCountFields.length === 999}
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
                                        egressCidrBlocksCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    <Tooltip title="Multiple CIDR ranges may be provided to apply the rule to more than one network range." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                        <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                egress_cidr_blocks[{index}]
                                                            </Box>
                                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (egressCidrBlocksCountFields.length >= 2) {
                                                                const currentValues = getValues('egress_cidr_blocks');
                                                                const targetEgressCidrBlocksIndexes = egressCidrBlocksFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetEgressCidrBlocksIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetEgressCidrBlocksIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                egressCidrBlocksInputValuesRef.current = updatedValues;
                                                                setEgressCidrBlocksInputValues([...updatedValues]);
                                                                for (let i = egressCidrBlocksFields.length - 1; i >= 0; i--) { egressCidrBlocksRemove(i); }
                                                                updatedValues.forEach((item) => { egressCidrBlocksAppend(item); });
                                            
                                                                egressCidrBlocksCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={egressCidrBlocksCountFields.length === 1 || (index === 0 && egressCidrBlocksCountFields.length >= 2)}
                                                        sx={{
                                                            whiteSpace: 'nowrap',
                                                            height: 'fit-content'
                                                        }}
                                                        >
                                                            <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                                
                                                {
                                                    egressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`egress_cidr_blocks.${innerField.originalIndex}.key`}
                                                                // label={'required'}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === egressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `This attribute specifies the list of CIDR blocks used to define the traffic source or destination. (Up to ${999 - egressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = egressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        egressCidrBlocksRemove(target.originalIndex);
                                                                        egressCidrBlocksInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setEgressCidrBlocksInputValues((prev) => {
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
                                                                disabled={egressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && egressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = egressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 999) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                egressCidrBlocksFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    egressCidrBlocksFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    egressCidrBlocksFields.length;
                                                        
                                                            egressCidrBlocksInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            egressCidrBlocksInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setEgressCidrBlocksInputValues((prev) => {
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
                                                    disabled={egressCidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 999}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === egressCidrBlocksCountFields.length - 1 ? '20px' : '0px' }}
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

                        <Tooltip title="To configure for the Egress Ipv6 Cidr Blocks, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    egress_ipv6_cidr_blocks
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />                                                        
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='egress_ipv6_cidr_blocks_for_trigger'
                            label='Egress Ipv6 Cidr Blocks setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setEgressIpv6CidrBlocksSwitchValues(e.target.checked);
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
                            egressIpv6CidrBlocksSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                            
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>egress_ipv6_cidr_blocks</span> entity</Typography>
                                            
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (egressIpv6CidrBlocksCountFields.length < 999) {
                                                    const newIndex = egressIpv6CidrBlocksCountFields.length;
                            
                                                    const insertAt = egressIpv6CidrBlocksFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : egressIpv6CidrBlocksFields.length;
                            
                                                    egressIpv6CidrBlocksInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    egressIpv6CidrBlocksInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setEgressIpv6CidrBlocksInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    egressIpv6CidrBlocksCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={egressIpv6CidrBlocksCountFields.length === 999}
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
                                        egressIpv6CidrBlocksCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    <Tooltip title="Multiple IPv6 ranges may be provided to apply the rule to more than one network range." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                        <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                egress_ipv6_cidr_blocks[{index}]
                                                            </Box>
                                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (egressIpv6CidrBlocksCountFields.length >= 2) {
                                                                const currentValues = getValues('egress_ipv6_cidr_blocks');
                                                                const targetEgressIpv6CidrBlocksIndexes = egressIpv6CidrBlocksFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetEgressIpv6CidrBlocksIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetEgressIpv6CidrBlocksIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                egressIpv6CidrBlocksInputValuesRef.current = updatedValues;
                                                                setEgressIpv6CidrBlocksInputValues([...updatedValues]);
                                                                for (let i = egressIpv6CidrBlocksFields.length - 1; i >= 0; i--) { egressIpv6CidrBlocksRemove(i); }
                                                                updatedValues.forEach((item) => { egressIpv6CidrBlocksAppend(item); });
                                            
                                                                egressIpv6CidrBlocksCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={egressIpv6CidrBlocksCountFields.length === 1 || (index === 0 && egressIpv6CidrBlocksCountFields.length >= 2)}
                                                        sx={{
                                                            whiteSpace: 'nowrap',
                                                            height: 'fit-content'
                                                        }}
                                                        >
                                                            <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                                
                                                {
                                                    egressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`egress_ipv6_cidr_blocks.${innerField.originalIndex}.key`}
                                                                // label={'required'}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === egressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `This attribute specifies the list of IPv6 CIDR blocks used to define the traffic source or destination. (Up to ${999 - egressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = egressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        egressIpv6CidrBlocksRemove(target.originalIndex);
                                                                        egressIpv6CidrBlocksInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setEgressIpv6CidrBlocksInputValues((prev) => {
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
                                                                disabled={egressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && egressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = egressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 999) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                egressIpv6CidrBlocksFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    egressIpv6CidrBlocksFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    egressIpv6CidrBlocksFields.length;
                                                        
                                                            egressIpv6CidrBlocksInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            egressIpv6CidrBlocksInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setEgressIpv6CidrBlocksInputValues((prev) => {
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
                                                    disabled={egressIpv6CidrBlocksFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 999}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === egressIpv6CidrBlocksCountFields.length - 1 ? '20px' : '0px' }}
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

                        <Tooltip title="To configure for the Egress Prefix List Ids, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    egress_prefix_list_ids
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='egress_prefix_list_ids_for_trigger'
                            label='Egress Prefix List Ids setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setEgressPrefixListIdsSwitchValues(e.target.checked);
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
                            egressPrefixListIdsSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                            
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>egress_prefix_list_ids</span> entity</Typography>
                                            
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (egressPrefixListIdsCountFields.length < 999) {
                                                    const newIndex = egressPrefixListIdsCountFields.length;
                            
                                                    const insertAt = egressPrefixListIdsFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : egressPrefixListIdsFields.length;
                            
                                                    egressPrefixListIdsInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    egressPrefixListIdsInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setEgressPrefixListIdsInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    egressPrefixListIdsCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={egressPrefixListIdsCountFields.length === 999}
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
                                        egressPrefixListIdsCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    <Tooltip title="Prefix lists provide a reusable way to reference managed network ranges." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                        <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                egress_prefix_list_ids[{index}]
                                                            </Box>
                                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (egressPrefixListIdsCountFields.length >= 2) {
                                                                const currentValues = getValues('egress_prefix_list_ids');
                                                                const targetEgressPrefixListIdsIndexes = egressPrefixListIdsFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetEgressPrefixListIdsIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetEgressPrefixListIdsIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                egressPrefixListIdsInputValuesRef.current = updatedValues;
                                                                setEgressPrefixListIdsInputValues([...updatedValues]);
                                                                for (let i = egressPrefixListIdsFields.length - 1; i >= 0; i--) { egressPrefixListIdsRemove(i); }
                                                                updatedValues.forEach((item) => { egressPrefixListIdsAppend(item); });
                                            
                                                                egressPrefixListIdsCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={egressPrefixListIdsCountFields.length === 1 || (index === 0 && egressPrefixListIdsCountFields.length >= 2)}
                                                        sx={{
                                                            whiteSpace: 'nowrap',
                                                            height: 'fit-content'
                                                        }}
                                                        >
                                                            <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                                
                                                {
                                                    egressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`egress_prefix_list_ids.${innerField.originalIndex}.key`}
                                                                // label={'required'}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === egressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `This attribute specifies the list of prefix list IDs used to define the traffic source or destination. (Up to ${999 - egressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = egressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        egressPrefixListIdsRemove(target.originalIndex);
                                                                        egressPrefixListIdsInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setEgressPrefixListIdsInputValues((prev) => {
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
                                                                disabled={egressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && egressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = egressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 999) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                egressPrefixListIdsFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    egressPrefixListIdsFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    egressPrefixListIdsFields.length;
                                                        
                                                            egressPrefixListIdsInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            egressPrefixListIdsInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setEgressPrefixListIdsInputValues((prev) => {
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
                                                    disabled={egressPrefixListIdsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 999}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === egressPrefixListIdsCountFields.length - 1 ? '20px' : '0px' }}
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

                        <Tooltip title="To configure for the Egress Security Groups, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    egress_security_groups
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                        
                        <ControlledTextField
                            name='egress_security_groups_for_trigger'
                            label='Egress Security Groups setting'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setEgressSecurityGroupsSwitchValues(e.target.checked);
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
                            egressSecurityGroupsSwitchValues ? (
                                <>
                                    <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                            
                                        <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>egress_security_groups</span> entity</Typography>
                                            
                                        <IconButton 
                                            onClick={() => {
                                                const activeElement = document.activeElement as HTMLElement | null;
                            
                                                if (egressSecurityGroupsCountFields.length < 999) {
                                                    const newIndex = egressSecurityGroupsCountFields.length;
                            
                                                    const insertAt = egressSecurityGroupsFields.findIndex((f) => Number(f.customId) > newIndex);
                                                    const targetInsertIndex = insertAt !== -1 ? insertAt : egressSecurityGroupsFields.length;
                            
                                                    egressSecurityGroupsInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                    egressSecurityGroupsInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    setEgressSecurityGroupsInputValues((prev) => {
                                                        const newArr = [...prev];
                                                        newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                        return newArr;
                                                    });
                                
                                                    egressSecurityGroupsCountAppend({ key: '', value: '' });
                                                }
                                
                                                setTimeout(() => {
                                                    if (activeElement) {
                                                        activeElement.focus();
                                                    }
                                                }, 0);
                                            }}
                                            disabled={egressSecurityGroupsCountFields.length === 999}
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
                                        egressSecurityGroupsCountFields.map((field, index) => (
                                            <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                
                                                <Box display="flex" alignItems="center">
                                    
                                                    <Tooltip 
                                                        title={
                                                            refreshResource?.awsSecurityGroup ?
                                                                ( 
                                                                    (refreshResource?.awsSecurityGroup ?? [])
                                                                        .map((entity: any) => 
                                                                            `${entity?.tags?.Name || 'No Name'} (${entity?.security_group_id || ''})`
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
                                                        <Box display="flex" alignItems="center" width="100%">
                                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                                egress_security_groups[{index}]
                                                            </Box>
                                                            <RefreshIcon
                                                                style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                                fontSize="small"
                                                                onClick={() => { handleLoadResource('awsSecurityGroup'); }}
                                                                titleAccess="Refresh resources"
                                                            />
                                                        </Box>
                                                    </Tooltip>
                                    
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if (egressSecurityGroupsCountFields.length >= 2) {
                                                                const currentValues = getValues('egress_security_groups');
                                                                const targetEgressSecurityGroupsIndexes = egressSecurityGroupsFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                            
                                                                let updatedValues = [...currentValues];
                                                                for (let i = targetEgressSecurityGroupsIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetEgressSecurityGroupsIndexes[i], 1) }
                                                                updatedValues = shiftKeys(index, updatedValues);
                                            
                                                                egressSecurityGroupsInputValuesRef.current = updatedValues;
                                                                setEgressSecurityGroupsInputValues([...updatedValues]);
                                                                for (let i = egressSecurityGroupsFields.length - 1; i >= 0; i--) { egressSecurityGroupsRemove(i); }
                                                                updatedValues.forEach((item) => { egressSecurityGroupsAppend(item); });
                                            
                                                                egressSecurityGroupsCountRemove(index);
                                                            }
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={egressSecurityGroupsCountFields.length === 1 || (index === 0 && egressSecurityGroupsCountFields.length >= 2)}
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
                                                    egressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                        <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`egress_security_groups.${innerField.originalIndex}.key`}
                                                                // label={'required'}
                                                                label={'optional'}
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={innerIndex === egressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `This field defines an optional list of security groups that may be specified either by group name or by group ID. (Up to ${999 - egressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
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
                                                    
                                                                    const filteredWithOriginalIdx = egressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                    const target = filteredWithOriginalIdx[innerIndex];
                                                        
                                                                    if (target && filteredWithOriginalIdx.length >= 2) {
                                                                        egressSecurityGroupsRemove(target.originalIndex);
                                                                        egressSecurityGroupsInputValuesRef.current.splice(target.originalIndex, 1);
                                                                        setEgressSecurityGroupsInputValues((prev) => {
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
                                                                disabled={egressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && egressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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
                                                
                                                        const filteredWithOriginalIdx = egressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                
                                                        if (filteredWithOriginalIdx.length < 999) {
                                                            const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                :
                                                                egressSecurityGroupsFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                    egressSecurityGroupsFields.findIndex((field) => Number(field.customId) > index)
                                                                    :
                                                                    egressSecurityGroupsFields.length;
                                                        
                                                            egressSecurityGroupsInsert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                            
                                                            egressSecurityGroupsInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                    
                                                            setEgressSecurityGroupsInputValues((prev) => {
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
                                                    disabled={egressSecurityGroupsFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === 999}
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === egressSecurityGroupsCountFields.length - 1 ? '20px' : '0px' }}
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

                        {/* form-end-egress */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={securityAccoIsOpen} onChange={() => setSecurityAccoIsOpen((prev) => !prev)} ref={securityAccoRef}>
            
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Security Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="This option is typically unnecessary but can be useful for services that automatically add rules, such as Amazon EMR, where cyclic dependencies may otherwise prevent deletion." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    revoke_rules_on_delete
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        <ControlledTextField
                            name='revoke_rules_on_delete'
                            // label='required'
                            label='optional'
                            control={control}
                            helperText="When enabled, Terraform revokes all ingress and egress rules associated with the security group before deleting the resource."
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

                        {/* form-end-security */}
                        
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

export default AwsSecurityGroupCreateForm;
