export interface AwsColumnProviderProps {
    children: React.ReactNode;
}

export interface AwsColumnContextType {
    awsLbListenerRuleColumns: string[];
    awsInstanceColumns: string[];
    awsEcsTaskDefinitionColumns: string[];
    awsEcsServiceColumns: string[];
    awsEcsClusterColumns: string[];
}
