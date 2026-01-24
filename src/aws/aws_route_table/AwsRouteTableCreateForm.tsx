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

const AwsRouteTableCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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
    const [destinationAccoIsOpen, setDestinationAccoIsOpen] = React.useState<boolean>(false);
    const [targetAccoIsOpen, setTargetAccoIsOpen] = React.useState<boolean>(false);
    const [advancedAccoIsOpen, setAdvancedAccoIsOpen] = React.useState<boolean>(false);




    {/** Accordion Dom Ref */}

    const baseAccoRef     = React.useRef<HTMLDivElement>(null);
    const destinationAccoRef = React.useRef<HTMLDivElement>(null);
    const targetAccoRef = React.useRef<HTMLDivElement>(null);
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

            ...(location.pathname === '/aws/resource/create' && {route_table_id: `create-only-${uuidv4().replace(/-/g, "").substring(0, 17)}`}), 

            /** Transform useFieldArray data and conditionally export values (default or actual values) */

            propagating_vgws: filterParams(serializeKeyParams(formData?.propagating_vgws)),
            cidr_block: filterKeepEmpty(serializeKeyParams(formData?.cidr_block)),
            ipv6_cidr_block: filterKeepEmpty(serializeKeyParams(formData?.ipv6_cidr_block)),
            destination_prefix_list_id: filterKeepEmpty(serializeKeyParams(formData?.destination_prefix_list_id)),
            carrier_gateway_id: filterKeepEmpty(serializeKeyParams(formData?.carrier_gateway_id)),
            core_network_arn: filterKeepEmpty(serializeKeyParams(formData?.core_network_arn)),
            egress_only_gateway_id: filterKeepEmpty(serializeKeyParams(formData?.egress_only_gateway_id)),
            gateway_id: filterKeepEmpty(serializeKeyParams(formData?.gateway_id)),
            local_gateway_id: filterKeepEmpty(serializeKeyParams(formData?.local_gateway_id)),
            network_interface_id: filterKeepEmpty(serializeKeyParams(formData?.network_interface_id)),
            vpc_peering_connection_id: filterKeepEmpty(serializeKeyParams(formData?.vpc_peering_connection_id)),
            nat_gateway_id: filterKeepEmpty(serializeKeyParams(formData?.nat_gateway_id)),
            transit_gateway_id: filterKeepEmpty(serializeKeyParams(formData?.transit_gateway_id)),
            vpc_endpoint_id: filterKeepEmpty(serializeKeyParams(formData?.vpc_endpoint_id)),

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

            vpc_endpoint_id: parseKeyValueParams(formData?.vpc_endpoint_id),
            propagating_vgws: parseKeyValueParams(formData?.propagating_vgws),
            cidr_block: parseKeyValueParams(formData?.cidr_block),
            ipv6_cidr_block: parseKeyValueParams(formData?.ipv6_cidr_block),
            destination_prefix_list_id: parseKeyValueParams(formData?.destination_prefix_list_id),
            carrier_gateway_id: parseKeyValueParams(formData?.carrier_gateway_id),
            core_network_arn: parseKeyValueParams(formData?.core_network_arn),
            egress_only_gateway_id: parseKeyValueParams(formData?.egress_only_gateway_id),
            gateway_id: parseKeyValueParams(formData?.gateway_id),
            local_gateway_id: parseKeyValueParams(formData?.local_gateway_id),
            network_interface_id: parseKeyValueParams(formData?.network_interface_id),
            vpc_peering_connection_id: parseKeyValueParams(formData?.vpc_peering_connection_id),
            nat_gateway_id: parseKeyValueParams(formData?.nat_gateway_id),
            transit_gateway_id: parseKeyValueParams(formData?.transit_gateway_id),



            /** Convert to boolean value (due to a library issue) */

            

            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: safeArray(formData?.tags).some((value: any) => isMeaningfulValue(value))
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {

            /** Accepted types include: string, boolean, list, and object */

            region: '',
            vpc_id: '',
            propagating_vgws: [''],
            cidr_block: [''],
            ipv6_cidr_block: [''],
            destination_prefix_list_id: [''],
            carrier_gateway_id: [''],
            core_network_arn: [''],
            egress_only_gateway_id: [''],
            gateway_id: [''],
            local_gateway_id: [''],
            nat_gateway_id: [''],
            network_interface_id: [''],
            transit_gateway_id: [''],
            vpc_endpoint_id: [''],
            vpc_peering_connection_id: [''],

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
        fields: vpcEndpointIdFields,
        append: vpcEndpointIdAppend,
        remove: vpcEndpointIdRemove
    } = useFieldArray({
        control,
        name: 'vpc_endpoint_id'
    });
        
    const vpcEndpointIdLastIndex      = vpcEndpointIdFields.length - 1;
    const vpcEndpointIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.vpc_endpoint_id || [{ key: '', value: '' }]);
    const [vpcEndpointIdInputValues, setVpcEndpointIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.vpc_endpoint_id || [{ key: '', value: '' }]);

    // const vpcEndpointIdConditionalFields = (formData: any) => {
    //     return vpcEndpointIdSwitchValues ? 
    //         [
    //             ...formData.vpc_endpoint_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `vpc_endpoint_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setTargetAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: propagatingVgwsFields,
        append: propagatingVgwsAppend,
        remove: propagatingVgwsRemove
    } = useFieldArray({
        control,
        name: 'propagating_vgws'
    });
        
    const propagatingVgwsLastIndex      = propagatingVgwsFields.length - 1;
    const propagatingVgwsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.propagating_vgws || [{ key: '', value: '' }]);
    const [propagatingVgwsInputValues, setPropagatingVgwsInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.propagating_vgws || [{ key: '', value: '' }]);

    // const propagatingVgwsConditionalFields = (formData: any) => {
    //     return propagatingVgwsSwitchValues ? 
    //         [
    //             ...formData.propagating_vgws.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `propagating_vgws.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setAdvancedAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: cidrBlockFields,
        append: cidrBlockAppend,
        remove: cidrBlockRemove
    } = useFieldArray({
        control,
        name: 'cidr_block'
    });
        
    const cidrBlockLastIndex      = cidrBlockFields.length - 1;
    const cidrBlockInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.cidr_block || [{ key: '', value: '' }]);
    const [cidrBlockInputValues, setCidrBlockInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.cidr_block || [{ key: '', value: '' }]);

    // const cidrBlockConditionalFields = (formData: any) => {
    //     return cidrBlockSwitchValues ? 
    //         [
    //             ...formData.cidr_block.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `cidr_block.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setDestinationAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: ipv6CidrBlockFields,
        append: ipv6CidrBlockAppend,
        remove: ipv6CidrBlockRemove
    } = useFieldArray({
        control,
        name: 'ipv6_cidr_block'
    });
        
    const ipv6CidrBlockLastIndex      = ipv6CidrBlockFields.length - 1;
    const ipv6CidrBlockInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.ipv6_cidr_block || [{ key: '', value: '' }]);
    const [ipv6CidrBlockInputValues, setIpv6CidrBlockInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.ipv6_cidr_block || [{ key: '', value: '' }]);

    // const ipv6CidrBlockConditionalFields = (formData: any) => {
    //     return ipv6CidrBlockSwitchValues ? 
    //         [
    //             ...formData.ipv6_cidr_block.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `ipv6_cidr_block.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setDestinationAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: destinationPrefixListIdFields,
        append: destinationPrefixListIdAppend,
        remove: destinationPrefixListIdRemove
    } = useFieldArray({
        control,
        name: 'destination_prefix_list_id'
    });
        
    const destinationPrefixListIdLastIndex      = destinationPrefixListIdFields.length - 1;
    const destinationPrefixListIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.destination_prefix_list_id || [{ key: '', value: '' }]);
    const [destinationPrefixListIdInputValues, setDestinationPrefixListIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.destination_prefix_list_id || [{ key: '', value: '' }]);

    // const destinationPrefixListIdConditionalFields = (formData: any) => {
    //     return destinationPrefixListIdSwitchValues ? 
    //         [
    //             ...formData.destination_prefix_list_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `destination_prefix_list_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setDestinationAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: carrierGatewayIdFields,
        append: carrierGatewayIdAppend,
        remove: carrierGatewayIdRemove
    } = useFieldArray({
        control,
        name: 'carrier_gateway_id'
    });
        
    const carrierGatewayIdLastIndex      = carrierGatewayIdFields.length - 1;
    const carrierGatewayIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.carrier_gateway_id || [{ key: '', value: '' }]);
    const [carrierGatewayIdInputValues, setCarrierGatewayIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.carrier_gateway_id || [{ key: '', value: '' }]);

    // const carrierGatewayIdConditionalFields = (formData: any) => {
    //     return carrierGatewayIdSwitchValues ? 
    //         [
    //             ...formData.carrier_gateway_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `carrier_gateway_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setTargetAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: coreNetworkArnFields,
        append: coreNetworkArnAppend,
        remove: coreNetworkArnRemove
    } = useFieldArray({
        control,
        name: 'core_network_arn'
    });
        
    const coreNetworkArnLastIndex      = coreNetworkArnFields.length - 1;
    const coreNetworkArnInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.core_network_arn || [{ key: '', value: '' }]);
    const [coreNetworkArnInputValues, setCoreNetworkArnInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.core_network_arn || [{ key: '', value: '' }]);

    // const coreNetworkArnConditionalFields = (formData: any) => {
    //     return coreNetworkArnSwitchValues ? 
    //         [
    //             ...formData.core_network_arn.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `core_network_arn.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setAdvancedAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: egressOnlyGatewayIdFields,
        append: egressOnlyGatewayIdAppend,
        remove: egressOnlyGatewayIdRemove
    } = useFieldArray({
        control,
        name: 'egress_only_gateway_id'
    });
        
    const egressOnlyGatewayIdLastIndex      = egressOnlyGatewayIdFields.length - 1;
    const egressOnlyGatewayIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.egress_only_gateway_id || [{ key: '', value: '' }]);
    const [egressOnlyGatewayIdInputValues, setEgressOnlyGatewayIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.egress_only_gateway_id || [{ key: '', value: '' }]);

    // const egressOnlyGatewayIdConditionalFields = (formData: any) => {
    //     return egressOnlyGatewayIdSwitchValues ? 
    //         [
    //             ...formData.egress_only_gateway_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `egress_only_gateway_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setTargetAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: gatewayIdFields,
        append: gatewayIdAppend,
        remove: gatewayIdRemove
    } = useFieldArray({
        control,
        name: 'gateway_id'
    });
        
    const gatewayIdLastIndex      = gatewayIdFields.length - 1;
    const gatewayIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.gateway_id || [{ key: '', value: '' }]);
    const [gatewayIdInputValues, setGatewayIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.gateway_id || [{ key: '', value: '' }]);

    // const gatewayIdConditionalFields = (formData: any) => {
    //     return gatewayIdSwitchValues ? 
    //         [
    //             ...formData.gateway_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `gateway_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setTargetAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: localGatewayIdFields,
        append: localGatewayIdAppend,
        remove: localGatewayIdRemove
    } = useFieldArray({
        control,
        name: 'local_gateway_id'
    });
        
    const localGatewayIdLastIndex      = localGatewayIdFields.length - 1;
    const localGatewayIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.local_gateway_id || [{ key: '', value: '' }]);
    const [localGatewayIdInputValues, setLocalGatewayIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.local_gateway_id || [{ key: '', value: '' }]);

    // const localGatewayIdConditionalFields = (formData: any) => {
    //     return localGatewayIdSwitchValues ? 
    //         [
    //             ...formData.local_gateway_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `local_gateway_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setTargetAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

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

    // const networkInterfaceIdConditionalFields = (formData: any) => {
    //     return networkInterfaceIdSwitchValues ? 
    //         [
    //             ...formData.network_interface_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `network_interface_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setTargetAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: vpcPeeringConnectionIdFields,
        append: vpcPeeringConnectionIdAppend,
        remove: vpcPeeringConnectionIdRemove
    } = useFieldArray({
        control,
        name: 'vpc_peering_connection_id'
    });
        
    const vpcPeeringConnectionIdLastIndex      = vpcPeeringConnectionIdFields.length - 1;
    const vpcPeeringConnectionIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.vpc_peering_connection_id || [{ key: '', value: '' }]);
    const [vpcPeeringConnectionIdInputValues, setVpcPeeringConnectionIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.vpc_peering_connection_id || [{ key: '', value: '' }]);

    // const vpcPeeringConnectionIdConditionalFields = (formData: any) => {
    //     return vpcPeeringConnectionIdSwitchValues ? 
    //         [
    //             ...formData.vpc_peering_connection_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `vpc_peering_connection_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setTargetAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: natGatewayIdFields,
        append: natGatewayIdAppend,
        remove: natGatewayIdRemove
    } = useFieldArray({
        control,
        name: 'nat_gateway_id'
    });
        
    const natGatewayIdLastIndex      = natGatewayIdFields.length - 1;
    const natGatewayIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.nat_gateway_id || [{ key: '', value: '' }]);
    const [natGatewayIdInputValues, setNatGatewayIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.nat_gateway_id || [{ key: '', value: '' }]);

    // const natGatewayIdConditionalFields = (formData: any) => {
    //     return natGatewayIdSwitchValues ? 
    //         [
    //             ...formData.nat_gateway_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `nat_gateway_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setTargetAccoIsOpen
    //             }))
    //         ]
    //         :
    //         []
    // }

    const { 
        fields: transitGatewayIdFields,
        append: transitGatewayIdAppend,
        remove: transitGatewayIdRemove
    } = useFieldArray({
        control,
        name: 'transit_gateway_id'
    });
        
    const transitGatewayIdLastIndex      = transitGatewayIdFields.length - 1;
    const transitGatewayIdInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.transit_gateway_id || [{ key: '', value: '' }]);
    const [transitGatewayIdInputValues, setTransitGatewayIdInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.transit_gateway_id || [{ key: '', value: '' }]);

    // const transitGatewayIdConditionalFields = (formData: any) => {
    //     return transitGatewayIdSwitchValues ? 
    //         [
    //             ...formData.transit_gateway_id.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
    //                 field: '', name: `transit_gateway_id.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setTargetAccoIsOpen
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

                { field: formData.vpc_id, name: 'vpc_id', type: 'manual', message: 'value is required.', accoSetter: setBaseAccoIsOpen },



            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                // ...vpcEndpointIdConditionalFields(formData),
                // ...propagatingVgwsConditionalFields(formData),
                // ...cidrBlockConditionalFields(formData),
                // ...ipv6CidrBlockConditionalFields(formData),
                // ...destinationPrefixListIdConditionalFields(formData),
                // ...carrierGatewayIdConditionalFields(formData),
                // ...coreNetworkArnConditionalFields(formData),
                // ...egressOnlyGatewayIdConditionalFields(formData),
                // ...gatewayIdConditionalFields(formData),
                // ...localGatewayIdConditionalFields(formData),
                // ...networkInterfaceIdConditionalFields(formData),
                // ...vpcPeeringConnectionIdConditionalFields(formData),
                // ...natGatewayIdConditionalFields(formData),
                // ...transitGatewayIdConditionalFields(formData),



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
                                    setDestinationAccoIsOpen(true);
                                    scrollTo(destinationAccoRef);
                                }}
                            >
                                Destination
                            </button>
                            <button
                                onClick={() => {  
                                    setTargetAccoIsOpen(true);
                                    scrollTo(targetAccoRef);
                                }}
                            >
                                Target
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
                                    setDestinationAccoIsOpen(true);
                                    setTargetAccoIsOpen(true);
                                    setAdvancedAccoIsOpen(true);
                                    
                                }}
                            >
                                Expand ALL
                            </button>
                            <button 
                                onClick={() => {

                                    /** Sticky Side Menu Collapse ALL Button */

                                    setBaseAccoIsOpen(false);
                                    setDestinationAccoIsOpen(false);
                                    setTargetAccoIsOpen(false);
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
                        title="Notice: Route Table"
                        description={
                            <>
                                The following arguments are not supported by the Describe API.<br />
                                They must be entered manually when retrieving existing resources.
                            </>
                        }
                    >
                        <h3 style={{ fontSize: "14px", color: "#333", fontFamily: "Verdana", marginBottom: "8px" }}>
                            Target Settings
                        </h3>
                        <ul style={{ paddingLeft: "20px", marginBottom: "30px", fontSize: "14px", color: "#444", fontFamily: "Verdana" }}>
                            <li>vpc_endpoint_id</li>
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

                        <Tooltip title="This argument is required to associate the resource with an existing VPC." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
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
                            helperText="Specifies the ID of the VPC."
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

                <Accordion expanded={destinationAccoIsOpen} onChange={() => setDestinationAccoIsOpen((prev) => !prev)} ref={destinationAccoRef}>
                
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Destination Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="This argument is required to define the destination network for the route." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    cidr_block
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            cidrBlockFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`cidr_block.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            cidrBlockInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = cidrBlockInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `cidr_block.${index}.key`, value: value || '', setter: setCidrBlockInputValues, ref: cidrBlockInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === cidrBlockLastIndex ? `Specifies the CIDR block for the route. a maximum of 999999 items is allowed. (up to ${999999 - cidrBlockInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (cidrBlockFields.length >= 2) {
                                                cidrBlockRemove(index);
                                                    
                                                cidrBlockInputValuesRef.current.splice(index, 1);
                                                    
                                                setCidrBlockInputValues((prev) => {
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
                                        disabled={cidrBlockFields.length === 1 || (index === 0 && cidrBlockFields.length >= 2)}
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
                                if (cidrBlockFields.length < 999999) {
                                    cidrBlockAppend({ key: '', value: '' });
                                    
                                    cidrBlockInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setCidrBlockInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={cidrBlockFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This argument is optional and can be used to define the route for IPv6 traffic." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    ipv6_cidr_block
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            ipv6CidrBlockFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`ipv6_cidr_block.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            ipv6CidrBlockInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = ipv6CidrBlockInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `ipv6_cidr_block.${index}.key`, value: value || '', setter: setIpv6CidrBlockInputValues, ref: ipv6CidrBlockInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === ipv6CidrBlockLastIndex ? `Specifies the IPv6 CIDR block for the route. a maximum of 999999 items is allowed. (up to ${999999 - ipv6CidrBlockInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (ipv6CidrBlockFields.length >= 2) {
                                                ipv6CidrBlockRemove(index);
                                                    
                                                ipv6CidrBlockInputValuesRef.current.splice(index, 1);
                                                    
                                                setIpv6CidrBlockInputValues((prev) => {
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
                                        disabled={ipv6CidrBlockFields.length === 1 || (index === 0 && ipv6CidrBlockFields.length >= 2)}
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
                                if (ipv6CidrBlockFields.length < 999999) {
                                    ipv6CidrBlockAppend({ key: '', value: '' });
                                    
                                    ipv6CidrBlockInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setIpv6CidrBlockInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={ipv6CidrBlockFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This argument is optional and can be used to define the route using a managed prefix list." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    destination_prefix_list_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            destinationPrefixListIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`destination_prefix_list_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            destinationPrefixListIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = destinationPrefixListIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `destination_prefix_list_id.${index}.key`, value: value || '', setter: setDestinationPrefixListIdInputValues, ref: destinationPrefixListIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === destinationPrefixListIdLastIndex ? `Specifies the ID of a managed prefix list as the route destination. a maximum of 999999 items is allowed. (up to ${999999 - destinationPrefixListIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (destinationPrefixListIdFields.length >= 2) {
                                                destinationPrefixListIdRemove(index);
                                                    
                                                destinationPrefixListIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setDestinationPrefixListIdInputValues((prev) => {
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
                                        disabled={destinationPrefixListIdFields.length === 1 || (index === 0 && destinationPrefixListIdFields.length >= 2)}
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
                                if (destinationPrefixListIdFields.length < 999999) {
                                    destinationPrefixListIdAppend({ key: '', value: '' });
                                    
                                    destinationPrefixListIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setDestinationPrefixListIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={destinationPrefixListIdFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                        >
                            Add
                        </Button>

                        {/* form-end-destination */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={targetAccoIsOpen} onChange={() => setTargetAccoIsOpen((prev) => !prev)} ref={targetAccoRef}>
                
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Target Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="This attribute can only be used when the VPC contains a subnet associated with a Wavelength Zone." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    carrier_gateway_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            carrierGatewayIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`carrier_gateway_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            carrierGatewayIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = carrierGatewayIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `carrier_gateway_id.${index}.key`, value: value || '', setter: setCarrierGatewayIdInputValues, ref: carrierGatewayIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === carrierGatewayIdLastIndex ? `Specifies the identifier of a carrier gateway. a maximum of 999999 items is allowed. (up to ${999999 - carrierGatewayIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (carrierGatewayIdFields.length >= 2) {
                                                carrierGatewayIdRemove(index);
                                                    
                                                carrierGatewayIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setCarrierGatewayIdInputValues((prev) => {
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
                                        disabled={carrierGatewayIdFields.length === 1 || (index === 0 && carrierGatewayIdFields.length >= 2)}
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
                                if (carrierGatewayIdFields.length < 999999) {
                                    carrierGatewayIdAppend({ key: '', value: '' });
                                    
                                    carrierGatewayIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setCarrierGatewayIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={carrierGatewayIdFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This argument is optional and can be used to route IPv6 traffic through the specified gateway." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    egress_only_gateway_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            egressOnlyGatewayIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`egress_only_gateway_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            egressOnlyGatewayIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = egressOnlyGatewayIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `egress_only_gateway_id.${index}.key`, value: value || '', setter: setEgressOnlyGatewayIdInputValues, ref: egressOnlyGatewayIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === egressOnlyGatewayIdLastIndex ? `Specifies the identifier of a VPC Egress-Only Internet Gateway. a maximum of 999999 items is allowed. (up to ${999999 - egressOnlyGatewayIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (egressOnlyGatewayIdFields.length >= 2) {
                                                egressOnlyGatewayIdRemove(index);
                                                    
                                                egressOnlyGatewayIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setEgressOnlyGatewayIdInputValues((prev) => {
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
                                        disabled={egressOnlyGatewayIdFields.length === 1 || (index === 0 && egressOnlyGatewayIdFields.length >= 2)}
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
                                if (egressOnlyGatewayIdFields.length < 999999) {
                                    egressOnlyGatewayIdAppend({ key: '', value: '' });
                                    
                                    egressOnlyGatewayIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setEgressOnlyGatewayIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={egressOnlyGatewayIdFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="Local routes cannot be created but can be adopted or imported; see the example above for reference." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    gateway_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            gatewayIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`gateway_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            gatewayIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = gatewayIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `gateway_id.${index}.key`, value: value || '', setter: setGatewayIdInputValues, ref: gatewayIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === gatewayIdLastIndex ? `Specifies the identifier of a VPC Internet Gateway, Virtual Private Gateway, or local gateway. a maximum of 999999 items is allowed. (up to ${999999 - gatewayIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (gatewayIdFields.length >= 2) {
                                                gatewayIdRemove(index);
                                                    
                                                gatewayIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setGatewayIdInputValues((prev) => {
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
                                        disabled={gatewayIdFields.length === 1 || (index === 0 && gatewayIdFields.length >= 2)}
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
                                if (gatewayIdFields.length < 999999) {
                                    gatewayIdAppend({ key: '', value: '' });
                                    
                                    gatewayIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setGatewayIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={gatewayIdFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This argument is optional and can be used to route traffic through the specified local gateway." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    local_gateway_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            localGatewayIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`local_gateway_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            localGatewayIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = localGatewayIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `local_gateway_id.${index}.key`, value: value || '', setter: setLocalGatewayIdInputValues, ref: localGatewayIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === localGatewayIdLastIndex ? `Specifies the identifier of an Outpost local gateway. a maximum of 999999 items is allowed. (up to ${999999 - localGatewayIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (localGatewayIdFields.length >= 2) {
                                                localGatewayIdRemove(index);
                                                    
                                                localGatewayIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setLocalGatewayIdInputValues((prev) => {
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
                                        disabled={localGatewayIdFields.length === 1 || (index === 0 && localGatewayIdFields.length >= 2)}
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
                                if (localGatewayIdFields.length < 999999) {
                                    localGatewayIdAppend({ key: '', value: '' });
                                    
                                    localGatewayIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setLocalGatewayIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={localGatewayIdFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This argument is optional and can be used to route traffic through the specified network interface." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    network_interface_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            networkInterfaceIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`network_interface_id.${index}.key`}
                                        label='optional'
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
                                        helperText={index === networkInterfaceIdLastIndex ? `Specifies the identifier of an EC2 network interface. a maximum of 999999 items is allowed. (up to ${999999 - networkInterfaceIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                if (networkInterfaceIdFields.length < 999999) {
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
                            disabled={networkInterfaceIdFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This argument is optional and can be used to route traffic between peered VPCs." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    vpc_peering_connection_id
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            vpcPeeringConnectionIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`vpc_peering_connection_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            vpcPeeringConnectionIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = vpcPeeringConnectionIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `vpc_peering_connection_id.${index}.key`, value: value || '', setter: setVpcPeeringConnectionIdInputValues, ref: vpcPeeringConnectionIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === vpcPeeringConnectionIdLastIndex ? `Specifies the identifier of a VPC peering connection. a maximum of 999999 items is allowed. (up to ${999999 - vpcPeeringConnectionIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (vpcPeeringConnectionIdFields.length >= 2) {
                                                vpcPeeringConnectionIdRemove(index);
                                                    
                                                vpcPeeringConnectionIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setVpcPeeringConnectionIdInputValues((prev) => {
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
                                        disabled={vpcPeeringConnectionIdFields.length === 1 || (index === 0 && vpcPeeringConnectionIdFields.length >= 2)}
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
                                if (vpcPeeringConnectionIdFields.length < 999999) {
                                    vpcPeeringConnectionIdAppend({ key: '', value: '' });
                                    
                                    vpcPeeringConnectionIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setVpcPeeringConnectionIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={vpcPeeringConnectionIdFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip 
                            title={
                                refreshResource?.awsNatGateway ?
                                    ( 
                                        (refreshResource?.awsNatGateway ?? [])
                                            .map((entity: any) => 
                                                `${entity?.tags?.Name || 'No Name'} (${entity?.nat_gateway_id || ''})`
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
                                    nat_gateway_id
                                </Box>
                                <RefreshIcon
                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                    fontSize="small"
                                    onClick={() => { handleLoadResource('awsNatGateway'); }}
                                    titleAccess="Refresh resources"
                                />
                            </Box>
                        </Tooltip>
                            
                        {
                            natGatewayIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`nat_gateway_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            natGatewayIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = natGatewayIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `nat_gateway_id.${index}.key`, value: value || '', setter: setNatGatewayIdInputValues, ref: natGatewayIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === natGatewayIdLastIndex ? `Identifier of a VPC NAT gateway. a maximum of 999999 items is allowed. (up to ${999999 - natGatewayIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (natGatewayIdFields.length >= 2) {
                                                natGatewayIdRemove(index);
                                                    
                                                natGatewayIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setNatGatewayIdInputValues((prev) => {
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
                                        disabled={natGatewayIdFields.length === 1 || (index === 0 && natGatewayIdFields.length >= 2)}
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
                                if (natGatewayIdFields.length < 999999) {
                                    natGatewayIdAppend({ key: '', value: '' });
                                    
                                    natGatewayIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setNatGatewayIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={natGatewayIdFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip 
                            title={
                                refreshResource?.awsEc2TransitGateway ?
                                    ( 
                                        (refreshResource?.awsEc2TransitGateway ?? [])
                                            .map((entity: any) => 
                                                `${entity?.tags?.Name || 'No Name'} (${entity?.ec2_transit_gateway_id || ''})`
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
                                    transit_gateway_id
                                </Box>
                                <RefreshIcon
                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                    fontSize="small"
                                    onClick={() => { handleLoadResource('awsEc2TransitGateway'); }}
                                    titleAccess="Refresh resources"
                                />
                            </Box>
                        </Tooltip>
                            
                        {
                            transitGatewayIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`transit_gateway_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            transitGatewayIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = transitGatewayIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `transit_gateway_id.${index}.key`, value: value || '', setter: setTransitGatewayIdInputValues, ref: transitGatewayIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === transitGatewayIdLastIndex ? `Identifier of an EC2 Transit Gateway. a maximum of 999999 items is allowed. (up to ${999999 - transitGatewayIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (transitGatewayIdFields.length >= 2) {
                                                transitGatewayIdRemove(index);
                                                    
                                                transitGatewayIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setTransitGatewayIdInputValues((prev) => {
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
                                        disabled={transitGatewayIdFields.length === 1 || (index === 0 && transitGatewayIdFields.length >= 2)}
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
                                if (transitGatewayIdFields.length < 999999) {
                                    transitGatewayIdAppend({ key: '', value: '' });
                                    
                                    transitGatewayIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setTransitGatewayIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={transitGatewayIdFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip 
                            title={
                                refreshResource?.awsVpcEndpoint ?
                                    ( 
                                        (refreshResource?.awsVpcEndpoint ?? [])
                                            .filter((entity: any) => entity?.vpc_endpoint_type !== 'Interface')
                                            .map((entity: any) => 
                                                `${entity?.tags?.Name || 'No Name'} (${entity?.vpc_endpoint_id || ''})`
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
                                    vpc_endpoint_id
                                </Box>
                                <RefreshIcon
                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                    fontSize="small"
                                    onClick={() => { handleLoadResource('awsVpcEndpoint'); }}
                                    titleAccess="Refresh resources"
                                />
                            </Box>
                        </Tooltip>
                            
                        {
                            vpcEndpointIdFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`vpc_endpoint_id.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            vpcEndpointIdInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = vpcEndpointIdInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `vpc_endpoint_id.${index}.key`, value: value || '', setter: setVpcEndpointIdInputValues, ref: vpcEndpointIdInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === vpcEndpointIdLastIndex ? `Identifies the VPC Endpoint that serves as the target for this route. a maximum of 999999 items is allowed. (up to ${999999 - vpcEndpointIdInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (vpcEndpointIdFields.length >= 2) {
                                                vpcEndpointIdRemove(index);
                                                    
                                                vpcEndpointIdInputValuesRef.current.splice(index, 1);
                                                    
                                                setVpcEndpointIdInputValues((prev) => {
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
                                        disabled={vpcEndpointIdFields.length === 1 || (index === 0 && vpcEndpointIdFields.length >= 2)}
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
                                if (vpcEndpointIdFields.length < 999999) {
                                    vpcEndpointIdAppend({ key: '', value: '' });
                                    
                                    vpcEndpointIdInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setVpcEndpointIdInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={vpcEndpointIdFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                        >
                            Add
                        </Button>

                        {/* form-end-target */}
                        
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={advancedAccoIsOpen} onChange={() => setAdvancedAccoIsOpen((prev) => !prev)} ref={advancedAccoRef}>
                
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ fontWeight: 'bold' }}>Advanced Settings</Typography>
                        </Box>
                    </AccordionSummary>

                    <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                        <Tooltip title="This argument is optional and can be used to enable route propagation from the specified gateways." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    propagating_vgws
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            propagatingVgwsFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`propagating_vgws.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            propagatingVgwsInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = propagatingVgwsInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `propagating_vgws.${index}.key`, value: value || '', setter: setPropagatingVgwsInputValues, ref: propagatingVgwsInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === propagatingVgwsLastIndex ? `Specifies a list of virtual gateways for route propagation. a maximum of 999999 items is allowed. (up to ${999999 - propagatingVgwsInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (propagatingVgwsFields.length >= 2) {
                                                propagatingVgwsRemove(index);
                                                    
                                                propagatingVgwsInputValuesRef.current.splice(index, 1);
                                                    
                                                setPropagatingVgwsInputValues((prev) => {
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
                                        disabled={propagatingVgwsFields.length === 1 || (index === 0 && propagatingVgwsFields.length >= 2)}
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
                                if (propagatingVgwsFields.length < 999999) {
                                    propagatingVgwsAppend({ key: '', value: '' });
                                    
                                    propagatingVgwsInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setPropagatingVgwsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={propagatingVgwsFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                        >
                            Add
                        </Button>

                        <Tooltip title="This argument is optional and can be used to associate the resource with an existing core network." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                            <Box display="flex" alignItems="center">
                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                    core_network_arn
                                </Box>
                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                            </Box>
                        </Tooltip>
                            
                        {
                            coreNetworkArnFields.map((field, index) => (
                                <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                    <ControlledTextField
                                        name={`core_network_arn.${index}.key`}
                                        label='optional'
                                        control={control}
                                        onChange={(e) => {
                                            coreNetworkArnInputValuesRef.current[index].key = e.target.value;
                                        }}
                                        onBlur={() => {
                                            const value = coreNetworkArnInputValuesRef.current[index].key;
                                        
                                            handleFieldCommit([
                                                { index, name: `core_network_arn.${index}.key`, value: value || '', setter: setCoreNetworkArnInputValues, ref: coreNetworkArnInputValuesRef }
                                            ], setValue)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText={index === coreNetworkArnLastIndex ? `Specifies the Amazon Resource Name (ARN) of a core network. a maximum of 999999 items is allowed. (up to ${999999 - coreNetworkArnInputValuesRef.current.length} more items can be added)` : undefined}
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
                                                
                                            if (coreNetworkArnFields.length >= 2) {
                                                coreNetworkArnRemove(index);
                                                    
                                                coreNetworkArnInputValuesRef.current.splice(index, 1);
                                                    
                                                setCoreNetworkArnInputValues((prev) => {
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
                                        disabled={coreNetworkArnFields.length === 1 || (index === 0 && coreNetworkArnFields.length >= 2)}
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
                                if (coreNetworkArnFields.length < 999999) {
                                    coreNetworkArnAppend({ key: '', value: '' });
                                    
                                    coreNetworkArnInputValuesRef.current.push({ key: '', value: '' });
                                        
                                    setCoreNetworkArnInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                }
                                setTimeout(() => {
                                    if (activeElement) {
                                        activeElement.focus();
                                    }
                                }, 0);
                            }}
                            disabled={coreNetworkArnFields.length === 999999}
                            sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                        >
                            Add
                        </Button>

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

export default AwsRouteTableCreateForm;
