import React from 'react';

import { AwsColumnProviderProps, AwsColumnContextType } from '../types/context/AwsColumnContext'

export const AwsColumnContext = React.createContext<AwsColumnContextType>({
    awsVpcColumns: [],
    awsSubnetColumns: [],
    awsRouteColumns: [],
    awsNatGatewayColumns: [],
    awsEc2TransitGatewayColumns: [],
    awsEc2TransitGatewayVpcAttachmentColumns: [],
    awsVpnConnectionColumns: [],
    awsVpcEndpointColumns: [],
    awsSecurityGroupRuleColumns: [],
    awsGlobalacceleratorAcceleratorColumns: [],
    awsGlobalacceleratorEndpointGroupColumns: [],
    awsRouteTableColumns: [],
    awsVpcPeeringConnectionColumns: [],
    awsEipColumns: [],
    awsVpcIpamPoolColumns: [],
    awsSecurityGroupColumns: [],
    awsS3BucketColumns: [],
    awsEc2ManagedPrefixListColumns: [],
    awsInstanceColumns: [],
    awsInternetGatewayColumns: [],
    awsRouteTableAssociationColumns: []
});

export const AwsColumnProvider = ({ children }: AwsColumnProviderProps) => {

    const awsVpcColumns = [
        'name',
        'assign_generated_ipv6_cidr_block',
        'cidr_block',
        'enable_dns_hostnames',
        'enable_dns_support',
        'enable_network_address_usage_metrics',
        'instance_tenancy',
        'ipv4_ipam_pool_id',
        'ipv4_netmask_length',
        'ipv6_cidr_block',
        'ipv6_cidr_block_network_border_group',
        'ipv6_ipam_pool_id',
        'ipv6_netmask_length',
        'region',
        'tags'
    ];
    const awsSubnetColumns = [
        'name',

        'vpc_id',
        'assign_ipv6_address_on_creation',
        'availability_zone',
        'availability_zone_id',
        'cidr_block',
        'customer_owned_ipv4_pool',
        'enable_dns64',
        'enable_lni_at_device_index',
        'enable_resource_name_dns_a_record_on_launch',
        'enable_resource_name_dns_aaaa_record_on_launch',
        'ipv6_cidr_block',
        'ipv6_native',
        'map_customer_owned_ip_on_launch',
        'map_public_ip_on_launch',
        'outpost_arn',
        'private_dns_hostname_type_on_launch',
        'region',
        
        'tags'
    ];
    const awsRouteColumns = [
        'name',

        'carrier_gateway_id',
        'core_network_arn',
        'destination_cidr_block',
        'destination_ipv6_cidr_block',
        'destination_prefix_list_id',
        'egress_only_gateway_id',
        'gateway_id',
        'local_gateway_id',
        'nat_gateway_id',
        'network_interface_id',
        'region',
        'route_table_id',
        'transit_gateway_id',
        'vpc_endpoint_id',
        'vpc_peering_connection_id',
    ];
    const awsNatGatewayColumns = [
        'name',

        'allocation_id',
        'connectivity_type',
        'private_ip',
        'region',
        'secondary_allocation_ids',
        'secondary_private_ip_address_count',
        'secondary_private_ip_addresses',
        'subnet_id',
        
        'tags'
    ];
    const awsEc2TransitGatewayColumns = [
        'name',

        'amazon_side_asn',
        'auto_accept_shared_attachments',
        'default_route_table_association',
        'default_route_table_propagation',
        'description',
        'dns_support',
        'multicast_support',
        'region',
        'security_group_referencing_support',
        'transit_gateway_cidr_blocks',
        'vpn_ecmp_support',
        
        'tags'
    ];
    const awsEc2TransitGatewayVpcAttachmentColumns = [
        'name',

        'appliance_mode_support',
        'dns_support',
        'ipv6_support',
        'region',
        'security_group_referencing_support',
        'subnet_ids',
        'transit_gateway_default_route_table_association',
        'transit_gateway_default_route_table_propagation',
        'transit_gateway_id',
        'vpc_id',

        'tags'
    ];
    const awsVpnConnectionColumns = [
        'name',
        
        'customer_gateway_id',
        'enable_acceleration',
        'local_ipv4_network_cidr',
        'local_ipv6_network_cidr',
        'outside_ip_address_type',
        'preshared_key_storage',
        'region',
        'remote_ipv4_network_cidr',
        'remote_ipv6_network_cidr',
        'static_routes_only',
        'transit_gateway_id',
        'transport_transit_gateway_attachment_id',
        'tunnel1_dpd_timeout_action',
        'tunnel1_dpd_timeout_seconds',
        'tunnel1_enable_tunnel_lifecycle_control',
        'tunnel1_ike_versions',
        'tunnel1_inside_cidr',
        'tunnel1_inside_ipv6_cidr',
        'tunnel1_phase1_dh_group_numbers',
        'tunnel1_phase1_encryption_algorithms',
        'tunnel1_phase1_integrity_algorithms',
        'tunnel1_phase1_lifetime_seconds',
        'tunnel1_phase2_dh_group_numbers',
        'tunnel1_phase2_encryption_algorithms',
        'tunnel1_phase2_integrity_algorithms',
        'tunnel1_phase2_lifetime_seconds',
        'tunnel1_preshared_key',
        'tunnel1_rekey_fuzz_percentage',
        'tunnel1_rekey_margin_time_seconds',
        'tunnel1_replay_window_size',
        'tunnel1_startup_action',
        'tunnel2_dpd_timeout_action',
        'tunnel2_dpd_timeout_seconds',
        'tunnel2_enable_tunnel_lifecycle_control',
        'tunnel2_ike_versions',
        'tunnel2_inside_cidr',
        'tunnel2_inside_ipv6_cidr',
        'tunnel2_phase1_dh_group_numbers',
        'tunnel2_phase1_encryption_algorithms',
        'tunnel2_phase1_integrity_algorithms',
        'tunnel2_phase1_lifetime_seconds',
        'tunnel2_phase2_dh_group_numbers',
        'tunnel2_phase2_encryption_algorithms',
        'tunnel2_phase2_integrity_algorithms',
        'tunnel2_phase2_lifetime_seconds',
        'tunnel2_preshared_key',
        'tunnel2_rekey_fuzz_percentage',
        'tunnel2_rekey_margin_time_seconds',
        'tunnel2_replay_window_size',
        'tunnel2_startup_action',
        'tunnel_bandwidth',
        'tunnel_inside_ip_version',
        'type',
        'vpn_gateway_id',
        'tunnel1_log_enabled',
        'tunnel1_log_group_arn',
        'tunnel1_log_output_format',
        'tunnel2_log_enabled',
        'tunnel2_log_group_arn',
        'tunnel2_log_output_format',

        'tags'
    ];
    const awsVpcEndpointColumns = [
        'name',
        
        'ip_address_type',
        'region',
        'resource_configuration_arn',
        'service_name',
        'service_network_arn',
        'service_region',
        'vpc_endpoint_type',
        'vpc_id',
        'dns_record_ip_type',
        'policy',
        'auto_accept',
        'private_dns_enabled',
        'private_dns_only_for_inbound_resolver_endpoint',
        'route_table_ids',
        'security_group_ids',
        'subnet_ids',
        'ipv4',
        'ipv6',
        'subnet_id',

        'tags'
    ];
    const awsSecurityGroupRuleColumns = [
        'name',
        
        'description',
        'protocol',
        'region',
        'security_group_id',
        'source_security_group_id',
        'type',
        'from_port',
        'to_port',
        'self',
        'cidr_blocks',
        'ipv6_cidr_blocks',
        'prefix_list_ids'
    ];
    const awsGlobalacceleratorAcceleratorColumns = [
        'name',
        
        'ip_address_type',
        'globalaccelerator_accelerator_name',
        'flow_logs_s3_bucket',
        'flow_logs_s3_prefix',
        'enabled',
        'flow_logs_enabled',
        'ip_addresses',

        'tags'
    ];
    const awsGlobalacceleratorEndpointGroupColumns = [
        'name',
        
        'endpoint_group_region',
        'health_check_protocol',
        'listener_arn',
        'health_check_interval_seconds',
        'health_check_path',
        'health_check_port',
        'threshold_count',
        'traffic_dial_percentage',
        'attachment_arn',
        'endpoint_id',
        'weight',
        'endpoint_port',
        'listener_port',
        'client_ip_preservation_enabled',
    ];
    const awsRouteTableColumns = [
        'name',
        
        'region',
        'vpc_id',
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

        'tags'
    ];
    const awsVpcPeeringConnectionColumns = [
        'name',
        
        'peer_owner_id',
        'peer_region',
        'peer_vpc_id',
        'region',
        'vpc_id',
        'auto_accept',
        'accepter_allow_remote_vpc_dns_resolution',
        'requester_allow_remote_vpc_dns_resolution',

        'tags'
    ];
    const awsEipColumns = [
        'name',
        
        'address',
        'associate_with_private_ip',
        'customer_owned_ipv4_pool',
        'domain',
        'instance',
        'ipam_pool_id',
        'network_border_group',
        'network_interface',
        'public_ipv4_pool',
        'region',

        'tags'
    ];
    const awsVpcIpamPoolColumns = [
        'name',
        
        'address_family',
        'aws_service',
        'description',
        'ipam_scope_id',
        'locale',
        'public_ip_source',
        'region',
        'source_ipam_pool_id',
        'allocation_default_netmask_length',
        'allocation_max_netmask_length',
        'allocation_min_netmask_length',
        'auto_import',
        'cascade',
        'publicly_advertisable',
        'allocation_resource_tags',

        'tags'
    ];
    const awsSecurityGroupColumns = [
        'name',
        
        'description',
        'security_group_name',
        'name_prefix',
        'region',
        'vpc_id',
        'revoke_rules_on_delete',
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

        'tags'
    ];
    const awsS3BucketColumns = [
        'name',

        'bucket',
        'bucket_prefix',
        'region',
        'force_destroy',
        'object_lock_enabled',

        'tags'
    ];
    const awsEc2ManagedPrefixListColumns = [
        'name',

        'address_family',
        'ec2_managed_prefix_list_name',
        'region',
        'max_entries',
        'cidr',
        'description',

        'tags'
    ];
    const awsInstanceColumns = [
        'name',
        'ami',
        'instance_type',
        'availability_zone',
        'subnet_id',
        'private_ip',
        'key_name',
        'iam_instance_profile',
        'tenancy',
        'host_id',
        'placement_group',
        'placement_group_id',
        'host_resource_group_arn',
        'ipv6_address_count',
        'placement_partition_number',
        'associate_public_ip_address',
        'disable_api_stop',
        'disable_api_termination',
        'ebs_optimized',
        'force_destroy',
        'get_password_data',
        'hibernation',
        'monitoring',
        'source_dest_check',
        'user_data_replace_on_change',
        'enable_primary_ipv6',
        'ipv6_addresses',
        'secondary_private_ips',
        'vpc_security_group_ids',
        'security_groups',
        'user_data',
        'market_type',
        'instance_interruption_behavior',
        'max_price',
        'spot_instance_type',
        'valid_until',
        'lt_id',
        'lt_name',
        'lt_version',
        'network_interface_id',
        'pri_eni_delete_on_termination',
        'capacity_reservation_preference',
        'capacity_reservation_id',
        'capacity_reservation_resource_group_arn',
        'amd_sev_snp',
        'core_count',
        'nested_virtualization',
        'threads_per_core',
        'cpu_credits',
        'enabled',
        'auto_recovery',
        'http_endpoint',
        'http_protocol_ipv6',
        'http_put_response_hop_limit',
        'http_tokens',
        'instance_metadata_tags',
        'enable_resource_name_dns_aaaa_record',
        'enable_resource_name_dns_a_record',
        'hostname_type',
        'root_dev_delete_on_termination',
        'root_dev_encrypted',
        'root_dev_iops',
        'root_dev_kms_key_id',
        'root_dev_throughput',
        'root_dev_volume_size',
        'root_dev_volume_type',
        'root_dev_tags',
        'ebs_dev_delete_on_termination',
        'ebs_dev_device_name',
        'ebs_dev_encrypted',
        'ebs_dev_iops',
        'ebs_dev_kms_key_id',
        'ebs_dev_snapshot_id',
        'ebs_dev_throughput',
        'ebs_dev_volume_size',
        'ebs_dev_volume_type',
        'ebs_dev_tags',
        'eph_dev_device_name',
        'virtual_name',
        'no_device',
        'secondary_subnet_id',
        'network_card_index',
        'device_index',
        'interface_type',
        'sec_eni_delete_on_termination',
        'private_ip_address_count',
        'private_ip_addresses',
        'volume_tags',
        'tags'
    ];

    const awsInternetGatewayColumns = [
        'name',

        'vpc_id',
        
        'tags'
    ];

    const awsRouteTableAssociationColumns = [
        'name',
        
        'gateway_id',
        'route_table_id',
        'subnet_id',
    ];

    // console.log("AwsColumnContext 렌더링됨");
    return (
        <AwsColumnContext.Provider value={{
            awsVpcColumns,
            awsSubnetColumns,
            awsRouteColumns,
            awsNatGatewayColumns,
            awsEc2TransitGatewayColumns,
            awsEc2TransitGatewayVpcAttachmentColumns,
            awsVpnConnectionColumns,
            awsVpcEndpointColumns,
            awsSecurityGroupRuleColumns,
            awsGlobalacceleratorAcceleratorColumns,
            awsGlobalacceleratorEndpointGroupColumns,
            awsRouteTableColumns,
            awsVpcPeeringConnectionColumns,
            awsEipColumns,
            awsVpcIpamPoolColumns,
            awsSecurityGroupColumns,
            awsS3BucketColumns,
            awsEc2ManagedPrefixListColumns,
            awsInstanceColumns,
            awsInternetGatewayColumns,
            awsRouteTableAssociationColumns
        }}> 
            {children} 
        </AwsColumnContext.Provider>
    );
};

export default AwsColumnContext;
