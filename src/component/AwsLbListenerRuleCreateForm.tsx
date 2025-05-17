import React from 'react';
import { toast } from 'react-toastify';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  Switch,
  FormControlLabel,
  Button,
  Tooltip,
  InputLabel,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useForm, Controller } from 'react-hook-form';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';

type FormValues = Partial<{
  listener_arn: string;
  priority: string;
  target_group_arn: string;
  cognito_on_unauthenticated_request: string;
  cognito_scope: string;
  cognito_session_cookie_name: string;
  cognito_session_timeout: string;
  user_pool_arn: string;
  user_pool_client_id: string;
  user_pool_domain: string;
  authorization_endpoint: string;
  client_id: string;
  client_secret: string;
  issuer: string;
  oidc_on_unauthenticated_request: string;
  oidc_scope: string;
  oidc_session_cookie_name: string;
  oidc_session_timeout: string;
  token_endpoint: string;
  user_info_endpoint: string;
  content_type: string;
  message_body: string;
  fixed_status_code: string;
  duration: string;
  enabled: boolean;
  host: string;
  path: string;
  port: string;
  protocol: string;
  query: string;
  redirect_status_code: string;
  host_header: string;
  http_header_name: string;
  http_header: string;
  query_string: string;
  source_ip: string;
  cognito_authentication_request_extra_params: string;
  oidc_authentication_request_extra_params: string;
}>;

const shallowEqual = (obj1: any, obj2: any) => {
  if (obj1 === obj2) return true;
  if (!obj1 || !obj2) return false;
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);
  if (keys1.length !== keys2.length) return false;
  return keys1.every((key) => obj1[key] === obj2[key]);
};

// 공통 입력 필드 컴포넌트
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
}: {
  name: keyof FormValues;
  control: any;
  label: React.ReactNode;
  helperText?: string;
  type?: string;
  multiline?: boolean;
  rows?: number;
  required?: boolean;
  idPrefix: string;
}) => (
  <Controller
    name={name}
    control={control}
    render={({ field }) => (
      <TextField
        {...field}
        id={`${name}_${idPrefix}`}
        label={label}
        fullWidth
        helperText={helperText}
        type={type}
        multiline={multiline}
        rows={rows}
        required={required}
      />
    )}
  />
);

const AwsLbListenerRuleCreateForm = React.memo(
  ({
    formId,
    data,
    onDelete,
  }: {
    formId: number;
    data?: FormValues;
    onDelete: () => void;
  }) => {
    const { createFormDataMap, setCreateFormDataMap } =
      React.useContext(GlobalContext);

    const { toastOptions } = React.useContext(ToastContext);

    const defaultValues: FormValues = {
      listener_arn:
        'arn:aws:elasticloadbalancing:us-west-1:560412178918:listener/app/nginx-alb/f57e48cd82b4685f/1336e2b704ccb493',
      priority: '300',
      target_group_arn:
        'arn:aws:elasticloadbalancing:us-west-1:560412178918:targetgroup/nginx-tg/714e353a18d880a0',
      duration: '3600',
      enabled: false,
      // 나머지 초기값 생략 (빈 문자열 기본)
      ...data,
    };

    const { control, handleSubmit, reset } = useForm<FormValues>({
      defaultValues,
    });

    React.useEffect(() => {
      if (data) reset(data);
    }, [data, reset]);

    const handleFormSubmit = (formData: FormValues) => {
      const exists = Boolean(createFormDataMap?.[formId]);

      setCreateFormDataMap((prev) => ({
        ...prev,
        [formId]: formData,
      }));

      if (exists) {
        toast.info('기존 리소스를 업데이트했습니다.', toastOptions.message);
      } else {
        toast.success('리소스를 추가했습니다.', toastOptions.message);
      }
    };

    return (
      <form onSubmit={handleSubmit(handleFormSubmit)} className="accordion-wrapper">
        {/* 기본 설정 */}
        <Accordion defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">기본 설정</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ display: 'grid', gap: 2 }}>
            <Tooltip title="이 ARN은 AWS에서 생성한 리스너의 고유 식별자입니다.">
              <InputLabel htmlFor={`listener_arn_${formId}`}>
                listener_arn
                <InfoOutlinedIcon
                  fontSize="small"
                  sx={{ ml: 0.5, verticalAlign: 'middle' }}
                  aria-label="Listener ARN 설명"
                />
              </InputLabel>
            </Tooltip>

            <ControlledTextField
              name="listener_arn"
              control={control}
              label="listener_arn"
              helperText="ALB 리스너 ARN (필수)"
              idPrefix={formId.toString()}
              required
            />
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
              type="number"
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
            />
          </AccordionDetails>
        </Accordion>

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
          <Button type="submit" variant="contained">
            저장
          </Button>
          <Button variant="outlined" color="error" onClick={onDelete}>
            삭제
          </Button>
        </div>
      </form>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.formId === nextProps.formId && shallowEqual(prevProps.data, nextProps.data);
  }
);

export default AwsLbListenerRuleCreateForm;
