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
            {
                editableTd(
                    index,
                    'spot_instance_type',
                    rule.spot_instance_type || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'spot_instance_type', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'valid_until',
                    rule.valid_until || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'valid_until', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'instance_type',
                    rule.instance_type || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'instance_type', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'ipv6_address_count',
                    rule.ipv6_address_count || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ipv6_address_count', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'ipv6_addresses',
                    rule.ipv6_addresses?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'ipv6_addresses', updatedValue.split('\n'));
                    },
                    'Enter one per line'
                )
            }
            {
                editableTd(
                    index,
                    'key_name',
                    rule.key_name || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'key_name', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'lt_id',
                    rule.lt_id || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'lt_id', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'lt_name',
                    rule.lt_name || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'lt_name', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'lt_version',
                    rule.lt_version || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'lt_version', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'auto_recovery',
                    rule.auto_recovery || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'auto_recovery', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'http_endpoint',
                    rule.http_endpoint || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'http_endpoint', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'http_protocol_ipv6',
                    rule.http_protocol_ipv6 || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'http_protocol_ipv6', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'http_put_response_hop_limit',
                    rule.http_put_response_hop_limit || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'http_put_response_hop_limit', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'http_tokens',
                    rule.http_tokens || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'http_tokens', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'instance_metadata_tags',
                    rule.instance_metadata_tags || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'instance_metadata_tags', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'monitoring',
                    rule.monitoring? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'monitoring', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'eni_delete_on_termination',
                    rule.eni_delete_on_termination?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'eni_delete_on_termination', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'device_index',
                    rule.device_index?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'device_index', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'network_card_index',
                    rule.network_card_index?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'network_card_index', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'network_interface_id',
                    rule.network_interface_id?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'network_interface_id', updatedValue.split('\n'));
                    },
                    'Enter one per line (Empty lines count as empty values)'
                )
            }
            {
                editableTd(
                    index,
                    'placement_group',
                    rule.placement_group || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'placement_group', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'placement_partition_number',
                    rule.placement_partition_number || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'placement_partition_number', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'enable_resource_name_dns_a_record',
                    rule.enable_resource_name_dns_a_record? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'enable_resource_name_dns_a_record', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'enable_resource_name_dns_aaaa_record',
                    rule.enable_resource_name_dns_aaaa_record? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'enable_resource_name_dns_aaaa_record', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'hostname_type',
                    rule.hostname_type || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'hostname_type', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'private_ip',
                    rule.private_ip || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'private_ip', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'root_delete_on_termination',
                    rule.root_delete_on_termination? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'root_delete_on_termination', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'root_encrypted',
                    rule.root_encrypted? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'root_encrypted', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'root_iops',
                    rule.root_iops || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'root_iops', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'root_kms_key_id',
                    rule.root_kms_key_id || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'root_kms_key_id', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'root_throughput',
                    rule.root_throughput || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'root_throughput', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'root_volume_size',
                    rule.root_volume_size || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'root_volume_size', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'root_volume_type',
                    rule.root_volume_type || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'root_volume_type', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'root_tags',
                    rule.root_tags?
                        Object.entries(rule.root_tags)
                            .map(
                                ([key, value]) => {
                                    return `${key}{{__:__}}${value}`
                                }
                            ).join('\n')
                        :
                        '',
                    (updatedValue: string) => {
                        const parsedObject = updatedValue
                            .split('\n')
                            .map((pair) => pair.split('{{__:__}}'))
                            .reduce(
                                (acc, [k, v]) => {
                                    if (k) acc[k] = v ?? '';
                                    return acc;
                                }, {} as Record<string, string>
                            );
                        handleInlineEdit(rule, 'root_tags', parsedObject);
                    },
                    'e.g. key1{{__:__}}value1 (Enter for new line)'
                )
            }
            {
                editableTd(
                    index,
                    'secondary_private_ips',
                    rule.secondary_private_ips?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'secondary_private_ips', updatedValue.split('\n'));
                    },
                    'Enter one per line'
                )
            }
            {
                editableTd(
                    index,
                    'security_groups',
                    rule.security_groups?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'security_groups', updatedValue.split('\n'));
                    },
                    'Enter one per line'
                )
            }
            {
                editableTd(
                    index,
                    'source_dest_check',
                    rule.source_dest_check? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'source_dest_check', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'subnet_id',
                    rule.subnet_id || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'subnet_id', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'tenancy',
                    rule.tenancy || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'tenancy', updatedValue);
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'user_data',
                    rule.user_data || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'user_data', updatedValue);
                    },
                    'Enter for new line'
                )
            }
            {
                editableTd(
                    index,
                    'user_data_replace_on_change',
                    rule.user_data_replace_on_change? 'true' : 'false',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'user_data_replace_on_change', toBoolean(updatedValue));
                    },
                    ''
                )
            }
            {
                editableTd(
                    index,
                    'volume_tags',
                    rule.volume_tags?
                        Object.entries(rule.volume_tags)
                            .map(
                                ([key, value]) => {
                                    return `${key}{{__:__}}${value}`
                                }
                            ).join('\n')
                        :
                        '',
                    (updatedValue: string) => {
                        const parsedObject = updatedValue
                            .split('\n')
                            .map((pair) => pair.split('{{__:__}}'))
                            .reduce(
                                (acc, [k, v]) => {
                                    if (k) acc[k] = v ?? '';
                                    return acc;
                                }, {} as Record<string, string>
                            );
                        handleInlineEdit(rule, 'volume_tags', parsedObject);
                    },
                    'e.g. key1{{__:__}}value1 (Enter for new line)'
                )
            }
            {
                editableTd(
                    index,
                    'vpc_security_group_ids',
                    rule.vpc_security_group_ids?.join('\n') || '',
                    (updatedValue: string) => {
                        handleInlineEdit(rule, 'vpc_security_group_ids', updatedValue.split('\n'));
                    },
                    'Enter one per line'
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
                            ).join('\n')
                        :
                        '',
                    (updatedValue: string) => {
                        const parsedObject = updatedValue
                            .split('\n')
                            .map((pair) => pair.split('{{__:__}}'))
                            .reduce(
                                (acc, [k, v]) => {
                                    if (k) acc[k] = v ?? '';
                                    return acc;
                                }, {} as Record<string, string>
                            );
                        handleInlineEdit(rule, 'tags', parsedObject);
                    },
                    'e.g. key1{{__:__}}value1 (Enter for new line)'
                )
            }
        </tr>
    )
}

export default AwsInstanceUpdateRows;
