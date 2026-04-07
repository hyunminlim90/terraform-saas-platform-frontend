import React from 'react';

import { AwsInlineEditingProviderProps, AwsInlineEditingContextType } from '../types/context/AwsInlineEditingContext'

import { GlobalContext } from '../context/GlobalContext';

export const AwsInlineEditingContext = React.createContext<AwsInlineEditingContextType>({
    editableTd: () => <></>,

    handleInlineEdit: () => {}
});

export const AwsInlineEditingProvider = ({ children }: AwsInlineEditingProviderProps) => {

    const { 
        resource,
        setResource,

        tab
    } = React.useContext(GlobalContext);

    const [editingCell, setEditingCell] = React.useState<{rowIndex: number; columnKey: string; originalValue: string;} | null>(null);

    const handleInlineEdit = (targetItem: any, key: string, value: any) => {
        if (!resource || !tab || !(tab in resource)) return;
    
        setResource((prevResource: any) => {
            const updated = prevResource[tab].map((item: any) => {
                if (item === targetItem) {
                    return {
                        ...item,
                        [key]: value
                    };
                }
                return item;
            });
    
            return {
                ...prevResource,
                [tab]: updated
            };
        });
    };

    const textareaArray = [
        'arn',
        'query_string',

        'ebs_delete_on_termination',
        'ebs_device_name',
        'ebs_encrypted',
        'ebs_iops',
        'ebs_kms_key_id',
        'snapshot_id',
        'ebs_tags',
        'ebs_throughput',
        'ebs_volume_size',
        'ebs_volume_type',
        'ephemeral_device_name',
        'no_device',
        'virtual_name',
        'ipv6_addresses',
        'eni_delete_on_termination',
        'device_index',
        'network_card_index',
        'network_interface_id',
        'root_tags',
        'secondary_private_ips',
        'security_groups',
        'user_data',
        'volume_tags',
        'vpc_security_group_ids',

        'container_definitions',
        'expression',
        'constraints_type',
        'requires_compatibilities',
        'volume_name',
        'host_path',
        'configure_at_launch',
        'autoprovision',
        'driver',
        'scope',
        'labels',
        'driver_opts',
        'efs_file_system_id',
        'efs_root_directory',
        'transit_encryption',
        'transit_encryption_port',
        'access_point_id',
        'iam',
        'fsx_file_system_id',
        'fsx_root_directory',
        'credentials_parameter',
        'domain',

        'alarm_names',
        'base',
        'capacity_provider',
        'weight',
        'hook_details',
        'hook_target_arn',
        'lifecycle_stages',
        'lifecycle_hook_role_arn',
        'lb_container_name',
        'lb_container_port',
        'elb_name',
        'lb_target_group_arn',
        'alternate_target_group_arn',
        'production_listener_rule',
        'lb_advanced_role_arn',
        'test_listener_rule',
        'security_groups',
        'subnets',
        'field',
        'ordered_placement_type',
        'expression',
        'placement_constraint_type',
        'options',
        'secret_option_name',
        'value_from',
        'discovery_name',
        'ingress_port_override',
        'service_port_name',
        'dns_name',
        'client_alias_port',
        'header_name',
        'exact',
        'idle_timeout_seconds',
        'per_request_timeout_seconds',
        'tls_role_arn',
        'kms_key',
        'aws_pca_authority_arn',
        'triggers',
        'volume_propagate_tags',
        'resource_type',
        'volume_tags',
        'vpc_lattice_port_name',
        'vpc_lattice_role_arn',
        'vpc_lattice_target_group_arn',

        'setting_name',
        'setting_value',

        'secondary_allocation_ids',
        'secondary_private_ip_addresses',

        'tunnel1_ike_versions',
        'tunnel1_phase1_dh_group_numbers',
        'tunnel1_phase1_encryption_algorithms',
        'tunnel1_phase1_integrity_algorithms',
        'tunnel2_phase1_encryption_algorithms',
        'tunnel2_phase1_integrity_algorithms',
        'tunnel2_phase2_encryption_algorithms',
        'tunnel2_phase2_integrity_algorithms',
        'tunnel1_phase2_dh_group_numbers',
        'tunnel1_phase2_encryption_algorithms',
        'tunnel1_phase2_integrity_algorithms',
        'tunnel2_ike_versions',
        'tunnel2_phase1_dh_group_numbers',
        'tunnel2_phase2_dh_group_numbers',

        'policy',
        'route_table_ids',
        'security_group_ids',
        'subnet_ids',
        'ipv4',
        'ipv6',
        'subnet_id',

        'cidr_blocks',
        'ipv6_cidr_blocks',
        'prefix_list_ids',

        'ip_addresses',

        'attachment_arn',
        'endpoint_id',
        'weight',
        'endpoint_port',
        'listener_port',
        'client_ip_preservation_enabled',

        'propagating_vgws',
        'cidr_block',
        'ipv6_cidr_block',
        'destination_prefix_list_id',
        'carrier_gateway_id',
        'core_network_arn',
        'egress_only_gateway_id',
        'gateway_id',
        'local_gateway_id',
        'nat_gateway_id',
        'network_interface_id',
        'transit_gateway_id',
        'vpc_endpoint_id',
        'vpc_peering_connection_id',

        'allocation_resource_tags',

        'ingress_protocol',
        'ingress_description',
        'egress_protocol',
        'egress_description',
        'ingress_from_port',
        'ingress_to_port',
        'egress_from_port',
        'egress_to_port',
        'ingress_self',
        'egress_self',
        'ingress_cidr_blocks',
        'ingress_ipv6_cidr_blocks',
        'ingress_prefix_list_ids',
        'ingress_security_groups',
        'egress_cidr_blocks',
        'egress_ipv6_cidr_blocks',
        'egress_prefix_list_ids',
        'egress_security_groups',

        'cidr',
        'description',

        'user_data',
        'root_dev_tags',
        'volume_tags',
        'ipv6_addresses',
        'secondary_private_ips',
        'vpc_security_group_ids',
        'security_groups',
        'ebs_dev_device_name',
        'ebs_dev_kms_key_id',
        'ebs_dev_snapshot_id',
        'ebs_dev_volume_type',
        'eph_dev_device_name',
        'virtual_name',
        'secondary_subnet_id',
        'interface_type',
        'ebs_dev_iops',
        'ebs_dev_throughput',
        'ebs_dev_volume_size',
        'network_card_index',
        'device_index',
        'private_ip_address_count',
        'ebs_dev_delete_on_termination',
        'ebs_dev_encrypted',
        'no_device',
        'sec_eni_delete_on_termination',
        'ebs_dev_tags',
        'private_ip_addresses',

        /** 공통부 */
        'tags'
    ];

    const editableTd = (
        index: number,
        compareKey: string,
        renderValue: string | undefined,
        onCommitEdit: (value: string) => void,
        placeholder: string
    ) => {
        return (
            <td
                data-tooltip-id="td-edit-tooltip"
                data-tooltip-content="🔧 클릭!"
                style={{
                    whiteSpace: 'pre-line',
                    ...(
                        compareKey === 'user_data' ? 
                            {
                                maxWidth: '650px',
                                overflowWrap: 'break-word',
                                wordBreak: 'break-word'
                            }
                            :
                            {}
                    ),
                    ...(
                        textareaArray.includes(compareKey) ? 
                            { textAlign: 'left' }
                            :
                            {}
                    )
                }}
                onClick={() =>
                    setEditingCell({ rowIndex: index, columnKey: compareKey, originalValue: renderValue ?? '' })
                }
            >
                {
                    editingCell?.rowIndex === index && editingCell.columnKey === compareKey ? 
                        (
                            textareaArray.includes(compareKey) ? 
                            (
                                <textarea
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        boxSizing: 'border-box',
                                        border: 'none',
                                        padding: '6px',
                                        fontSize: 'inherit',
                                        fontFamily: 'inherit',
                                        background: 'transparent',
                                        ...(
                                            compareKey === 'user_data' && renderValue !== '' ? 
                                                { minHeight: '650px', minWidth: '650px' }
                                                :
                                                { minWidth: '350px', }
                                        )
                                    }}
                                    placeholder={placeholder}
                                    autoFocus
                                    defaultValue={renderValue}
                                    onBlur={(e) => {
                                        const newValue = e.target.value;
                                        if (newValue !== editingCell.originalValue) {
                                            onCommitEdit(newValue);
                                        }
                                        setEditingCell(null);
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Escape') {
                                            setEditingCell(null);
                                        }
                                    }}
                                />
                            ) 
                            :
                            (
                                <input
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        boxSizing: 'border-box',
                                        border: 'none',
                                        padding: '6px',
                                        fontSize: 'inherit',
                                        fontFamily: 'inherit',
                                        background: 'transparent',
                                        ...(
                                            compareKey === 'cognito_authentication_request_extra_params' ||
                                            compareKey === 'oidc_authentication_request_extra_params' ||
                                            compareKey === 'host_header' ||
                                            compareKey === 'http_header_name' ||
                                            compareKey === 'http_request_method' ||
                                            compareKey === 'path_pattern' ||
                                            compareKey === 'source_ip' ||
                                            compareKey === 'tags' ?
                                                { minWidth: '400px' }
                                                :
                                                (
                                                    compareKey === 'order' ||
                                                    compareKey === 'weight' ?
                                                        { minWidth: '475px' }
                                                        :
                                                        (
                                                            compareKey === 'http_header' ?
                                                                { minWidth: '600px' }
                                                                :
                                                                {}
                                                        )
                                                )
                                        )
                                    }}
                                    placeholder={placeholder}
                                    autoFocus
                                    defaultValue={renderValue}
                                    onBlur={(e) => {
                                        const newValue = e.target.value;
                                        if (newValue !== editingCell.originalValue) {
                                            onCommitEdit(newValue);
                                        }
                                        setEditingCell(null);
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            const newValue = (e.target as HTMLInputElement).value;
                                            if (newValue !== editingCell.originalValue) {
                                                onCommitEdit(newValue);
                                            }
                                            setEditingCell(null);
                                        }
                                        else if (e.key === 'Escape') {
                                            setEditingCell(null);
                                        }
                                    }}
                                />
                            )
                        ) 
                        : 
                        (
                            renderValue
                        )
                }
            </td>
        );
    };

    // console.log("AwsInlineEditingContext 렌더링됨");
    return (
        <AwsInlineEditingContext.Provider value={{
            editableTd,

            handleInlineEdit
        }}> 
            {children} 
        </AwsInlineEditingContext.Provider>
    );
};

export default AwsInlineEditingContext;
