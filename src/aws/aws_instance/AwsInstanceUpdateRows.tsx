import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsInstanceUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

    const {
        editableTd,

        handleInlineEdit
    } = React.useContext(AwsInlineEditingContext);

    const {
        currentPage
    } = React.useContext(AwsPaginationContext);

    const {
        toBoolean
    } = React.useContext(GlobalContext);

    // console.log("AwsInstanceUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>
            {
                editableTd(
                    index,
                    'tags.Name',
                    rule.tags?.Name || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'tags', { ...rule.tags, Name: updatedValue });
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'ami',
                    rule.ami || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ami', updatedValue );
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'associate_public_ip_address',
                    rule.associate_public_ip_address? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'associate_public_ip_address', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'availability_zone',
                    rule.availability_zone || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'availability_zone', updatedValue );
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'capacity_reservation_preference',
                    rule.capacity_reservation_preference || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'capacity_reservation_preference', updatedValue );
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'capacity_reservation_id',
                    rule.capacity_reservation_id || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'capacity_reservation_id', updatedValue );
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'capacity_reservation_resource_group_arn',
                    rule.capacity_reservation_resource_group_arn || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'capacity_reservation_resource_group_arn', updatedValue );
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'amd_sev_snp',
                    rule.amd_sev_snp || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'amd_sev_snp', updatedValue );
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'core_count',
                    rule.core_count || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'core_count', updatedValue );
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'threads_per_core',
                    rule.threads_per_core || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'threads_per_core', updatedValue );
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'cpu_credits',
                    rule.cpu_credits || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'cpu_credits', updatedValue );
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'disable_api_stop',
                    rule.disable_api_stop? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'disable_api_stop', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'disable_api_termination',
                    rule.disable_api_termination? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'disable_api_termination', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'ebs_delete_on_termination',
                    rule.ebs_delete_on_termination?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ebs_delete_on_termination', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'ebs_device_name',
                    rule.ebs_device_name?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ebs_device_name', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'ebs_encrypted',
                    rule.ebs_encrypted?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ebs_encrypted', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'ebs_iops',
                    rule.ebs_iops?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ebs_iops', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'ebs_kms_key_id',
                    rule.ebs_kms_key_id?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ebs_kms_key_id', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'snapshot_id',
                    rule.snapshot_id?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'snapshot_id', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'ebs_tags',
                    rule.ebs_tags?
                        rule.ebs_tags
                            .map((obj: any) => {
                                return Object.entries(obj)
                                    .map(
                                        ([key, value]) => {
                                            return `${key}{{__:__}}${value}`
                                        }
                                    )
                                    .join('{{__,__}}')
                            }).join('\n')
                        : 
                        '',
                    (updatedValue: string) => {
                        const parsedListObject = updatedValue
                            .split('\n')
                            .map((line) => {
                                return line
                                    .split('{{__,__}}')
                                    .map((pair) => pair.split('{{__:__}}'))
                                    .reduce(
                                        (acc, [k, v]) => {
                                            if (k) acc[k] = v ?? '';
                                            return acc;
                                        }, {} as Record<string, string>
                                    )
                            });
                        handleInlineEdit(rule, 'ebs_tags', parsedListObject);
                    },
                    'e.g. k1{{__:__}}v1{{__,__}}k2{{__:__}}v2 (Enter for new line)'
                )
            }
            {
                editableTd(
                    index,
                    'ebs_throughput',
                    rule.ebs_throughput?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ebs_throughput', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'ebs_volume_size',
                    rule.ebs_volume_size?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ebs_volume_size', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'ebs_volume_type',
                    rule.ebs_volume_type?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ebs_volume_type', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'ebs_optimized',
                    rule.ebs_optimized? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ebs_optimized', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'enable_primary_ipv6',
                    rule.enable_primary_ipv6? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'enable_primary_ipv6', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'enabled',
                    rule.enabled? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'enabled', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'ephemeral_device_name',
                    rule.ephemeral_device_name?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ephemeral_device_name', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'no_device',
                    rule.no_device?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'no_device', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'virtual_name',
                    rule.virtual_name?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'virtual_name', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'get_password_data',
                    rule.get_password_data? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'get_password_data', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'hibernation',
                    rule.hibernation? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'hibernation', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'host_id',
                    rule.host_id || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'host_id', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'host_resource_group_arn',
                    rule.host_resource_group_arn || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'host_resource_group_arn', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'iam_instance_profile',
                    rule.iam_instance_profile || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'iam_instance_profile', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'instance_initiated_shutdown_behavior',
                    rule.instance_initiated_shutdown_behavior || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'instance_initiated_shutdown_behavior', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'market_type',
                    rule.market_type || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'market_type', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'instance_interruption_behavior',
                    rule.instance_interruption_behavior || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'instance_interruption_behavior', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'max_price',
                    rule.max_price || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'max_price', updatedValue);
                    },
                    ''
                )
            }





