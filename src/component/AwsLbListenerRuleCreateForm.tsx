import React from 'react';
import { toast } from 'react-toastify';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { SxProps, Theme } from '@mui/material/styles';

import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
    TextField,
    Button,
    Tooltip,
    InputLabel,
    Typography,
    Box
} from '@mui/material';

import '../css/nav.css';

import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';
import { ParsingContext } from '../context/ParsingContext';

const AwsLbListenerRuleCreateForm = React.memo(({ 
    formId,
    onDelete,
    defaultValues,
    registerGetValues
}: {
    formId: number;
    onDelete: () => void;
    defaultValues?: any;
    registerGetValues?: (getValues: () => any) => void;
}) => {

    const { 
        createFormDataMap,
        setCreateFormDataMap
    } = React.useContext(GlobalContext);

    const { 
        toastOptions
    } = React.useContext(ToastContext);

    const {
        parseKeyValueParams,
        serializeKeyValueParams
    } = React.useContext(ParsingContext);

    const serializeFormData = (formData: any) => {
        return {
            ...formData,
            cognito_authentication_request_extra_params: serializeKeyValueParams(formData?.cognito_authentication_request_extra_params)
        };
    };

    const parseFormData = (formData: any) => {
        return {
            ...formData,
            cognito_authentication_request_extra_params: parseKeyValueParams(formData?.cognito_authentication_request_extra_params)
        };
    };

    const defaultFormValues = React.useMemo(() => {

        const baseValues = {
            listener_arn: 'arn:aws:elasticloadbalancing:::listener',
            priority: '1',
            type: ['forward'],
            order: ['forward:1'],
            target_group_arn: 'arn:aws:elasticloadbalancing:::targetgroup',
            cognito_authentication_request_extra_params: ['key{{__:__}}value'],
            cognito_on_unauthenticated_request: '',
            cognito_scope: '',
            cognito_session_cookie_name: '',
            cognito_session_timeout: '',
            user_pool_arn: '',
            user_pool_client_id: '',
            user_pool_domain: '',
            oidc_authentication_request_extra_params: '',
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
            enabled: '',
            arn: '',
            weight: '',
            host: '',
            path: '',
            port: '',
            protocol: '',
            query: '',
            redirect_status_code: '',
            host_header: '',
            http_header_name: '',
            http_header: '',
            http_request_method: '',
            path_pattern: '',
            query_string: '',
            source_ip: '',
            tags: ''
        };

        return parseFormData({ ...baseValues, ...defaultValues });        
    }, [defaultValues]);

    const { 
        control,
        handleSubmit,
        reset,
        getValues,
        setValue,
        formState: { errors }
    } = useForm<any>({
        defaultValues: defaultValues ? {...defaultFormValues, ...defaultValues } : defaultFormValues,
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
    const typeInputValuesRef                    = React.useRef<string[]>(defaultValues?.type);
    const [typeInputValues, setTypeInputValues] = React.useState<string[]>(defaultValues?.type);

    const { 
        fields: orderFields,
        append: orderAppend,
        remove: orderRemove
    } = useFieldArray({
        control,
        name: 'order'
    });

    const orderLastIndex                          = orderFields.length - 1;
    const orderInputValuesRef                     = React.useRef<string[]>(defaultValues?.order);
    const [orderInputValues, setOrderInputValues] = React.useState<string[]>(defaultValues?.order);

    const { 
        fields: cognitoAuthenticationRequestExtraParamsFields,
        append: cognitoAuthenticationRequestExtraParamsAppend,
        remove: cognitoAuthenticationRequestExtraParamsRemove
    } = useFieldArray({
        control,
        name: 'cognito_authentication_request_extra_params'
    });

    const cognitoAuthenticationRequestExtraParamsLastIndex      = cognitoAuthenticationRequestExtraParamsFields.length - 1;
    const cognitoAuthenticationRequestExtraParamsInputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultValues?.cognito_authentication_request_extra_params);
    const [
        cognitoAuthenticationRequestExtraParamsInputValues,
        setCognitoAuthenticationRequestExtraParamsInputValues
    ] = React.useState<{ key: string; value: string }[]>(defaultValues?.cognito_authentication_request_extra_params);

    const ControlledTextField = ({
        name,
        control,
        label,
        helperText,
        type = 'text',
        multiline = false,
        rows,
        required = false,
        idPrefix,
        sx,
        slotProps,
        onWheel,
        onKeyDown,
        htmlInputProps,
        onChange,
        onBlur,
        rules
    }: {
        name: any;
        control: any;
        label?: React.ReactNode;
        helperText?: string;
        type?: string;
        multiline?: boolean;
        rows?: number;
        required?: boolean;
        idPrefix: string;
        sx?: SxProps<Theme>;
        slotProps?: {
            formHelperText?: any;
            htmlInput?: React.InputHTMLAttributes<HTMLInputElement>;
        };
        onWheel?: React.WheelEventHandler<HTMLDivElement>;
        onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
        htmlInputProps?: React.InputHTMLAttributes<HTMLInputElement>;
        onChange?: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
        onBlur?: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
        rules?: any;
    }) => {
        return (
            <Controller
                name={name}
                control={control}
                rules={rules}
                render={({ field, fieldState }) => (
                    <TextField
                        {...field}
                        error={!!fieldState.error}
                        value={field.value}
                        onChange={(e) => {
                            field.onChange(e);
                            onChange?.(e);
                        }}
                        onBlur={(e) => {
                            field.onBlur();
                            onBlur?.(e);
                        }}
                        id={`${name}_${idPrefix}`}
                        label={label}
                        fullWidth
                        helperText={fieldState.error?.message || helperText}
                        type={type}
                        multiline={multiline}
                        rows={rows}
                        required={required}
                        sx={sx}
                        slotProps={{
                            ...slotProps,
                            htmlInput: {
                                ...slotProps?.htmlInput,
                                ...htmlInputProps
                            }
                        }}
                        onWheel={onWheel}
                        onKeyDown={onKeyDown}
                    />
                )}
            />
        );
    };

    React.useEffect(() => {
        if (defaultValues) {
            const parseValues = parseFormData(defaultValues);
            reset(parseValues);
        }
    }, [defaultValues, reset]);

    React.useEffect(() => {
        if (registerGetValues) {
            registerGetValues(() => {
                const values = getValues();

                return serializeFormData(values);
            });
        }
    }, [getValues, registerGetValues]);
    
    const handleFormSubmit = (formData: any) => {
        const newFormData = serializeFormData(formData);
        
        const exists = Boolean(createFormDataMap?.[formId]);

        setCreateFormDataMap((prev) => ({
            ...prev,
            [formId]: newFormData
        }));

        if (exists) {
            toast.info('기존 리소스를 업데이트했습니다.', toastOptions.message);
        } else {
            toast.success('리소스를 추가했습니다.', toastOptions.message);
        }
    };

    const handleFormDelete = () => {
        toast(
            ({ closeToast }) => (
                <div className="form-delete-toast">
                    <p className="form-delete-message">정말 삭제하시겠어요?</p>
                    <div className="form-delete-buttons">
                        <button 
                            className="form-delete-confirm-btn"
                            onClick={() => {
                                onDelete();
                                closeToast();
                            }}
                        >
                            확인
                        </button>
                        <button 
                            className="form-delete-cancel-btn"
                            onClick={closeToast}
                        >
                            취소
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

    const handleFieldCommit = (fieldObjects: Record<string, any>[]) => {
        const calledSetters = new Set();

        fieldObjects.forEach((fieldObject) => {
            Object.entries(fieldObject).forEach(([field, { index, value, setter, ref }]) => {

                setValue(`${field}.${index}`, value);
                ref.current[index] = value;

                if (setter && !calledSetters.has(setter)) {
                    setter([...ref.current]);
                    calledSetters.add(setter);
                }
            });
        });
    };
      
    return (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="aws-resource-create-page-accordion-wrapper">

            <Accordion>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Typography sx={{ fontWeight: 'bold' }}>기본 설정</Typography>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    {/* listener_arn */}
                    <Tooltip title="이 규칙을 연결할 대상 리스너의 ARN입니다.">
                        <InputLabel htmlFor={`listener_arn_${formId}`}>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                listener_arn
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </InputLabel>
                    </Tooltip>

                    <ControlledTextField
                        name='listener_arn'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="변경 시 새 리소스를 생성합니다. (필수)"
                        idPrefix={formId.toString()}
                        rules={{
                            required: 'listener_arn 값은 필수입니다.'
                        }}
                        required
                        sx={{
                            '& .MuiFormHelperText-root': {
                                marginTop: '10px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />

                    {/* priority */}
                    <Tooltip title="규칙의 우선순위는 1에서 50000 사이여야 합니다. 값을 설정하지 않으면 현재 존재하는 가장 높은 우선순위 이후의 다음 값으로 자동 설정됩니다.">
                        <InputLabel htmlFor={`priority_${formId}`}>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                priority
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </InputLabel>
                    </Tooltip>

                    <ControlledTextField
                        name='priority'
                        control={control}
                        helperText='하나의 리스너에는 동일한 우선순위를 가진 규칙을 여러 개 설정할 수 없습니다. (선택)'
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
                                if (e.key === 'Enter') {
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
                                marginBottom: '20px',
                                fontSize: '0.65rem'
                            }
                        }}
                    />
                </AccordionDetails>
            </Accordion>

            <Accordion>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Typography sx={{ fontWeight: 'bold' }}>Action 설정</Typography>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    {/* type */}
                    <Tooltip title="라우팅 동작의 유형입니다. 사용 가능한 값은 다음과 같습니다. forward redirect fixed-response authenticate-cognito authenticate-oidc">
                        <InputLabel htmlFor={`type_${formId}`}>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                type
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </InputLabel>
                    </Tooltip>

                    {
                        typeFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`type.${index}`}
                                    control={control}
                                    onChange={(e) => {
                                        typeInputValuesRef.current[index] = e.target.value;
                                    }}
                                    onBlur={() => {
                                        handleFieldCommit([
                                            { 'type': { index, value: typeInputValuesRef.current?.[index] || '', setter: setTypeInputValues, ref: typeInputValuesRef }},
                                            { 'order': { index, value: `${typeInputValuesRef.current?.[index] || ''}:`, setter: setOrderInputValues, ref: orderInputValuesRef }}
                                        ])
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === typeLastIndex ? "forward, redirect, fixed-response 는 필수 항목입니다. authenticate-* 는 선택 항목이며, 사용 시 기본 타입 중 하나를 반드시 함께 설정해야 합니다." : undefined}
                                    idPrefix={formId.toString()}
                                    rules={ index === 0 ? { required: '기본 동작 설정은 필수입니다.' } : {} }
                                    required={index === 0}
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
                                        if (typeFields.length === 2) {
                                            typeRemove(index);
                                            orderRemove(index);
                                        }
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
                                typeAppend('');
                                orderAppend('');

                                typeInputValuesRef.current[1] = '';
                                orderInputValuesRef.current[1] = '';

                                setTypeInputValues((prev) => {
                                    const newValues = [...prev];
                                    newValues[1] = '';
                                    return newValues;
                                });
                                setOrderInputValues((prev) => {
                                    const newValues = [...prev];
                                    newValues[1] = '';
                                    return newValues;
                                });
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

                    {/* order */}
                    <Tooltip title="order 값이 가장 낮은 동작이 먼저 실행됩니다. 유효한 값은 1부터 50,000 사이입니다.">
                        <InputLabel htmlFor={`order_${formId}`}>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                order
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </InputLabel>
                    </Tooltip>

                    {
                        orderFields.map((field, index) => (
                            <ControlledTextField
                                key={field.id}
                                name={`order.${index}`}
                                control={control}
                                onChange={(e) => {
                                    orderInputValuesRef.current[index] = e.target.value;
                                }}
                                onBlur={() => {
                                    handleFieldCommit([
                                        { 'order': { index, value: orderInputValuesRef.current?.[index] || '', setter: setOrderInputValues, ref: orderInputValuesRef }}
                                    ]);
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        (e.target as HTMLInputElement).blur();
                                    }
                                }}
                                helperText={`${typeInputValues[index] || `type[${index}]`} 동작의 order 값을 설정해주세요. ${index === 0 ? '(필수)' : '(선택)'}`}
                                idPrefix={formId.toString()}
                                rules={ index === 0 ? { required: '기본 동작의 order 설정은 필수입니다.' } : {} }
                                required={index === 0}
                                sx={{
                                    '& .MuiFormHelperText-root': {
                                        marginTop: '10px',
                                        fontSize: '0.65rem'
                                    }
                                }}
                            />
                        ))
                    }

                    {/* target_group_arn */}
                    <Tooltip title='트래픽을 라우팅할 대상 그룹(Target Group)의 ARN입니다.'>
                        <InputLabel htmlFor={`target_group_arn_${formId}`}>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                target_group_arn
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </InputLabel>
                    </Tooltip>

                    <ControlledTextField
                        name='target_group_arn'
                        control={control}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                (e.target as HTMLInputElement).blur();
                            }
                        }}
                        helperText="타입이 forward 이고 단일 대상 그룹으로 트래픽을 라우팅하려는 경우에만 설정하세요. (선택)"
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

            <Accordion>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '10px 30px 10px 30px' }}>
                    <Typography sx={{ fontWeight: 'bold' }}>Cognito 설정</Typography>
                </AccordionSummary>

                <AccordionDetails sx={{ display: 'grid', gap: '20px' }}>

                    {/* cognito_authentication_request_extra_params */}
                    <Tooltip title="인증 엔드포인트로 리디렉션할 때 요청 URL에 포함할 쿼리 파라미터입니다.">
                        <InputLabel htmlFor={`cognito_authentication_request_extra_params_${formId}`}>
                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                cognito_authentication_request_extra_params
                            </Box>
                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                        </InputLabel>
                    </Tooltip>









                    {
                        cognitoAuthenticationRequestExtraParamsFields.map((field, index) => (
                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                <ControlledTextField
                                    name={`cognito_authentication_request_extra_params.${index}.key`}
                                    control={control}
                                    // onChange={(e) => {
                                    //     typeInputValuesRef.current[index] = e.target.value;
                                    // }}
                                    // onBlur={() => {
                                    //     handleFieldCommit([
                                    //         { 'type': { index, value: typeInputValuesRef.current?.[index] || '', setter: setTypeInputValues, ref: typeInputValuesRef }},
                                    //         { 'order': { index, value: `${typeInputValuesRef.current?.[index] || ''}:`, setter: setOrderInputValues, ref: orderInputValuesRef }}
                                    //     ])
                                    // }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            (e.target as HTMLInputElement).blur();
                                        }
                                    }}
                                    helperText={index === cognitoAuthenticationRequestExtraParamsLastIndex ? "최대 10개까지 허용됩니다. (선택)" : undefined}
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
                                    control={control}
                                    // onChange={(e) => {
                                    //     typeInputValuesRef.current[index] = e.target.value;
                                    // }}
                                    // onBlur={() => {
                                    //     handleFieldCommit([
                                    //         { 'type': { index, value: typeInputValuesRef.current?.[index] || '', setter: setTypeInputValues, ref: typeInputValuesRef }},
                                    //         { 'order': { index, value: `${typeInputValuesRef.current?.[index] || ''}:`, setter: setOrderInputValues, ref: orderInputValuesRef }}
                                    //     ])
                                    // }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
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
                                        if (cognitoAuthenticationRequestExtraParamsFields.length >= 2) {
                                            cognitoAuthenticationRequestExtraParamsRemove(index);
                                        }
                                    }}
                                    disabled={cognitoAuthenticationRequestExtraParamsFields.length === 1 || (index === 0 && cognitoAuthenticationRequestExtraParamsFields.length >= 2)}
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

                            const len = cognitoAuthenticationRequestExtraParamsFields.length;

                            if (len >= 1 && len <= 9) {
                                cognitoAuthenticationRequestExtraParamsAppend({ key: '', value: '' });

                                cognitoAuthenticationRequestExtraParamsInputValuesRef.current[1] = { key: '', value: '' };

                                setCognitoAuthenticationRequestExtraParamsInputValues((prev) => {
                                    const newValues = [...prev];
                                    newValues[1] = { key: '', value: '' };
                                    return newValues;
                                });
                            }
                            setTimeout(() => {
                                if (activeElement) {
                                    activeElement.focus();
                                }
                            }, 0);
                        }}
                        disabled={cognitoAuthenticationRequestExtraParamsFields.length >= 10 }
                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }}}
                    >
                        추가
                    </Button>






















                {/* {
                    .map((field, index) => (
                        <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                            <ControlledTextField
                                name={`cognito_authentication_request_extra_params.${index}`}
                                control={control}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        (e.target as HTMLInputElement).blur();
                                    }
                                }}
                                helperText={index === typeLastIndex ? "forward, redirect, fixed-response 는 필수 항목입니다. authenticate-* 는 선택 항목이며, 사용 시 기본 타입 중 하나를 반드시 함께 설정해야 합니다." : undefined}
                                idPrefix={formId.toString()}
                                rules={ index === 0 ? { required: '기본 동작 설정은 필수입니다.' } : {} }
                                required={index === 0}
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
                                    if (typeFields.length === 2) {
                                        typeRemove(index);
                                        orderRemove(index);
                                    }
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
                } */}



















                </AccordionDetails>
            </Accordion>


























