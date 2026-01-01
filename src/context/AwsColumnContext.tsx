import React from 'react';

import { AwsColumnProviderProps, AwsColumnContextType } from '../types/context/AwsColumnContext'

export const AwsColumnContext = React.createContext<AwsColumnContextType>({
    awsVpcColumns: []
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



    // console.log("AwsColumnContext 렌더링됨");
    return (
        <AwsColumnContext.Provider value={{
            awsVpcColumns
        }}> 
            {children} 
        </AwsColumnContext.Provider>
    );
};

export default AwsColumnContext;
