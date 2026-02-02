export interface GlobalProviderProps {
    children: React.ReactNode;
}

export type GlobalContextType = {
    authCheckedRef: React.RefObject<boolean | null>;
    isLoggedInRef: React.RefObject<boolean | null>;
    authIsAdminRef: React.RefObject<boolean | null>;
    authIsEnabledRef: React.RefObject<boolean | null>;
    authDbTableRef: React.RefObject<string | null>;
    authUserIndexRef: React.RefObject<string | null>;
    initialLoadRef: React.RefObject<boolean | null>;
    tofuCmdRef: React.RefObject<string | null>;
    getFormValuesRef: React.RefObject<Record<number, () => any>>;

    emailCodeTimerActive: boolean | null;
    setEmailCodeTimerActive: React.Dispatch<React.SetStateAction<boolean | null>>;

    authEmail: string;
    authSetEmail: React.Dispatch<React.SetStateAction<string>>;

    isSidebarOpen: boolean;
    setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;

    stickySideAccoOpen: boolean;
    setStickySideAccoOpen: React.Dispatch<React.SetStateAction<boolean>>;
    
    createFormKeys: number[];
    setCreateFormKeys: React.Dispatch<React.SetStateAction<number[]>>;

    currentFormIndex: number;
    setCurrentFormIndex: React.Dispatch<React.SetStateAction<number>>;

    authPassword: string;
    authSetPassword: React.Dispatch<React.SetStateAction<string>>;

    /** CSRF 토큰 공유 타입 */

    awsCloudStsCsrfToken: string;
    setAwsCloudStsCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudVpcCsrfToken: string;
    setAwsCloudVpcCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudSubnetCsrfToken: string;
    setAwsCloudSubnetCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudRouteCsrfToken: string;
    setAwsCloudRouteCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudNatGatewayCsrfToken: string;
    setAwsCloudNatGatewayCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudEc2TransitGatewayCsrfToken: string;
    setAwsCloudEc2TransitGatewayCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudEc2TransitGatewayVpcAttachmentCsrfToken: string;
    setAwsCloudEc2TransitGatewayVpcAttachmentCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudVpnConnectionCsrfToken: string;
    setAwsCloudVpnConnectionCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudVpcEndpointCsrfToken: string;
    setAwsCloudVpcEndpointCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudSecurityGroupRuleCsrfToken: string;
    setAwsCloudSecurityGroupRuleCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudGlobalacceleratorAcceleratorCsrfToken: string;
    setAwsCloudGlobalacceleratorAcceleratorCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudGlobalacceleratorEndpointGroupCsrfToken: string;
    setAwsCloudGlobalacceleratorEndpointGroupCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudRouteTableCsrfToken: string;
    setAwsCloudRouteTableCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudVpcPeeringConnectionCsrfToken: string;
    setAwsCloudVpcPeeringConnectionCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudEipCsrfToken: string;
    setAwsCloudEipCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudVpcIpamPoolCsrfToken: string;
    setAwsCloudVpcIpamPoolCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudSecurityGroupCsrfToken: string;
    setAwsCloudSecurityGroupCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudS3BucketCsrfToken: string;
    setAwsCloudS3BucketCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    awsCloudEc2ManagedPrefixListCsrfToken: string;
    setAwsCloudEc2ManagedPrefixListCsrfToken: React.Dispatch<React.SetStateAction<string>>;

    

    startTokenExpirationTimer: (expiresIn: number) => void;

    csrfTokenFetchApi: (fetchDomain: string, fetchUrl: string) => Promise<void>;

    tokens: Token[];
    setTokens: React.Dispatch<React.SetStateAction<Token[]>>;

    draftVersion: Record<string, any[]> | null;
    setDraftVersion: React.Dispatch<React.SetStateAction<Record<string, any[]> | null>>;

    resource: Record<string, any> | null;
    setResource: React.Dispatch<React.SetStateAction<Record<string, any> | null>>;

    refreshResource: Record<string, any> | null;
    setRefreshResource: React.Dispatch<React.SetStateAction<Record<string, any> | null>>;

    resourcesToDelete: Record<string, any>[] | null;
    setResourcesToDelete: React.Dispatch<React.SetStateAction<Record<string, any>[] | null>>;

    createFormDataMap: Record<number, Record<string, any>> | null;
    setCreateFormDataMap: React.Dispatch<React.SetStateAction<Record<number, Record<string, any>> | null>>;

    formDefaultValuesMap: Record<number, any>;
    setFormDefaultValuesMap: React.Dispatch<React.SetStateAction<Record<number, any>>>;

    selectedAccount: string;
    setSelectedAccount: React.Dispatch<React.SetStateAction<string>>;

    selectedRegion: string;
    setSelectedRegion: React.Dispatch<React.SetStateAction<string>>;

    tab: string;
    setTab: React.Dispatch<React.SetStateAction<string | ''>>;

    resolveResourceApiConfig: (resourceType: string) => ApiConfig;

    regions: string[];

    showSaveModal: boolean;
    setShowSaveModal: React.Dispatch<React.SetStateAction<boolean>>;

    toBoolean: (value: string) => boolean;
};

export interface Token {
    account_id: string;
    alias: string;
    auth_email_id: string;
    aws_access_key: string;
    aws_secret_access_key: string;
    aws_session_token: string;
    created_at: string;
    role_name: string;
    updated_at: string;
}

export type ApiConfig = {
    fetchDomain: string;
    fetchUrl: string;
    csrf: string;
};