{/** start */}

            
            



            

























            {
                editableTd(
                    index,
                    'listener_arn',
                    rule.listener_arn || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'listener_arn', updatedValue );
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'priority',
                    rule.priority || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'priority', updatedValue );
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'type',
                    rule.type?.join(', ') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'type', updatedValue.replace(/\s+/g, '').split(','));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'order',
                    rule.order?.join(', ') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'order', updatedValue.replace(/\s+/g, '').split(','));
                    },
                    'type:order 형식으로 입력하세요. (예: forward:2, authenticate-cognito:1)'
                )
            }
            {
                editableTd(
                    index,
                    'target_group_arn',
                    rule.target_group_arn || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'target_group_arn', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'cognito_authentication_request_extra_params',
                    rule.cognito_authentication_request_extra_params?.join('{{__,__}}') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'cognito_authentication_request_extra_params', updatedValue.split('{{__,__}}'));
                    },
                    '예: key1{{__:__}}value1{{__,__}}key2{{__:__}}value2'
                )
            }
            {
                editableTd(
                    index,
                    'cognito_on_unauthenticated_request',
                    rule.cognito_on_unauthenticated_request || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'cognito_on_unauthenticated_request', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'cognito_scope',
                    rule.cognito_scope || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'cognito_scope', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'cognito_session_cookie_name',
                    rule.cognito_session_cookie_name || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'cognito_session_cookie_name', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'cognito_session_timeout',
                    rule.cognito_session_timeout || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'cognito_session_timeout', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'user_pool_arn',
                    rule.user_pool_arn || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'user_pool_arn', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'user_pool_client_id',
                    rule.user_pool_client_id || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'user_pool_client_id', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'user_pool_domain',
                    rule.user_pool_domain || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'user_pool_domain', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'oidc_authentication_request_extra_params',
                    rule.oidc_authentication_request_extra_params?.join('{{__,__}}') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'oidc_authentication_request_extra_params', updatedValue.split('{{__,__}}'));
                    },
                    '예: key1{{__:__}}value1{{__,__}}key2{{__:__}}value2'
                )
            }
            {
                editableTd(
                    index,
                    'authorization_endpoint',
                    rule.authorization_endpoint || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'authorization_endpoint', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'client_id',
                    rule.client_id || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'client_id', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'client_secret',
                    rule.client_secret || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'client_secret', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'issuer',
                    rule.issuer || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'issuer', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'oidc_on_unauthenticated_request',
                    rule.oidc_on_unauthenticated_request || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'oidc_on_unauthenticated_request', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'oidc_scope',
                    rule.oidc_scope || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'oidc_scope', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'oidc_session_cookie_name',
                    rule.oidc_session_cookie_name || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'oidc_session_cookie_name', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'oidc_session_timeout',
                    rule.oidc_session_timeout || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'oidc_session_timeout', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'token_endpoint',
                    rule.token_endpoint || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'token_endpoint', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'user_info_endpoint',
                    rule.user_info_endpoint || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'user_info_endpoint', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'content_type',
                    rule.content_type || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'content_type', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'message_body',
                    rule.message_body || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'message_body', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'fixed_status_code',
                    rule.fixed_status_code || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'fixed_status_code', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'duration',
                    rule.duration || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'duration', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'enabled',
                    rule.enabled? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'enabled', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'arn',
                    rule.arn?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'arn', updatedValue.split('\n').filter(Boolean));
                    },
                    'ARN을 한 줄에 하나씩 입력하세요. (Enter로 줄바꿈)'
                )
            }
            {
                editableTd(
                    index,
                    'weight',
                    rule.weight?.join(', ') || '',
                    (updatedValue: string) => {
                        const cleanedValue = updatedValue.endsWith(',') ?
                            updatedValue.slice(0, -1)
                            : 
                            updatedValue
                        handleInlineEdit(rule, 'weight', cleanedValue.replace(/\s+/g, '').split(','));
                    },
                    '입력한 ARN 순서대로 weight 값을 쉼표로 구분해 입력해주세요. (예: 50,30,20)'
                )
            }
            {
                editableTd(
                    index,
                    'host',
                    rule.host || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'host', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'path',
                    rule.path || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'path', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'port',
                    rule.port || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'port', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'protocol',
                    rule.protocol || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'protocol', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'query',
                    rule.query || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'query', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'redirect_status_code',
                    rule.redirect_status_code || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'redirect_status_code', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'host_header',
                    rule.host_header?.join(', ') || '',
                    (updatedValue: string) => {
                        const cleanedValue = updatedValue.endsWith(',') ?
                            updatedValue.slice(0, -1)
                            : 
                            updatedValue
                        handleInlineEdit(rule, 'host_header', cleanedValue.replace(/\s+/g, '').split(','));
                    },
                    'host header 값을 쉼표로 구분해 입력해주세요.'
                )
            }
            {
                editableTd(
                    index,
                    'http_header_name',
                    rule.http_header_name?.join(', ') || '',
                    (updatedValue: string) => {
                        const cleanedValue = updatedValue.endsWith(',') ?
                            updatedValue.slice(0, -1)
                            : 
                            updatedValue
                        handleInlineEdit(rule, 'http_header_name', cleanedValue.replace(/\s+/g, '').split(','));
                    },
                    'http header name 값을 쉼표로 구분해 입력해주세요.'
                )
            }
            {
                editableTd(
                    index,
                    'http_header',
                    rule.http_header?.join('{{__,__}}') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'http_header', updatedValue.replace(/\s+/g, '').split('{{__,__}}'));
                    },
                    '입력한 http_header_name 순서대로 값을 입력해주세요. 예: v1-1{{__&__}}v1-2{{__,__}}v2 ...'
                )
            }
            {
                editableTd(
                    index,
                    'http_request_method',
                    rule.http_request_method?.join(', ') || '',
                    (updatedValue: string) => {
                        const cleanedValue = updatedValue.endsWith(',') ?
                            updatedValue.slice(0, -1)
                            : 
                            updatedValue
                        handleInlineEdit(rule, 'http_request_method', cleanedValue.replace(/\s+/g, '').split(','));
                    },
                    'http request method 값을 쉼표로 구분해 입력해주세요.'
                )
            }
            {
                editableTd(
                    index,
                    'path_pattern',
                    rule.path_pattern?.join(', ') || '',
                    (updatedValue: string) => {
                        const cleanedValue = updatedValue.endsWith(',') ?
                            updatedValue.slice(0, -1)
                            : 
                            updatedValue
                        handleInlineEdit(rule, 'path_pattern', cleanedValue.replace(/\s+/g, '').split(','));
                    },
                    'path pattern 값을 쉼표로 구분해 입력해주세요.'
                )
            }
            {
                editableTd(
                    index,
                    'query_string',
                    rule.query_string?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'query_string', updatedValue.split('\n').filter(Boolean));
                    },
                    'query string 값을 한 줄에 하나씩 입력하세요. 예: k{{__:__}}v{{__,__}}vOnly ... (Enter로 줄바꿈)'
                )
            }
            {
                editableTd(
                    index,
                    'source_ip',
                    rule.source_ip?.join(', ') || '',
                    (updatedValue: string) => {
                        const cleanedValue = updatedValue.endsWith(',') ?
                            updatedValue.slice(0, -1)
                            : 
                            updatedValue
                        handleInlineEdit(rule, 'source_ip', cleanedValue.replace(/\s+/g, '').split(','));
                    },
                    'source ip 값을 쉼표로 구분해 입력해주세요.'
                )
            }
            {
                editableTd(
                    index,
                    'tags',
                    rule.tags?
                        Object.entries(rule.tags)
                            .map(
                                ([key, value]) => {
                                    return `${key}{{__:__}}${value}`
                                }
                            ).join('{{__,__}}')
                        :
                        '',
                    (updatedValue: string) => {
                        const parsedObject = updatedValue
                            .split('{{__,__}}')
                            .map((pair) => pair.split('{{__:__}}'))
                            .reduce(
                                (acc, [k, v]) => {
                                    if (k) acc[k] = v ?? '';
                                    return acc;
                                }, {} as Record<string, string>
                            );
                        handleInlineEdit(rule, 'tags', parsedObject);
                    },
                    '예: key1{{__:__}}value1{{__,__}}key2{{__:__}}value2'
                )
            }
        </tr>
    )
}

export default AwsInstanceUpdateRows;
