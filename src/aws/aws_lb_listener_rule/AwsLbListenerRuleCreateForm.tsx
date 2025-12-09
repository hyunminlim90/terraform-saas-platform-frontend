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

const AwsLbListenerRuleCreateForm = React.memo(({ formId, onDelete, defaultValues, registerGetValues, onRendered }: AwsCreateFormProps ) => {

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

    const [baseAccoIsOpen, setBaseAccoIsOpen]           = React.useState<boolean>(false);
    const [actionAccoIsOpen, setActionAccoIsOpen]       = React.useState<boolean>(false);
    const [cognitoAccoIsOpen, setCognitoAccoIsOpen]     = React.useState<boolean>(false);
    const [oidcAccoIsOpen, setOidcAccoIsOpen]           = React.useState<boolean>(false);
    const [fixedAccoIsOpen, setFixedAccoIsOpen]         = React.useState<boolean>(false);
    const [forwardAccoIsOpen, setForwardAccoIsOpen]     = React.useState<boolean>(false);
    const [redirectAccoIsOpen, setRedirectAccoIsOpen]   = React.useState<boolean>(false);
    const [conditionAccoIsOpen, setConditionAccoIsOpen] = React.useState<boolean>(false);

    const serializeFormData = (formData: any, mode: string) => {
        const isDuplicateMode = mode === 'duplicate';

        const filterParams = (arr: string[]) =>
            (arr ?? []).filter((item) => item !== '' && item !== '{{__:__}}' && !/^:/.test(item));

        const hasAuthenticateCognito = (formData.type ?? []).some((item: any) => item.key === 'authenticate-cognito');
        const hasAuthenticateOidc = (formData.type ?? []).some((item: any) => item.key === 'authenticate-oidc');
        const hasFixedResponse = (formData.type ?? []).some((item: any) => item.key === 'fixed-response');
        const hasForward = (formData.type ?? []).some((item: any) => item.key === 'forward');
        const hasRedirect = (formData.type ?? []).some((item: any) => item.key === 'redirect');

        const accountId = selectedAccount.split(',')[0];
        const regionCode = selectedRegion.split(' ')[0];

        return {
            ...formData,
            account_id: accountId,
            region: regionCode,
            id: uuidv4(),

            type: filterParams(serializeKeyParams(formData?.type)),
            order: filterParams(serializeKeyParams(formData?.order)),

            cognito_authentication_request_extra_params: isDuplicateMode || (hasAuthenticateCognito && cognitoExtraParamsSwitchValues) ? 
                filterParams(serializeKeyValueParams(formData?.cognito_authentication_request_extra_params)) : [],
            cognito_on_unauthenticated_request: isDuplicateMode || hasAuthenticateCognito ? 
                formData?.cognito_on_unauthenticated_request : '',
            cognito_scope: isDuplicateMode || hasAuthenticateCognito ? 
                formData?.cognito_scope : '',
            cognito_session_cookie_name: isDuplicateMode || hasAuthenticateCognito ? 
                formData?.cognito_session_cookie_name : '',
            cognito_session_timeout: isDuplicateMode || hasAuthenticateCognito ? 
                formData?.cognito_session_timeout : '',
            user_pool_arn: isDuplicateMode || hasAuthenticateCognito ? 
                formData?.user_pool_arn : '',
            user_pool_client_id: isDuplicateMode || hasAuthenticateCognito ? 
                formData?.user_pool_client_id : '',
            user_pool_domain: isDuplicateMode || hasAuthenticateCognito ? 
                formData?.user_pool_domain : '',

            oidc_authentication_request_extra_params: isDuplicateMode || (hasAuthenticateOidc && oidcExtraParamsSwitchValues) ?
                filterParams(serializeKeyValueParams(formData?.oidc_authentication_request_extra_params)) : [],
            authorization_endpoint: isDuplicateMode || hasAuthenticateOidc ?
                formData?.authorization_endpoint : '',
            client_id: isDuplicateMode || hasAuthenticateOidc ?
                formData?.client_id : '',
            client_secret: isDuplicateMode || hasAuthenticateOidc ?
                formData?.client_secret : '',
            issuer: isDuplicateMode || hasAuthenticateOidc ?
                formData?.issuer : '',
            oidc_on_unauthenticated_request: isDuplicateMode || hasAuthenticateOidc ?
                formData?.oidc_on_unauthenticated_request : '',
            oidc_scope: isDuplicateMode || hasAuthenticateOidc ?
                formData?.oidc_scope : '',
            oidc_session_cookie_name: isDuplicateMode || hasAuthenticateOidc ?
                formData?.oidc_session_cookie_name : '',
            oidc_session_timeout: isDuplicateMode || hasAuthenticateOidc ?
                formData?.oidc_session_timeout : '',
            token_endpoint: isDuplicateMode || hasAuthenticateOidc ?
                formData?.token_endpoint : '',
            user_info_endpoint: isDuplicateMode || hasAuthenticateOidc ?
                formData?.user_info_endpoint : '',

            content_type: isDuplicateMode || hasFixedResponse ?
                formData?.content_type : '',
            message_body: isDuplicateMode || hasFixedResponse ?
                formData?.message_body : '',
            fixed_status_code: isDuplicateMode || hasFixedResponse ?
                formData?.fixed_status_code : '',

            duration: isDuplicateMode || hasForward ?
                formData?.duration : '',
            enabled: isDuplicateMode || hasForward ?
                formData?.enabled : false,
            arn: isDuplicateMode || hasForward ?
                filterParams(serializeKeyParams(formData?.arn)) : [],
            weight: isDuplicateMode || hasForward ?
                filterParams(serializeKeyParams(formData?.weight)) : [],

            host: isDuplicateMode || hasRedirect ?
                formData?.host : '',
            path: isDuplicateMode || hasRedirect ?
                formData?.path : '',
            port: isDuplicateMode || hasRedirect ?
                formData?.port : '',
            protocol: isDuplicateMode || hasRedirect ?
                formData?.protocol : '',
            query: isDuplicateMode || hasRedirect ?
                formData?.query : '',
            redirect_status_code: isDuplicateMode || hasRedirect ?
                formData?.redirect_status_code : '',

            host_header: filterParams(serializeKeyParams(formData?.host_header)),
            http_header_name: isDuplicateMode || httpHeaderNameSwitchValues ? 
                filterParams(serializeKeyParams(formData?.http_header_name)) : [],
            http_header: isDuplicateMode || httpHeaderNameSwitchValues ? 
                filterParams(serializeKeyValueParams(formData?.http_header, 'keyToValues')) : [],
            http_request_method: filterParams(serializeKeyParams(formData?.http_request_method)),
            path_pattern: filterParams(serializeKeyParams(formData?.path_pattern)),
            query_string: isDuplicateMode || queryStringSwitchValues ?
                filterParams(serializeKeyValueParams(formData?.query_string, 'customId')) : [],
            source_ip: filterParams(serializeKeyParams(formData?.source_ip)),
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
            type: parseKeyValueParams(formData?.type),
            order: parseKeyValueParams(formData?.order),
            cognito_authentication_request_extra_params: parseKeyValueParams(formData?.cognito_authentication_request_extra_params),
            cognito_extra_params_for_trigger: formData?.cognito_authentication_request_extra_params.some((value: any) => isMeaningfulValue(value)),
            oidc_authentication_request_extra_params: parseKeyValueParams(formData?.oidc_authentication_request_extra_params),
            oidc_extra_params_for_trigger: formData?.oidc_authentication_request_extra_params.some((value: any) => isMeaningfulValue(value)),
            arn: parseKeyValueParams(formData?.arn),
            weight: parseKeyValueParams(formData?.weight),
            host_header: parseKeyValueParams(formData?.host_header),
            http_header_name: parseKeyValueParams(formData?.http_header_name),
            http_header_name_for_trigger: formData?.http_header_name.some((value: any) => isMeaningfulValue(value)),
            http_header: parseKeyValueParams(formData?.http_header, 'keyToValues'),
            http_request_method: parseKeyValueParams(formData?.http_request_method),
            path_pattern: parseKeyValueParams(formData?.path_pattern),
            query_string_count: parseKeyValueParams(formData?.query_string, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
            query_string: parseKeyValueParams(formData?.query_string, 'customId'),
            query_string_for_trigger: formData?.query_string.some((value: any) => isMeaningfulValue(value)),
            source_ip: parseKeyValueParams(formData?.source_ip),
            tags: parseObjectToParams(formData?.tags),
            tags_for_trigger: Object.keys(formData?.tags).some((value: any) => isMeaningfulValue(value))
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {
            listener_arn: '',
            priority: '',
            type: [''],
            order: [''],
            target_group_arn: '',
            cognito_authentication_request_extra_params: [''],
            cognito_on_unauthenticated_request: '',
            cognito_scope: '',
            cognito_session_cookie_name: '',
            cognito_session_timeout: '',
            user_pool_arn: '',
            user_pool_client_id: '',
            user_pool_domain: '',
            oidc_authentication_request_extra_params: [''],
            authorization_endpoint: '',
            client_id: '',
            client_secret: '',
            issuer: '',
            oidc_on_unauthenticated_request: '',
            oidc_scope: '',
            oidc_session_cookie_name: '',
            oidc_session_timeout: '',
            token_endpoint: '',
            user_info_endpoint: '',
            content_type: '',
            message_body: '',
            fixed_status_code: '',
            duration: '',
            enabled: false,
            arn: [''],            
            weight: [''],
            host: '',
            path: '',
            port: '',
            protocol: '',
            query: '',
            redirect_status_code: '',
            host_header: [''],
            http_header_name: [''],
            http_header: [''],
            http_request_method: [''],
            path_pattern: [''],
            query_string: [''],
            source_ip: [''],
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

    const { 
        fields: typeFields,
        append: typeAppend,
        remove: typeRemove
    } = useFieldArray({
        control,
        name: 'type'
    });

    const typeLastIndex                         = typeFields.length - 1;
    const typeInputValuesRef                    = React.useRef<{ key: string; value: string }[]>(defaultFormValues.type || [{ key: '', value: '' }]);
    const [typeInputValues, setTypeInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.type || [{ key: '', value: '' }]);

    const typeConditionalFields = (formData: any) => {
        return formData.type.filter((item: any) => ['forward', 'redirect', 'fixed-response'].includes(item.key)).length === 1 ? []
            :
            [
                ...formData.type.map((pair: any, index: number) => ({
                    field: pair.key, name: `type.${index}.key`, type: 'manual', message: '기본 동작 설정은 필수입니다. forward redirect fixed-response (2개 이상 설정 불가)', accoSetter: setActionAccoIsOpen
                }))
            ]
    }

    const { 
        fields: orderFields,
        append: orderAppend,
        remove: orderRemove
    } = useFieldArray({
        control,
        name: 'order'
    });

    const { 
        fields: cognitoExtraParamsFields,
        append: cognitoExtraParamsAppend,
        remove: cognitoExtraParamsRemove
    } = useFieldArray({
        control,
        name: 'cognito_authentication_request_extra_params'
    });

    const cognitoExtraParamsLastIndex      = cognitoExtraParamsFields.length - 1;
    const cognitoExtraParamsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.cognito_authentication_request_extra_params || [{ key: '', value: '' }]);
    const [
        cognitoExtraParamsInputValues,
        setCognitoExtraParamsInputValues
    ] = React.useState<{ key: string; value: string }[]>(defaultFormValues.cognito_authentication_request_extra_params || [{ key: '', value: '' }]);
    const [
        cognitoExtraParamsSwitchValues,
        setCognitoExtraParamsSwitchValues
    ] = React.useState<boolean>(defaultFormValues?.cognito_extra_params_for_trigger || false);

    const cognitoExtraParamsConditionalFields = (formData: any) => {
        return cognitoExtraParamsSwitchValues && formData.type.some((item: any) => item.key === 'authenticate-cognito') ?
            [
                ...formData.cognito_authentication_request_extra_params.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `cognito_authentication_request_extra_params.${index}.key`, type: 'manual', message: 'key 설정은 필수입니다.', accoSetter: setCognitoAccoIsOpen
                }))
            ]
            :
            []
    }

    const userPoolArnConditionalFields = (formData: any) => {
        return formData.type.some((item: any) => item.key === 'authenticate-cognito') && formData.user_pool_arn === '' ?
            [{ field: formData.user_pool_arn, name: 'user_pool_arn', type: 'manual', message: 'Cognito 인증을 사용할 경우 user_pool_arn 설정은 필수입니다.', accoSetter: setCognitoAccoIsOpen }]
            :
            []
    }

    const userPoolClientIdConditionalFields = (formData: any) => {
        return formData.type.some((item: any) => item.key === 'authenticate-cognito') && formData.user_pool_client_id === '' ?
            [{ field: formData.user_pool_client_id, name: 'user_pool_client_id', type: 'manual', message: 'Cognito 인증을 사용할 경우 user_pool_client_id 설정은 필수입니다.', accoSetter: setCognitoAccoIsOpen }]
            :
            []
    }

    const userPoolDomainConditionalFields = (formData: any) => {
        return formData.type.some((item: any) => item.key === 'authenticate-cognito') && formData.user_pool_domain === '' ?
            [{ field: formData.user_pool_domain, name: 'user_pool_domain', type: 'manual', message: 'Cognito 인증을 사용할 경우 user_pool_domain 설정은 필수입니다.', accoSetter: setCognitoAccoIsOpen }]
            :
            []
    }

    const { 
        fields: oidcExtraParamsFields,
        append: oidcExtraParamsAppend,
        remove: oidcExtraParamsRemove
    } = useFieldArray({
        control,
        name: 'oidc_authentication_request_extra_params'
    });

    const oidcExtraParamsLastIndex      = oidcExtraParamsFields.length - 1;
    const oidcExtraParamsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.oidc_authentication_request_extra_params || [{ key: '', value: '' }]);
    const [
        oidcExtraParamsInputValues,
        setOidcExtraParamsInputValues
    ] = React.useState<{ key: string; value: string }[]>(defaultFormValues.oidc_authentication_request_extra_params || [{ key: '', value: '' }]);
    const [
        oidcExtraParamsSwitchValues,
        setOidcExtraParamsSwitchValues
    ] = React.useState<boolean>(defaultFormValues?.oidc_extra_params_for_trigger || false);

    const oidcExtraParamsConditionalFields = (formData: any) => {
        return oidcExtraParamsSwitchValues && formData.type.some((item: any) => item.key === 'authenticate-oidc') ?
            [
                ...formData.oidc_authentication_request_extra_params.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `oidc_authentication_request_extra_params.${index}.key`, type: 'manual', message: 'key 설정은 필수입니다.', accoSetter: setOidcAccoIsOpen
                }))
            ]
            :
            []
    }

    const authorizationEndpointConditionalFields = (formData: any) => {
        return formData.type.some((item: any) => item.key === 'authenticate-oidc') && formData.authorization_endpoint === '' ?
            [{ field: '', name: 'authorization_endpoint', type: 'manual', message: 'OIDC 인증을 사용할 경우 authorization_endpoint 설정은 필수입니다.', accoSetter: setOidcAccoIsOpen }]
            :
            []
    }

    const clientIdConditionalFields = (formData: any) => {
        return formData.type.some((item: any) => item.key === 'authenticate-oidc') && formData.client_id === '' ?
            [{ field: '', name: 'client_id', type: 'manual', message: 'OIDC 인증을 사용할 경우 client_id 설정은 필수입니다.', accoSetter: setOidcAccoIsOpen }]
            :
            []
    }

    const clientSecretConditionalFields = (formData: any) => {
        return formData.type.some((item: any) => item.key === 'authenticate-oidc') && formData.client_secret === '' ?
            [{ field: '', name: 'client_secret', type: 'manual', message: 'OIDC 인증을 사용할 경우 client_secret 설정은 필수입니다.', accoSetter: setOidcAccoIsOpen }]
            :
            []
    }

    const issuerConditionalFields = (formData: any) => {
        return formData.type.some((item: any) => item.key === 'authenticate-oidc') && formData.issuer === '' ?
            [{ field: '', name: 'issuer', type: 'manual', message: 'OIDC 인증을 사용할 경우 issuer 설정은 필수입니다.', accoSetter: setOidcAccoIsOpen }]
            :
            []
    }

    const tokenEndpointConditionalFields = (formData: any) => {
        return formData.type.some((item: any) => item.key === 'authenticate-oidc') && formData.token_endpoint === '' ?
            [{ field: '', name: 'token_endpoint', type: 'manual', message: 'OIDC 인증을 사용할 경우 token_endpoint 설정은 필수입니다.', accoSetter: setOidcAccoIsOpen }]
            :
            []
    }

    const userInfoEndpointConditionalFields = (formData: any) => {
        return formData.type.some((item: any) => item.key === 'authenticate-oidc') && formData.user_info_endpoint === '' ?
            [{ field: '', name: 'user_info_endpoint', type: 'manual', message: 'OIDC 인증을 사용할 경우 user_info_endpoint 설정은 필수입니다.', accoSetter: setOidcAccoIsOpen }]
            :
            []
    }

    const contentTypeConditionalFields = (formData: any) => {
        return formData.type.some((item: any) => item.key === 'fixed-response') && formData.content_type === '' ?
            [{ field: '', name: 'content_type', type: 'manual', message: 'Fixed Response 동작을 사용할 경우 content_type 설정은 필수입니다.', accoSetter: setFixedAccoIsOpen }]
            :
            []
    }

    const { 
        fields: arnFields,
        append: arnAppend,
        remove: arnRemove
    } = useFieldArray({
        control,
        name: 'arn'
    });

    const arnLastIndex                        = arnFields.length - 1;
    const arnInputValuesRef                   = React.useRef<{ key: string; value: string }[]>(defaultFormValues.arn || [{ key: '', value: '' }]);
    const [arnInputValues, setArnInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.arn || [{ key: '', value: '' }]);

    const arnConditionalFields = (formData: any) => {
        return formData.type.some((item: any) => item.key === 'forward') ?
            [
                ...formData.arn.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `arn.${index}.key`, type: 'manual', message: 'The arn field is required when the forward action is used.', accoSetter: setForwardAccoIsOpen
                }))
            ]
            :
            []
    }

    const { 
        fields: weightFields,
        append: weightAppend,
        remove: weightRemove
    } = useFieldArray({
        control,
        name: 'weight'
    });

    const redirectStatusCodeConditionalFields = (formData: any) => {
        return formData.type.some((item: any) => item.key === 'redirect') && formData.redirect_status_code === '' ?
            [{ field: '', name: 'redirect_status_code', type: 'manual', message: 'The (redirect) status_code field is required when the redirect action is used.', accoSetter: setRedirectAccoIsOpen }]
            :
            []
    }

    const httpHeaderNameConditionalFields = (formData: any) => {
        return httpHeaderNameSwitchValues ? 
            [
                ...formData.http_header_name.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `http_header_name.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: setConditionAccoIsOpen
                }))
            ]
            :
            []
    }

    const httpHeaderConditionalFields = (formData: any) => {
        return httpHeaderNameSwitchValues ? 
            [
                ...formData.http_header.map((item: any, index: number) => item.value === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `http_header.${index}.value`, type: 'manual', message: 'value is required.', accoSetter: setConditionAccoIsOpen
                }))
            ]
            :
            []
    }

    const queryStringConditionalFields = (formData: any) => {
        return queryStringSwitchValues ? 
            [
                ...formData.query_string.map((item: any, index: number) => item.value === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                    field: '', name: `query_string.${index}.value`, type: 'manual', message: 'value is required.', accoSetter: setConditionAccoIsOpen
                }))
            ]
            :
            []
    }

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

    const { 
        fields: hostHeaderFields,
        append: hostHeaderAppend,
        remove: hostHeaderRemove
    } = useFieldArray({
        control,
        name: 'host_header'
    });

    const hostHeaderLastIndex                               = hostHeaderFields.length - 1;
    const hostHeaderInputValuesRef                          = React.useRef<{ key: string; value: string }[]>(defaultFormValues.host_header || [{ key: '', value: '' }]);
    const [hostHeaderInputValues, setHostHeaderInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.host_header || [{ key: '', value: '' }]);

    const { 
        fields: httpHeaderNameFields,
        append: httpHeaderNameAppend,
        remove: httpHeaderNameRemove
    } = useFieldArray({
        control,
        name: 'http_header_name'
    });

    const httpHeaderNameLastIndex      = httpHeaderNameFields.length - 1;
    const httpHeaderNameInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.http_header_name || [{ key: '', value: '' }]);
    const [
        httpHeaderNameInputValues,
        setHttpHeaderNameInputValues
    ] = React.useState<{ key: string; value: string }[]>(defaultFormValues.http_header_name || [{ key: '', value: '' }]);
    const [
        httpHeaderNameSwitchValues,
        setHttpHeaderNameSwitchValues
    ] = React.useState<boolean>(defaultFormValues?.http_header_name_for_trigger || false);

    const {
        fields: httpHeaderFields,
        append: httpHeaderAppend,
        insert: httpHeaderInsert,
        remove: httpHeaderRemove
    } = useFieldArray<{
        http_header: {
            key: string;
            value: string;
            id?: string;
        }[];
    }, 'http_header'>
    ({
        control,
        name: 'http_header'
    });

    const httpHeaderFieldsWithOriginalIdx = httpHeaderFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const httpHeaderInputValuesRef        = React.useRef<{ key: string; value: string }[]>(defaultFormValues.http_header || [{ key: '', value: '' }]);
    const [
        httpHeaderInputValues,
        setHttpHeaderInputValues
    ] = React.useState<{ key: string; value: string }[]>(defaultFormValues.http_header || [{ key: '', value: '' }]);

    const { 
        fields: httpRequestMethodFields,
        append: httpRequestMethodAppend,
        remove: httpRequestMethodRemove
    } = useFieldArray({
        control,
        name: 'http_request_method'
    });

    const httpRequestMethodLastIndex      = httpRequestMethodFields.length - 1;
    const httpRequestMethodInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.http_request_method || [{ key: '', value: '' }]);
    const [
        httpRequestMethodInputValues,
        setHttpRequestMethodInputValues
    ] = React.useState<{ key: string; value: string }[]>(defaultFormValues.http_request_method || [{ key: '', value: '' }]);

    const { 
        fields: pathPatternFields,
        append: pathPatternAppend,
        remove: pathPatternRemove
    } = useFieldArray({
        control,
        name: 'path_pattern'
    });

    const pathPatternLastIndex      = pathPatternFields.length - 1;
    const pathPatternInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.path_pattern || [{ key: '', value: '' }]);
    const [
        pathPatternInputValues,
        setPathPatternInputValues
    ] = React.useState<{ key: string; value: string }[]>(defaultFormValues.path_pattern || [{ key: '', value: '' }]);

    const { 
        fields: queryStringCountFields,
        append: queryStringCountAppend,
        remove: queryStringCountRemove
    } = useFieldArray({
        control,
        name: 'query_string_count'
    });

    const {
        fields: queryStringFields,
        append: queryStringAppend,
        insert: queryStringInsert,
        remove: queryStringRemove
    } = useFieldArray<{
        query_string: {
            customId?: number;
            key: string;
            value: string;
            id?: string; // useFieldArray 에서 자동으로 관리하는 키.
        }[];
    }, 'query_string'>
    ({
        control,
        name: 'query_string'
    });

    const queryStringFieldsWithOriginalIdx = queryStringFields.map((field, originalIndex) => ({ ...field, originalIndex }));
    const queryStringInputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.query_string || [{ customId: 0, key: '', value: '' }]);
    const [
        queryStringInputValues,
        setQueryStringInputValues
    ] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.query_string || [{ customId: 0, key: '', value: '' }]);
    const [
        queryStringSwitchValues,
        setQueryStringSwitchValues
    ] = React.useState<boolean>(defaultFormValues?.query_string_for_trigger || false);

    const { 
        fields: sourceIpFields,
        append: sourceIpAppend,
        remove: sourceIpRemove
    } = useFieldArray({
        control,
        name: 'source_ip'
    });

    const sourceIpLastIndex                             = sourceIpFields.length - 1;
    const sourceIpInputValuesRef                        = React.useRef<{ key: string; value: string }[]>(defaultFormValues.source_ip || [{ key: '', value: '' }]);
    const [sourceIpInputValues, setSourceIpInputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.source_ip || [{ key: '', value: '' }]);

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
                { field: formData.listener_arn, name: 'listener_arn', type: 'manual', message: 'listener_arn 값은 필수입니다.', accoSetter: setBaseAccoIsOpen }
            ],
            setError, clearErrors, setFocus
        )
        if (!isRequiredValid) { return; }

        const isConditionalValid = validateFormErrors('conditional',
            [
                ...typeConditionalFields(formData),
                ...cognitoExtraParamsConditionalFields(formData),
                ...userPoolArnConditionalFields(formData),
                ...userPoolClientIdConditionalFields(formData),
                ...userPoolDomainConditionalFields(formData),
                ...oidcExtraParamsConditionalFields(formData),
                ...authorizationEndpointConditionalFields(formData),
                ...clientIdConditionalFields(formData),
                ...clientSecretConditionalFields(formData),
                ...issuerConditionalFields(formData),
                ...tokenEndpointConditionalFields(formData),
                ...userInfoEndpointConditionalFields(formData),
                ...contentTypeConditionalFields(formData),
                ...arnConditionalFields(formData),
                ...redirectStatusCodeConditionalFields(formData),
                ...httpHeaderNameConditionalFields(formData),
                ...httpHeaderConditionalFields(formData),
                ...queryStringConditionalFields(formData),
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

        if (exists) { toast.info('기존 리소스를 업데이트했습니다.', toastOptions.message); }
        else { toast.success('리소스를 추가했습니다.', toastOptions.message); }
    };

    const handleFormInvalid = (errors?: Record<string, any>) => { toast.error('Please verify the input values again.', toastOptions.message); };

    const handleFormDelete = () => {
        toast(
            ({ closeToast }) => (
                <div className="form-delete-toast">
                    <p className="form-delete-message">Are you sure you want to delete this?</p>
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

            <Accordion expanded={baseAccoIsOpen} onChange={() => setBaseAccoIsOpen((prev) => !prev)}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Default Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="이 규칙을 연결할 대상 리스너의 ARN입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                listener_arn
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='listener_arn'
                        label='required'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="변경 시 새 리소스를 생성합니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="A listener cannot have multiple rules with the same priority." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                priority
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='priority'
                        label='optional'
                        control={control}
                        helperText='If not specified, the priority is automatically set to the next available value above the current highest. Valid values range from 1 to 50000.'
                        idPrefix={formId.toString()}
                        type="number"
                        htmlInputProps={{ 
                            min: 1, 
                            max: 50000,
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
                                message: '최소값은 1입니다.',
                            },
                            max: {
                                value: 50000,
                                message: '최대값은 50000입니다.'
                            }
                        }}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="Specify a map of tags to assign to the resource." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center" marginTop='20px'>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                tags
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='tags_for_trigger'
                        label='Tag Configuration'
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

            <Accordion expanded={actionAccoIsOpen} onChange={() => setActionAccoIsOpen((prev) => !prev)}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Action Settings</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="forward redirect fixed-response 는 필수 항목입니다. authenticate-* 는 선택 항목이며, 사용 시 기본 타입 중 하나를 반드시 함께 설정해야 합니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                type
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    {
                        typeFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`type.${index}.key`}
                                    label={
                                        typeInputValuesRef.current?.some((item) => ['forward', 'redirect', 'fixed-response'].includes(item.key)) ? 
                                            ['forward', 'redirect', 'fixed-response'].includes(typeInputValuesRef.current?.[index].key) ? 'required' : 'optional'
                                            :
                                            'required'
                                    }
                                    control={control}
                                    onChange={(e) => {
                                        typeInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = typeInputValuesRef.current[index].key;

                                        handleFieldCommit([
                                            { index, name: `type.${index}.key`, value: value || '', setter: setTypeInputValues, ref: typeInputValuesRef },
                                            { index, name: `order.${index}.key`, value: `${value}:` || '', setter: null, ref: null }
                                        ], setValue)

                                        if (value === 'authenticate-cognito') {
                                            handleFieldErrors(
                                                [
                                                    { name: 'user_pool_arn', type: 'manual', message: 'Cognito 인증을 사용할 경우 user_pool_arn 은 필수입니다.' },
                                                    { name: 'user_pool_client_id', type: 'manual', message: 'Cognito 인증을 사용할 경우 user_pool_client_id 은 필수입니다.' },
                                                    { name: 'user_pool_domain', type: 'manual', message: 'Cognito 인증을 사용할 경우 user_pool_domain 은 필수입니다.' }
                                                ],
                                                ['authorization_endpoint', 'client_id', 'client_secret', 'issuer', 'token_endpoint', 'user_info_endpoint'],
                                                setError, clearErrors
                                            );
                                        }

                                        if (value === 'authenticate-oidc') {
                                            handleFieldErrors(
                                                [
                                                    { name: 'authorization_endpoint', type: 'manual', message: 'OIDC 인증을 사용할 경우 authorization_endpoint 는 필수입니다.' },
                                                    { name: 'client_id', type: 'manual', message: 'OIDC 인증을 사용할 경우 client_id 는 필수입니다.' },
                                                    { name: 'client_secret', type: 'manual', message: 'OIDC 인증을 사용할 경우 client_secret 는 필수입니다.' },
                                                    { name: 'issuer', type: 'manual', message: 'OIDC 인증을 사용할 경우 issuer 는 필수입니다.' },
                                                    { name: 'token_endpoint', type: 'manual', message: 'OIDC 인증을 사용할 경우 token_endpoint 는 필수입니다.' },
                                                    { name: 'user_info_endpoint', type: 'manual', message: 'OIDC 인증을 사용할 경우 user_info_endpoint 는 필수입니다.' }
                                                ],
                                                ['user_pool_arn', 'user_pool_client_id', 'user_pool_domain'],
                                                setError, clearErrors
                                            );
                                        }




                                        if (value === 'fixed-response') {
                                            handleFieldErrors(
                                                [
                                                    { name: 'content_type', type: 'manual', message: 'Fixed Response 동작을 사용할 경우 content_type 은 필수입니다.' }
                                                ],
                                                [
                                                    'enabled', 'arn.0.key',
                                                    'redirect_status_code'
                                                ],
                                                setError, clearErrors
                                            );
                                        }

                                        if (value === 'forward') {
                                            handleFieldErrors(
                                                [
                                                    { name: 'enabled', type: 'manual', message: 'The enabled field is required when the forward action is used.' },
                                                    { name: 'arn.0.key', type: 'manual', message: 'The arn field is required when the forward action is used.' }
                                                ],
                                                [
                                                    'content_type',
                                                    'redirect_status_code'
                                                ],
                                                setError, clearErrors
                                            );
                                        }

                                        if (value === 'redirect') {
                                            handleFieldErrors(
                                                [
                                                    { name: 'redirect_status_code', type: 'manual', message: 'The (redirect) status_code field is required when the redirect action is used.' }
                                                ],
                                                [
                                                    'content_type',
                                                    'enabled', 'arn.0.key'
                                                ],
                                                setError, clearErrors
                                            );
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === typeLastIndex ? `라우팅 동작의 유형입니다. 사용 가능한 값은 다음과 같습니다. forward redirect fixed-response authenticate-cognito authenticate-oidc (${2 - typeInputValuesRef.current.length}개 추가 가능)` : undefined}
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

                                        if (typeFields.length === 2) {
                                            typeRemove(index);
                                            orderRemove(index);

                                            typeInputValuesRef.current.splice(index, 1);

                                            setTypeInputValues((prev) => {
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
                                    disabled={typeFields.length === 1 || (index === 0 && typeFields.length === 2)}
                                    sx={{
                                        marginTop: '10px',
                                        whiteSpace: 'nowrap',
                                        height: 'fit-content'
                                    }}
                                    >
                                        삭제
                                </Button>
                            </Box>  
                        ))
                    }

                    <Button 
                        onClick={() => {
                            const activeElement = document.activeElement as HTMLElement | null;
                            if (typeFields.length === 1) {
                                orderAppend({ key: '', value: '' });
                                typeAppend({ key: '', value: '' });

                                typeInputValuesRef.current.push({ key: '', value: '' });

                                setTypeInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={typeFields.length >= 2 }
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }}}
                    >
                        추가
                    </Button>

                    <Tooltip title="order 값이 가장 낮은 동작이 먼저 실행됩니다. 유효한 값은 1부터 50,000 사이입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center" marginTop='20px'>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                order
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    {
                        orderFields.map((field, index) => (
                            <ControlledTextField
                                key={field.id}
                                name={`order.${index}.key`}
                                label='optional'
                                control={control}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                        e.preventDefault();
                                        (e.target as HTMLInputElement).blur();
                                    }
                                }}
                                helperText={`${typeInputValues[index].key || `type[${index}]`} 동작의 order 값을 설정해주세요. (미입력 시 type 에 등록된 순서대로 우선 적용됩니다)`}
                                idPrefix={formId.toString()}
                                sx={{
                                    '& .MuiFormHelperText-root': {
                                        marginTop: '10px',
                                        fontSize: '0.65rem'
                                    }
                                }}
                            />
                        ))
                    }

                    <Tooltip title='트래픽을 라우팅할 대상 그룹 (Target Group)의 ARN입니다.' slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center" marginTop='20px'>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                target_group_arn
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='target_group_arn'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="타입이 forward 이고 단일 대상 그룹으로 트래픽을 라우팅하려는 경우에만 설정하세요."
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

            <Accordion expanded={cognitoAccoIsOpen} onChange={() => setCognitoAccoIsOpen((prev) => !prev)}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Cognito Type</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="인증 엔드포인트로 리디렉션할 때 요청 URL에 포함할 쿼리 파라미터입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                (cognito) authentication_request_extra_params
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='cognito_extra_params_for_trigger'
                        label='쿼리 파라미터 설정'
                        control={control}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setCognitoExtraParamsSwitchValues(e.target.checked);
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
                        cognitoExtraParamsSwitchValues && (
                            <>
                                {
                                    cognitoExtraParamsFields.map((field, index) => (
                                        <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                            <ControlledTextField
                                                name={`cognito_authentication_request_extra_params.${index}.key`}
                                                label='required'
                                                control={control}
                                                onChange={(e) => {
                                                    cognitoExtraParamsInputValuesRef.current[index].key = e.target.value;
                                                }}
                                                onBlur={() => {
                                                    const value = cognitoExtraParamsInputValuesRef.current[index].key;
            
                                                    handleFieldCommit([
                                                        { index, name: `cognito_authentication_request_extra_params.${index}.key`, value: value || '', setter: setCognitoExtraParamsInputValues, ref: cognitoExtraParamsInputValuesRef }
                                                    ], setValue)
                                                }}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }}
                                                helperText={index === cognitoExtraParamsLastIndex ? `최대 10개까지 허용됩니다. (${10 - cognitoExtraParamsInputValuesRef.current.length}개 추가 가능)` : undefined}
                                                idPrefix={formId.toString()}
                                                sx={{
                                                    '& .MuiFormHelperText-root': {
                                                        marginTop: '10px',
                                                        fontSize: '0.65rem'
                                                    }
                                                }}
                                            />
                                            <ControlledTextField
                                                name={`cognito_authentication_request_extra_params.${index}.value`}
                                                label='optional'
                                                control={control}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }}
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
            
                                                    if (cognitoExtraParamsFields.length >= 2) {
                                                        cognitoExtraParamsRemove(index);
            
                                                        cognitoExtraParamsInputValuesRef.current.splice(index, 1);
            
                                                        setCognitoExtraParamsInputValues((prev) => {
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
                                                disabled={cognitoExtraParamsFields.length === 1 || (index === 0 && cognitoExtraParamsFields.length >= 2)}
                                                sx={{
                                                    marginTop: '10px',
                                                    whiteSpace: 'nowrap',
                                                    height: 'fit-content'
                                                }}
                                                >
                                                    삭제
                                            </Button>
                                        </Box>
                                    ))
                                }
                            
                                <Button 
                                    onClick={() => {
                                        const activeElement = document.activeElement as HTMLElement | null;

                                        const len = cognitoExtraParamsFields.length;

                                        if (len <= 9) {
                                            cognitoExtraParamsAppend({ key: '', value: '' });

                                            cognitoExtraParamsInputValuesRef.current.push({ key: '', value: '' });
                                            
                                            setCognitoExtraParamsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                        }
                                        setTimeout(() => {
                                            if (activeElement) {
                                                activeElement.focus();
                                            }
                                        }, 0);
                                    }}
                                    disabled={cognitoExtraParamsFields.length >= 10 }
                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }}}
                                >
                                    추가
                                </Button>
                            </>
                        )
                    }

                    <Tooltip title="사용자가 인증되지 않은 경우의 동작입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center" marginTop='20px'>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                (cognito) on_unauthenticated_request
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='cognito_on_unauthenticated_request'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="허용 가능한 값: deny allow authenticate"
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="IdP(아이덴티티 제공자)에게 요청할 사용자에 대한 클레임 집합입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                (cognito) scope
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='cognito_scope'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="IdP 마다 지원하는 사용자 클레임이 다르므로, 해당 IdP의 문서를 참고해야 합니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />
                    
                    <Tooltip title="세션을 유지하는 데 사용되는 쿠키의 이름입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                (cognito) session_cookie_name
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='cognito_session_cookie_name'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="이 쿠키는 Cognito 인증을 사용할 때 세션 유지를 위해 쓰입니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />
                    
                    <Tooltip title="이 설정은 사용자가 로그인한 후 인증 세션이 유지되는 최대 시간을 의미합니다. 단위: 초(seconds)" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                (cognito) session_timeout
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='cognito_session_timeout'
                        label='optional'
                        control={control}
                        helperText='인증 세션의 최대 지속 시간(초 단위) 입니다.'
                        idPrefix={formId.toString()}
                        type="number"
                        htmlInputProps={{ 
                            min: 1,
                            max: 604800,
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
                                message: '최소값은 1 입니다.',
                            },
                            max: {
                                value: 604800,
                                message: '최대값은 604800 (7일) 입니다.'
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
                    
                    <Tooltip title="Cognito 사용자 풀의 ARN입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                user_pool_arn
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='user_pool_arn'
                        label={typeInputValuesRef.current.some((item) => item.key === 'authenticate-cognito') ? 'required' : 'optional'}
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Cognito 사용자 풀(User Pool)을 가리키는 고유 식별자입니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />
                    
                    <Tooltip title="Cognito 사용자 풀 클라이언트의 ID입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                user_pool_client_id
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='user_pool_client_id'
                        label={typeInputValuesRef.current.some((item) => item.key === 'authenticate-cognito') ? 'required' : 'optional'}
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="AWS Cognito 에서 여러 애플리케이션이 하나의 사용자 풀을 공유할 때, 누가 요청하는지 구분하는 데 쓰입니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="Cognito 사용자 풀의 도메인 접두사나 전체 도메인 이름입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                user_pool_domain
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='user_pool_domain'
                        label={typeInputValuesRef.current.some((item) => item.key === 'authenticate-cognito') ? 'required' : 'optional'}
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Cognito 인증을 위해 사용자가 접속하는 인증 서버의 주소를 지정하는 역할을 합니다. (로그인 페이지나 인증 관련 요청을 처리하는 도메인 이름입니다.)"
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

            <Accordion expanded={oidcAccoIsOpen} onChange={() => setOidcAccoIsOpen((prev) => !prev)}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>OIDC Type</Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="인증 엔드포인트로 리디렉션할 때 요청 URL에 포함할 쿼리 파라미터입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                (oidc) authentication_request_extra_params
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='oidc_extra_params_for_trigger'
                        label='쿼리 파라미터 설정'
                        control={control}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setOidcExtraParamsSwitchValues(e.target.checked);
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
                        oidcExtraParamsSwitchValues && (
                            <>
                                {
                                    oidcExtraParamsFields.map((field, index) => (
                                        <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                            <ControlledTextField
                                                name={`oidc_authentication_request_extra_params.${index}.key`}
                                                label='required'
                                                control={control}
                                                onChange={(e) => {
                                                    oidcExtraParamsInputValuesRef.current[index].key = e.target.value;
                                                }}
                                                onBlur={() => {
                                                    const value = oidcExtraParamsInputValuesRef.current[index].key;
            
                                                    handleFieldCommit([
                                                        { index, name: `oidc_authentication_request_extra_params.${index}.key`, value: value || '', setter: setOidcExtraParamsInputValues, ref: oidcExtraParamsInputValuesRef }
                                                    ], setValue)
                                                }}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }}
                                                helperText={index === oidcExtraParamsLastIndex ? `최대 10개까지 허용됩니다. (${10 - oidcExtraParamsInputValuesRef.current.length}개 추가 가능)` : undefined}
                                                idPrefix={formId.toString()}
                                                sx={{
                                                    '& .MuiFormHelperText-root': {
                                                        marginTop: '10px',
                                                        fontSize: '0.65rem'
                                                    }
                                                }}
                                            />
                                            <ControlledTextField
                                                name={`oidc_authentication_request_extra_params.${index}.value`}
                                                label='optional'
                                                control={control}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }}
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
            
                                                    if (oidcExtraParamsFields.length >= 2) {
                                                        oidcExtraParamsRemove(index);
            
                                                        oidcExtraParamsInputValuesRef.current.splice(index, 1);
            
                                                        setOidcExtraParamsInputValues((prev) => {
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
                                                disabled={oidcExtraParamsFields.length === 1 || (index === 0 && oidcExtraParamsFields.length >= 2)}
                                                sx={{
                                                    marginTop: '10px',
                                                    whiteSpace: 'nowrap',
                                                    height: 'fit-content'
                                                }}
                                                >
                                                    삭제
                                            </Button>
                                        </Box>
                                    ))
                                }

                                <Button 
                                    onClick={() => {
                                        const activeElement = document.activeElement as HTMLElement | null;

                                        const len = oidcExtraParamsFields.length;

                                        if (len <= 9) {
                                            oidcExtraParamsAppend({ key: '', value: '' });

                                            oidcExtraParamsInputValuesRef.current.push({ key: '', value: '' });
                                            
                                            setOidcExtraParamsInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                        }
                                        setTimeout(() => {
                                            if (activeElement) {
                                                activeElement.focus();
                                            }
                                        }, 0);
                                    }}
                                    disabled={oidcExtraParamsFields.length >= 10 }
                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }}}
                                >
                                    추가
                                </Button>
                            </>
                        )
                    }

                    <Tooltip title="사용자가 로그인해서 권한을 부여받는 URL입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                authorization_endpoint
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='authorization_endpoint'
                        label={typeInputValuesRef.current.some((item) => item.key === 'authenticate-oidc') ? 'required' : 'optional'}
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="사용자가 IdP(아이덴티티 제공자)를 통해 로그인하거나 권한을 승인할 때 리디렉션되는 인증 경로입니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginbotton: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="OAuth 2.0 인증 플로우에서 클라이언트를 고유하게 식별하기 위해 사용됩니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                client_id
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='client_id'
                        label={typeInputValuesRef.current.some((item) => item.key === 'authenticate-oidc') ? 'required' : 'optional'}
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="애플리케이션이 인증 서버 (IdP)에 요청을 보낼 때, 자신이 누구인지를 알리기 위해 이 클라이언트 ID를 포함합니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="OAuth 2.0에서 클라이언트를 서버 측에서 안전하게 인증하기 위해 사용하는 비밀 문자열입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                client_secret
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='client_secret'
                        label={typeInputValuesRef.current.some((item) => item.key === 'authenticate-oidc') ? 'required' : 'optional'}
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="클라이언트가 토큰 엔드포인트에 접근할 때, 클라이언트 ID와 함께 전송되어 인증에 사용됩니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="issuer는 IdP가 누구인지 구분해주는 주소입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                issuer
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='issuer'
                        label={typeInputValuesRef.current.some((item) => item.key === 'authenticate-oidc') ? 'required' : 'optional'}
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="OIDC 메타데이터 엔드포인트를 식별할 수 있는 IdP의 고유 식별자 URL입니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="사용자가 인증되지 않은 경우의 동작입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                (oidc) on_unauthenticated_request
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='oidc_on_unauthenticated_request'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="허용 가능한 값: deny allow authenticate"
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="IdP 마다 지원하는 사용자 클레임이 다르므로, 해당 IdP의 문서를 참고해야 합니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                (oidc) scope
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='oidc_scope'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="IdP 에게 요청할 사용자에 대한 클레임 집합입니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="이 쿠키는 OIDC 인증을 사용할 때 세션 유지를 위해 쓰입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                (oidc) session_cookie_name
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='oidc_session_cookie_name'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="세션을 유지하는 데 사용되는 쿠키의 이름입니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="인증 세션의 최대 지속 시간 (단위: 초) 입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                (oidc) session_timeout
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='oidc_session_timeout'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="사용자가 로그인한 후 인증 세션이 유지되는 최대 시간을 의미합니다. 단위: 초(seconds)"
                        idPrefix={formId.toString()}
                        type="number"
                        htmlInputProps={{ 
                            min: 1, 
                            max: 604800,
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
                                message: '최소값은 1입니다.',
                            },
                            max: {
                                value: 604800,
                                message: '최대값은 604800 (7일) 입니다.'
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

                    <Tooltip title="사용자가 로그인 후 애플리케이션은 토큰 엔드포인트로 요청을 보내서 인증 정보를 기반으로 액세스 토큰과 ID 토큰을 받게 됩니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                token_endpoint
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='token_endpoint'
                        label={typeInputValuesRef.current.some((item) => item.key === 'authenticate-oidc') ? 'required' : 'optional'}
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="OIDC 인증 플로우에서 인증 코드 등을 액세스 토큰으로 교환하는 URL입니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="IdP 설정 및 사용자 동의 범위(scope)에 따라 반환되는 정보가 달라집니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                user_info_endpoint
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='user_info_endpoint'
                        label={typeInputValuesRef.current.some((item) => item.key === 'authenticate-oidc') ? 'required' : 'optional'}
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="OIDC 에서 액세스 토큰을 이용해 사용자 프로필 정보를 가져오는 URL입니다."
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

            <Accordion expanded={fixedAccoIsOpen} onChange={() => setFixedAccoIsOpen((prev) => !prev)}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Fixed Response Type</Typography>
                    </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="HTTP 응답 또는 요청의 본문이 어떤 종류의 데이터인지 나타내는 헤더입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                content_type
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='content_type'
                        label={typeInputValuesRef.current.some((item) => item.key === 'fixed-response') ? 'required' : 'optional'}
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="유효한 값은 다음과 같습니다 text/plain text/css text/html application/javascript application/json"
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="헤더와는 별도로 실제 전달할 내용이 담기는 부분입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                message_body
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='message_body'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="HTTP 요청 또는 응답에서 본문(body) 영역에 포함되는 실제 데이터입니다."
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="로드밸런서가 클라이언트에게 어떤 HTTP 상태 코드를 응답할지 설정합니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                (fixed) status_code
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='fixed_status_code'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="유효한 HTTP 응답 코드 값은 2XX 4XX 5XX 입니다."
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

            <Accordion expanded={forwardAccoIsOpen} onChange={() => setForwardAccoIsOpen((prev) => !prev)}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Forward Type</Typography>
                    </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="클라이언트의 요청을 동일한 타겟 그룹으로 라우팅해야 하는 시간 (초 단위) 입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                duration
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='duration'
                        label='optional'
                        control={control}
                        helperText="설정 가능한 범위는 1초에서 604800초 (7일) 사이 입니다. (stickiness)"
                        idPrefix={formId.toString()}
                        type="number"
                        htmlInputProps={{ 
                            min: 1,
                            max: 604800,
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
                                message: '최소값은 1 입니다.',
                            },
                            max: {
                                value: 604800,
                                message: '최대값은 604800 (7일) 입니다.'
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

                    <Tooltip title="클라이언트의 요청을 동일한 타겟 그룹으로 라우팅하는 기능입니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                enabled
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='enabled'
                        label={typeInputValuesRef.current.some((item) => item.key === 'forward') ? 'required' : 'optional'}
                        control={control}
                        helperText="로그인 세션이나 사용자 상태 정보를 서버 간 공유 없이 유지할 수 있습니다. (stickiness)"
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

                    <Tooltip title="여러 Target Group 을 등록하면 트래픽을 비율에 따라 분산시킬 수 있으며, 점진적 배포 등 다양한 시나리오에 활용할 수 있습니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                arn
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    {
                        arnFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`arn.${index}.key`}
                                    label={typeInputValuesRef.current.some((item) => item.key === 'forward') ? 'required' : 'optional'}
                                    control={control}
                                    onChange={(e) => {
                                        arnInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = arnInputValuesRef.current[index].key;

                                        handleFieldCommit([
                                            { index, name: `arn.${index}.key`, value: value || '', setter: setArnInputValues, ref: arnInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === arnLastIndex ? `하나 이상의 Target Group ARN 을 등록할 수 있습니다. (${5 - arnInputValuesRef.current.length}개 추가 가능)` : undefined}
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

                                        if (arnFields.length >= 2) {
                                            weightRemove(index);
                                            arnRemove(index);

                                            arnInputValuesRef.current.splice(index, 1);

                                            setArnInputValues((prev) => {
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
                                    disabled={arnFields.length === 1 || (index === 0 && arnFields.length >= 2)}
                                    sx={{
                                        marginTop: '10px',
                                        whiteSpace: 'nowrap',
                                        height: 'fit-content'
                                    }}
                                    >
                                        삭제
                                </Button>
                            </Box>  
                        ))
                    }

                    <Button 
                        onClick={() => {
                            const activeElement = document.activeElement as HTMLElement | null;
                            if (arnFields.length < 5) {
                                weightAppend({ key: '', value: '' });
                                arnAppend({ key: '', value: '' });

                                arnInputValuesRef.current.push({ key: '', value: '' });

                                setArnInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={arnFields.length === 5 }
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }}}
                    >
                        추가
                    </Button>

                    <Tooltip title="각 대상 그룹에 전달할 트래픽의 상대적 비율을 설정합니다." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center" marginTop='20px'>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                weight
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    {
                        weightFields.map((field, index) => (
                            <ControlledTextField
                                key={field.id}
                                name={`weight.${index}.key`}
                                label='optional'
                                control={control}
                                helperText= {`${(arnInputValues[index].key)?.split('/')?.[1] || `arn[${index}]`} 의 weight 값을 0~999 사이로 트래픽 분산 비율을 설정해주세요. (미입력 시 트래픽이 자동으로 균등하게 분산됩니다)`}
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
                                        message: '최소값은 0입니다.',
                                    },
                                    max: {
                                        value: 999,
                                        message: '최대값은 999입니다.'
                                    }
                                }}
                                sx={{
                                    '& .MuiFormHelperText-root': {
                                        marginTop: '10px',
                                        fontSize: '0.65rem'
                                    }
                                }}
                            />
                        ))
                    }
                    <Box marginTop='20px'></Box>
                </AccordionDetails>
            </Accordion>

            <Accordion expanded={redirectAccoIsOpen} onChange={() => setRedirectAccoIsOpen((prev) => !prev)}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Redirect Type</Typography>
                    </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="Specify the target host for the redirect location." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                host
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='host'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="The default value is #{host}. (e.g. www.example.com)"
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="Specify the target path for the redirect location." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                path
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='path'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="The default value is /#{path}. (e.g. /products, /login)"
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="Specify the target port for the redirect location." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                port
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='port'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="The default value is #{port}. Specify a value from 1 to 65535 (e.g. 80, 443)"
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="Specify the target protocol for the redirect location." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                protocol
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='protocol'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="The default value is #{protocol}. (e.g. HTTP, HTTPS)"
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="Specify the target query for the redirect location." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                query
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='query'
                        label='optional'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="The default value is #{query}. (e.g. key=value&foo=bar)"
                        idPrefix={formId.toString()}
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                marginBottom: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    <Tooltip title="Specify the HTTP redirect status code." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                (redirect) status_code
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    <ControlledTextField
                        name='redirect_status_code'
                        label={typeInputValuesRef.current.some((item) => item.key === 'redirect') ? 'required' : 'optional'}
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="Specify a value of HTTP_301 for permanent redirects or HTTP_302 for temporary redirects. (e.g. HTTP_301, HTTP_302)"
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

            <Accordion expanded={conditionAccoIsOpen} onChange={() => setConditionAccoIsOpen((prev) => !prev)}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Box sx={{ width: '100%', textAlign: 'center' }}>
                        <Typography sx={{ fontWeight: 'bold' }}>Condition Settings</Typography>
                    </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    <Tooltip title="Specify the host_header patterns to match domains of incoming requests." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center">
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                host_header
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    {
                        hostHeaderFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`host_header.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        hostHeaderInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = hostHeaderInputValuesRef.current[index].key;

                                        handleFieldCommit([
                                            { index, name: `host_header.${index}.key`, value: value || '', setter: setHostHeaderInputValues, ref: hostHeaderInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === hostHeaderLastIndex ? `Host header is the domain name sent by the client in the HTTP request. (e.g. *.example.com, ?.example.com) (Up to ${5 - hostHeaderInputValuesRef.current.length} can be added)` : undefined}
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

                                        if (hostHeaderFields.length >= 2) {
                                            hostHeaderRemove(index);

                                            hostHeaderInputValuesRef.current.splice(index, 1);

                                            setHostHeaderInputValues((prev) => {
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
                                    disabled={hostHeaderFields.length === 1 || (index === 0 && hostHeaderFields.length >= 2)}
                                    sx={{
                                        marginTop: '10px',
                                        whiteSpace: 'nowrap',
                                        height: 'fit-content'
                                    }}
                                    >
                                        삭제
                                </Button>
                            </Box>  
                        ))
                    }

                    <Button 
                        onClick={() => {
                            const activeElement = document.activeElement as HTMLElement | null;
                            if (hostHeaderFields.length < 5) {
                                hostHeaderAppend({ key: '', value: '' });

                                hostHeaderInputValuesRef.current.push({ key: '', value: '' });

                                setHostHeaderInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={hostHeaderFields.length === 5 }
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }}}
                    >
                        추가
                    </Button>

                    <Box marginTop='20px'>
                        <ControlledTextField
                            name='http_header_name_for_trigger'
                            label='HTTP Header Configuration'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setHttpHeaderNameSwitchValues(e.target.checked);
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
                    </Box>

                    {
                        httpHeaderNameSwitchValues && (
                            <>
                                <Tooltip title="Specify the http_header_name to search in incoming requests." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                    <Box display="flex" alignItems="center" marginTop='20px'>
                                        <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                            http_header_name
                                        </Box>
                                        <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                    </Box>
                                </Tooltip>

                                {
                                    httpHeaderNameFields.map((field, index) => (
                                        <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                            <ControlledTextField
                                                name={`http_header_name.${index}.key`}
                                                label='required'
                                                control={control}
                                                onChange={(e) => {
                                                    httpHeaderNameInputValuesRef.current[index].key = e.target.value;
                                                }}
                                                onBlur={() => {
                                                    const value = httpHeaderNameInputValuesRef.current[index].key;

                                                    handleFieldCommit([
                                                        { index, name: `http_header_name.${index}.key`, value: value || '', setter: setHttpHeaderNameInputValues, ref: httpHeaderNameInputValuesRef }
                                                    ], setValue)
                                                }}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                        e.preventDefault();
                                                        (e.target as HTMLInputElement).blur();
                                                    }
                                                }}
                                                helperText={index === httpHeaderNameLastIndex ? `Comparison is case insensitive. Only RFC7240 characters are supported. Wildcards are not supported. (Up to ${5 - httpHeaderNameInputValuesRef.current.length} can be added)` : undefined}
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

                                                    if (httpHeaderNameFields.length >= 2) {
                                                        const currentValues = getValues('http_header');
                                                        const targetHttpHeaderIndexes = httpHeaderFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.key) === index).map((f) => f.i);

                                                        let updatedValues = [...currentValues];
                                                        for (let i = targetHttpHeaderIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetHttpHeaderIndexes[i], 1) }
                                                        updatedValues = shiftKeys(index, updatedValues, 'keyToValues');

                                                        httpHeaderInputValuesRef.current = updatedValues;
                                                        setHttpHeaderInputValues([...updatedValues]);
                                                        for (let i = httpHeaderFields.length - 1; i >= 0; i--) { httpHeaderRemove(i); }
                                                        updatedValues.forEach((item) => { httpHeaderAppend(item); });

                                                        httpHeaderNameRemove(index);
                                                        httpHeaderNameInputValuesRef.current.splice(index, 1);
                                                        setHttpHeaderNameInputValues((prev) => {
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
                                                disabled={httpHeaderNameFields.length === 1 || (index === 0 && httpHeaderNameFields.length >= 2)}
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

                                        if (httpHeaderNameFields.length < 5) {
                                            const newIndex = httpHeaderNameFields.length;
                                
                                            const insertAt = httpHeaderFields.findIndex((f) => Number(f.key) > newIndex);
                                            const targetInsertIndex = insertAt !== -1 ? insertAt : httpHeaderFields.length;
                                
                                            httpHeaderInsert(targetInsertIndex, { key: `${newIndex}`, value: '' });
                                            httpHeaderInputValuesRef.current.splice(targetInsertIndex, 0, { key: `${newIndex}`, value: '' });
                                            setHttpHeaderInputValues((prev) => {
                                                const newArr = [...prev];
                                                newArr.splice(targetInsertIndex, 0, { key: `${newIndex}`, value: '' });
                                                return newArr;
                                            });
                                
                                            httpHeaderNameAppend({ key: '', value: '' });
                                            httpHeaderNameInputValuesRef.current.push({ key: '', value: '' });
                                            setHttpHeaderNameInputValues((prev) => [...prev, { key: '', value: '' } ]);
                                        }

                                        setTimeout(() => {
                                            if (activeElement) {
                                                activeElement.focus();
                                            }
                                        }, 0);
                                    }}
                                    disabled={httpHeaderNameFields.length === 5 }
                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none' }}
                                >
                                    Add
                                </Button>

                                <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '30px' }}>
                                    <Typography>Area for <span style={{ fontWeight: 'bold' }}>http_header</span> group</Typography>
                                </Box>

                                {
                                    httpHeaderNameFields.map((field, index) => (
                                        <Box key={field.id} display="flex" flexDirection="column" gap={2}>

                                            <Tooltip title="Specify the http_header value pattern(s) to search in incoming requests." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                <Box display="flex" alignItems="center">
                                                    <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                        {httpHeaderNameInputValuesRef.current[index]?.key ? `http_header_name: ${httpHeaderNameInputValuesRef.current[index].key}` : `http_header[${index}]`}
                                                    </Box>
                                                    <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                </Box>
                                            </Tooltip>

                                            {
                                                httpHeaderFieldsWithOriginalIdx.filter((f) => Number(f.key) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                    <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                        <ControlledTextField
                                                            name={`http_header.${innerField.originalIndex}.value`}
                                                            label={'required'}
                                                            control={control}
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                                    e.preventDefault();
                                                                    (e.target as HTMLInputElement).blur();
                                                                }
                                                            }}
                                                            helperText={innerIndex === httpHeaderFieldsWithOriginalIdx.filter((f) => Number(f.key) === index).length - 1 ? `Comparison is case insensitive. Wildcards * and ? are supported. Each pattern can be up to 128 characters. (Up to ${5 - httpHeaderFieldsWithOriginalIdx.filter((f) => Number(f.key) === index).length} can be added)` : undefined}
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

                                                                const filteredWithOriginalIdx = httpHeaderFieldsWithOriginalIdx.filter((f) => Number(f.key) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                const target = filteredWithOriginalIdx[innerIndex];

                                                                if (target && filteredWithOriginalIdx.length >= 2) {
                                                                    httpHeaderRemove(target.originalIndex);
                                                                    httpHeaderInputValuesRef.current.splice(target.originalIndex, 1);
                                                                    setHttpHeaderInputValues((prev) => {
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
                                                            disabled={httpHeaderFieldsWithOriginalIdx.filter((f) => Number(f.key) === index).length === 1 || (innerIndex === 0 && httpHeaderFieldsWithOriginalIdx.filter((f) => Number(f.key) === index).length >= 2)}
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

                                                    const filteredWithOriginalIdx = httpHeaderFieldsWithOriginalIdx.filter((f) => Number(f.key) === index).sort((a, b) => a.originalIndex - b.originalIndex);

                                                    if (filteredWithOriginalIdx.length < 5) {
                                                        const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                            filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                            :
                                                            httpHeaderFields.findIndex((f) => Number(f.key) > index) !== -1 ?
                                                                httpHeaderFields.findIndex((field) => Number(field.key) > index)
                                                                :
                                                                httpHeaderFields.length;

                                                        httpHeaderInsert(targetOriginalIdx, { key: `${index}`, value: '' });

                                                        httpHeaderInputValuesRef.current.splice(targetOriginalIdx, 0, { key: `${index}`, value: '' });

                                                        setHttpHeaderInputValues((prev) => {
                                                            const newArr = [...prev];
                                                            newArr.splice(targetOriginalIdx, 0, { key: `${index}`, value: '' });
                                                            return newArr;
                                                        });
                                                    }
                                                    setTimeout(() => {
                                                        if (activeElement) {
                                                            activeElement.focus();
                                                        }
                                                    }, 0);
                                                }}
                                                disabled={httpHeaderFieldsWithOriginalIdx.filter((f) => Number(f.key) === index).length === 5 }
                                                sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === httpHeaderNameLastIndex ? '30px': '0px' }}
                                            >
                                                Add
                                            </Button>
                                        </Box>
                                    ))
                                }
                            </>
                        )
                    }

                    <Tooltip title="Specify the http_request_method to match in incoming requests." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center" marginTop='20px'>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                http_request_method
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    {
                        httpRequestMethodFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`http_request_method.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        httpRequestMethodInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = httpRequestMethodInputValuesRef.current[index].key;

                                        handleFieldCommit([
                                            { index, name: `http_request_method.${index}.key`, value: value || '', setter: setHttpRequestMethodInputValues, ref: httpRequestMethodInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === httpRequestMethodLastIndex ? `Only allowed characters are A-Z, hyphen (-) and underscore (_). Comparison is case sensitive. Wildcards are not supported. (Up to ${5 - httpRequestMethodInputValuesRef.current.length} can be added)` : undefined}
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

                                        if (httpRequestMethodFields.length >= 2) {
                                            httpRequestMethodRemove(index);

                                            httpRequestMethodInputValuesRef.current.splice(index, 1);

                                            setHttpRequestMethodInputValues((prev) => {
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
                                    disabled={httpRequestMethodFields.length === 1 || (index === 0 && httpRequestMethodFields.length >= 2)}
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
                            if (httpRequestMethodFields.length < 5) {
                                httpRequestMethodAppend({ key: '', value: '' });

                                httpRequestMethodInputValuesRef.current.push({ key: '', value: '' });

                                setHttpRequestMethodInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={httpRequestMethodFields.length === 5 }
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none' }}
                    >
                        Add
                    </Button>

                    <Tooltip title="Specify the path_pattern to match the URL path in incoming requests." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center" marginTop='20px'>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                path_pattern
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    {
                        pathPatternFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`path_pattern.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        pathPatternInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = pathPatternInputValuesRef.current[index].key;

                                        handleFieldCommit([
                                            { index, name: `path_pattern.${index}.key`, value: value || '', setter: setPathPatternInputValues, ref: pathPatternInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === pathPatternLastIndex ? `The * and ? wildcard characters are supported. Only one pattern needs to match for the condition to be satisfied. (Up to ${5 - pathPatternInputValuesRef.current.length} can be added)` : undefined}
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

                                        if (pathPatternFields.length >= 2) {
                                            pathPatternRemove(index);

                                            pathPatternInputValuesRef.current.splice(index, 1);

                                            setPathPatternInputValues((prev) => {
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
                                    disabled={pathPatternFields.length === 1 || (index === 0 && pathPatternFields.length >= 2)}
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
                            if (pathPatternFields.length < 5) {
                                pathPatternAppend({ key: '', value: '' });

                                pathPatternInputValuesRef.current.push({ key: '', value: '' });

                                setPathPatternInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={pathPatternFields.length === 5 }
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none' }}
                    >
                        Add
                    </Button>

                    <Box marginTop='20px'>
                        <ControlledTextField
                            name='query_string_for_trigger'
                            label='Query String Configuration'
                            control={control}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setQueryStringSwitchValues(e.target.checked);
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
                    </Box>

                    {
                        queryStringSwitchValues && (
                            <>
                                <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '20px' }}>

                                    <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>query_string</span> group</Typography>

                                    <IconButton 
                                        onClick={() => {
                                            const activeElement = document.activeElement as HTMLElement | null;

                                            if (queryStringCountFields.length < 5) {
                                                const newIndex = queryStringCountFields.length;

                                                const insertAt = queryStringFields.findIndex((f) => Number(f.customId) > newIndex);
                                                const targetInsertIndex = insertAt !== -1 ? insertAt : queryStringFields.length;

                                                queryStringInsert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                queryStringInputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                setQueryStringInputValues((prev) => {
                                                    const newArr = [...prev];
                                                    newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                    return newArr;
                                                });

                                                queryStringCountAppend({ key: '', value: '' });
                                            }

                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={queryStringFields.length === 5 }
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
                                    queryStringCountFields.map((field, index) => (
                                        <Box key={field.id} display="flex" flexDirection="column" gap={1}>

                                            <Box display="flex" alignItems="center">

                                                <Tooltip title="Specify query_string patterns to match in incoming requests." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                    <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                        <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                            query_string[{index}]
                                                        </Box>
                                                        <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                    </Box>
                                                </Tooltip>

                                                <IconButton
                                                    color="error"
                                                    onClick={() => {
                                                        const activeElement = document.activeElement as HTMLElement | null;

                                                        if (queryStringCountFields.length >= 2) {
                                                            const currentValues = getValues('query_string');
                                                            const targetQueryStringIndexes = queryStringFields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);

                                                            let updatedValues = [...currentValues];
                                                            for (let i = targetQueryStringIndexes.length - 1; i >= 0; i--) { updatedValues.splice(targetQueryStringIndexes[i], 1) }
                                                            updatedValues = shiftKeys(index, updatedValues);

                                                            queryStringInputValuesRef.current = updatedValues;
                                                            setQueryStringInputValues([...updatedValues]);
                                                            for (let i = queryStringFields.length - 1; i >= 0; i--) { queryStringRemove(i); }
                                                            updatedValues.forEach((item) => { queryStringAppend(item); });

                                                            queryStringCountRemove(index);
                                                        }
                                                        setTimeout(() => {
                                                            if (activeElement) {
                                                                activeElement.focus();
                                                            }
                                                        }, 0);
                                                    }}
                                                    disabled={queryStringCountFields.length === 1 || (index === 0 && queryStringCountFields.length >= 2)}
                                                    sx={{
                                                        whiteSpace: 'nowrap',
                                                        height: 'fit-content'
                                                    }}
                                                    >
                                                        <DeleteIcon />
                                                </IconButton>
                                            </Box>

                                            {
                                                queryStringFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                    <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                        <ControlledTextField
                                                            name={`query_string.${innerField.originalIndex}.key`}
                                                            label={'optional'}
                                                            control={control}
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                                    e.preventDefault();
                                                                    (e.target as HTMLInputElement).blur();
                                                                }
                                                            }}
                                                            helperText={innerIndex === queryStringFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `The * and ? wildcard characters are supported. Use \\ to escape them.` : undefined}
                                                            idPrefix={formId.toString()}
                                                            sx={{
                                                                '& .MuiFormHelperText-root': {
                                                                    marginTop: '10px',
                                                                    fontSize: '0.65rem'
                                                                }
                                                            }}
                                                        />
                                                        <ControlledTextField
                                                            name={`query_string.${innerField.originalIndex}.value`}
                                                            label={'required'}
                                                            control={control}
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                                    e.preventDefault();
                                                                    (e.target as HTMLInputElement).blur();
                                                                }
                                                            }}
                                                            helperText={innerIndex === queryStringFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `(Up to ${5 - queryStringFields.length} can be added)` : undefined}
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

                                                                const filteredWithOriginalIdx = queryStringFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                const target = filteredWithOriginalIdx[innerIndex];

                                                                if (target && filteredWithOriginalIdx.length >= 2) {
                                                                    queryStringRemove(target.originalIndex);
                                                                    queryStringInputValuesRef.current.splice(target.originalIndex, 1);
                                                                    setQueryStringInputValues((prev) => {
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
                                                            disabled={queryStringFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && queryStringFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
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

                                                    const filteredWithOriginalIdx = queryStringFieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);

                                                    if (filteredWithOriginalIdx.length < 5) {
                                                        const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                            filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                            :
                                                            queryStringFields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                queryStringFields.findIndex((field) => Number(field.customId) > index)
                                                                :
                                                                queryStringFields.length;

                                                        queryStringInsert(targetOriginalIdx, { customId: index, key: '', value: '' });

                                                        queryStringInputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });

                                                        setQueryStringInputValues((prev) => {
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
                                                disabled={queryStringFields.length === 5 }
                                                sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none' }}
                                            >
                                                Add
                                            </Button>
                                        </Box>
                                    ))
                                }
                            </>
                        )
                    }

                    <Tooltip title="Specify CIDR Blocks to match the source_ip of incoming requests." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                        <Box display="flex" alignItems="center" marginTop='20px'>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                source_ip
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </Box>
                    </Tooltip>

                    {
                        sourceIpFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`source_ip.${index}.key`}
                                    label='optional'
                                    control={control}
                                    onChange={(e) => {
                                        sourceIpInputValuesRef.current[index].key = e.target.value;
                                    }}
                                    onBlur={() => {
                                        const value = sourceIpInputValuesRef.current[index].key;

                                        handleFieldCommit([
                                            { index, name: `source_ip.${index}.key`, value: value || '', setter: setSourceIpInputValues, ref: sourceIpInputValuesRef }
                                        ], setValue)
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === sourceIpLastIndex ? `You can use both IPv4 and IPv6 addresses. Wildcards are not supported. (Up to ${5 - sourceIpInputValuesRef.current.length} can be added)` : undefined}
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

                                        if (sourceIpFields.length >= 2) {
                                            sourceIpRemove(index);

                                            sourceIpInputValuesRef.current.splice(index, 1);

                                            setSourceIpInputValues((prev) => {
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
                                    disabled={sourceIpFields.length === 1 || (index === 0 && sourceIpFields.length >= 2)}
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
                            if (sourceIpFields.length < 5) {
                                sourceIpAppend({ key: '', value: '' });

                                sourceIpInputValuesRef.current.push({ key: '', value: '' });

                                setSourceIpInputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={sourceIpFields.length === 5 }
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px', }}
                    >
                        Add
                    </Button>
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

export default AwsLbListenerRuleCreateForm;
