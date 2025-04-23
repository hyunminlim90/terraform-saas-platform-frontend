export type AwsResourceData = {
    [account: string]: {
        [region: string]: AwsResources;
    };
};

export type AwsResources = {
    awsLbListenerRule: any[];
};
