import React from 'react';

import { AwsColumnProviderProps, AwsColumnContextType } from '../types/context/AwsColumnContext'

export const AwsColumnContext = React.createContext<AwsColumnContextType>({
    awsVpcColumns: [],
    awsSubnetColumns: []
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

    // console.log("AwsColumnContext 렌더링됨");
    return (
        <AwsColumnContext.Provider value={{
            awsVpcColumns,
            awsSubnetColumns
        }}> 
            {children} 
        </AwsColumnContext.Provider>
    );
};

export default AwsColumnContext;
