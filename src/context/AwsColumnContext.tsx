import React from 'react';

import { AwsColumnProviderProps, AwsColumnContextType } from '../types/context/AwsColumnContext'

export const AwsColumnContext = React.createContext<AwsColumnContextType>({
    awsVpcColumns: [],
    awsSubnetColumns: [],
    awsRouteColumns: [],
    awsNatGatewayColumns: [],
    awsEc2TransitGatewayColumns: [],
    awsEc2TransitGatewayVpcAttachmentColumns: []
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

    // console.log("AwsColumnContext 렌더링됨");
    return (
        <AwsColumnContext.Provider value={{
            awsVpcColumns,
            awsSubnetColumns,
            awsRouteColumns,
            awsNatGatewayColumns,
            awsEc2TransitGatewayColumns,
            awsEc2TransitGatewayVpcAttachmentColumns
        }}> 
            {children} 
        </AwsColumnContext.Provider>
    );
};

export default AwsColumnContext;