{/* 

                    <ControlledTextField
                        name="target_group_arn"
                        control={control}
                        label="Target Group ARN"
                        helperText="트래픽을 전달할 대상 그룹 ARN"
                        idPrefix={formId.toString()}
                    />
                        <Tooltip title="1~50000 사이 숫자를 입력하세요. 낮을수록 우선순위가 높아집니다.">
                        <InputLabel htmlFor={`priority_${formId}`}>
                            Priority
                            <InfoOutlinedIcon
                            fontSize="small"
                            sx={{ ml: 0.5, verticalAlign: 'middle' }}
                            aria-label="Priority 설명"
                            />
                        </InputLabel>
                        </Tooltip>
                    <ControlledTextField

                    name="priority"
                    control={control}
                    label=""
                    helperText="1~50000 사이 (낮을수록 우선순위 ↑)"
                    
                    idPrefix={formId.toString()}
                    />

                    <Controller
                    name="enabled"
                    control={control}
                    render={({ field }) => (
                        <FormControlLabel
                        control={<Switch {...field} checked={field.value || false} />}
                        label="Enabled"
                        />
                    )}
                    />

                    <ControlledTextField
                    name="duration"
                    control={control}
                    label="Duration (seconds)"
                    helperText="세션 지속 시간 (예: 3600)"
                    idPrefix={formId.toString()}
                    /> */}
                

            {/* Cognito 인증 설정 */}
            <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="h6">Cognito 인증 설정</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ display: 'grid', gap: 2 }}>
                <ControlledTextField
                name="cognito_on_unauthenticated_request"
                control={control}
                label="On Unauthenticated Request"
                helperText="예: authenticate, allow, deny"
                idPrefix={formId.toString()}
                />
                <ControlledTextField
                name="user_pool_arn"
                control={control}
                label="User Pool ARN"
                helperText="Cognito User Pool ARN"
                idPrefix={formId.toString()}
                />
                <ControlledTextField
                name="user_pool_client_id"
                control={control}
                label="User Pool Client ID"
                idPrefix={formId.toString()}
                />
                {/* 추가 cognito_* 필드도 필요하면 추가 */}
            </AccordionDetails>
            </Accordion>

            {/* OIDC 인증 설정 */}
            <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="h6">OIDC 인증 설정</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ display: 'grid', gap: 2 }}>
                <ControlledTextField
                name="issuer"
                control={control}
                label="Issuer URL"
                idPrefix={formId.toString()}
                />
                <ControlledTextField
                name="client_id"
                control={control}
                label="Client ID"
                idPrefix={formId.toString()}
                />
                <ControlledTextField
                name="client_secret"
                control={control}
                label="Client Secret"
                type="password"
                idPrefix={formId.toString()}
                />
                {/* 추가 oidc_* 필드도 필요하면 추가 */}
            </AccordionDetails>
            </Accordion>

            {/* 조건 매칭 */}
            <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="h6">조건 매칭</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ display: 'grid', gap: 2 }}>
                <ControlledTextField
                name="host"
                control={control}
                label="Host"
                idPrefix={formId.toString()}
                />
                <ControlledTextField
                name="path"
                control={control}
                label="Path"
                idPrefix={formId.toString()}
                />
                {/* host_header, http_header_name 등 추가 가능 */}
            </AccordionDetails>
            </Accordion>

            {/* 응답 동작 */}
            <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="h6">응답 동작</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ display: 'grid', gap: 2 }}>
                <ControlledTextField
                name="fixed_status_code"
                control={control}
                label="Fixed Status Code"
                idPrefix={formId.toString()}
                />
                <ControlledTextField
                name="redirect_status_code"
                control={control}
                label="Redirect Status Code"
                idPrefix={formId.toString()}
                />
                <ControlledTextField
                name="message_body"
                control={control}
                label="Message Body"
                multiline
                rows={3}
                idPrefix={formId.toString()}
                />
            </AccordionDetails>
            </Accordion>

            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            <Button type="submit" variant="contained" aria-label="폼 저장">
                저장
            </Button>
            <Button variant="outlined" color="error" onClick={handleFormDelete}
            >
                삭제
            </Button>
            </div>
        </form>
    );
}, (prevProps, nextProps) => {
    return prevProps.formId === nextProps.formId;
});

export default AwsLbListenerRuleCreateForm;
