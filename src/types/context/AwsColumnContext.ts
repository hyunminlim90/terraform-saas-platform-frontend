export interface AwsColumnProviderProps {
    children: React.ReactNode;
}

export interface AwsColumnContextType {
    awsVpcColumns: string[];
    awsSubnetColumns: string[];
    awsRouteColumns: string[];
    awsNatGatewayColumns: string[];
    awsEc2TransitGatewayColumns: string[];
    awsEc2TransitGatewayVpcAttachmentColumns: string[];
    awsVpnConnectionColumns: string[];
    awsVpcEndpointColumns: string[];
    awsSecurityGroupRuleColumns: string[];
    awsGlobalacceleratorAcceleratorColumns: string[];
    awsGlobalacceleratorEndpointGroupColumns: string[];
    awsRouteTableColumns: string[];
    awsVpcPeeringConnectionColumns: string[];
    awsEipColumns: string[];
    awsVpcIpamPoolColumns: string[];
    awsSecurityGroupColumns: string[];
    awsS3BucketColumns: string[];
    awsEc2ManagedPrefixListColumns: string[];
    awsInstanceColumns: string[];
    awsInternetGatewayColumns: string[];
    awsRouteTableAssociationColumns: string[];
}
