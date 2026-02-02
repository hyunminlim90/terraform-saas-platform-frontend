import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ToastOptions } from 'react-toastify';

import { GlobalProviderProps, GlobalContextType, Token, ApiConfig } from '../types/context/GlobalContext';
import { ToastType } from '../types/context/ToastContext'

export const GlobalContext = React.createContext<GlobalContextType>({
    emailCodeTimerActive: null,
    setEmailCodeTimerActive: () => {},
    
    authCheckedRef: { current: null },
    isLoggedInRef: { current: null },
    authIsAdminRef: { current: null },
    authIsEnabledRef: { current: null },
    authDbTableRef: { current: null },
    authUserIndexRef: { current: null },
    initialLoadRef: { current: null },
    tofuCmdRef: { current: null },
    getFormValuesRef: { current: {} },

    authEmail: '',
    authSetEmail: () => {},

    authPassword: '',
    authSetPassword: () => {},

    /** CSRF 토큰 공유 */

    awsCloudStsCsrfToken: '',
    setAwsCloudStsCsrfToken: () => {},
    awsCloudVpcCsrfToken: '',
    setAwsCloudVpcCsrfToken: () => {},
    awsCloudSubnetCsrfToken: '',
    setAwsCloudSubnetCsrfToken: () => {},
    awsCloudRouteCsrfToken: '',
    setAwsCloudRouteCsrfToken: () => {},
    awsCloudNatGatewayCsrfToken: '',
    setAwsCloudNatGatewayCsrfToken: () => {},
    awsCloudEc2TransitGatewayCsrfToken: '',
    setAwsCloudEc2TransitGatewayCsrfToken: () => {},
    awsCloudEc2TransitGatewayVpcAttachmentCsrfToken: '',
    setAwsCloudEc2TransitGatewayVpcAttachmentCsrfToken: () => {},
    awsCloudVpnConnectionCsrfToken: '',
    setAwsCloudVpnConnectionCsrfToken: () => {},
    awsCloudVpcEndpointCsrfToken: '',
    setAwsCloudVpcEndpointCsrfToken: () => {},
    awsCloudSecurityGroupRuleCsrfToken: '',
    setAwsCloudSecurityGroupRuleCsrfToken: () => {},
    awsCloudGlobalacceleratorAcceleratorCsrfToken: '',
    setAwsCloudGlobalacceleratorAcceleratorCsrfToken: () => {},
    awsCloudGlobalacceleratorEndpointGroupCsrfToken: '',
    setAwsCloudGlobalacceleratorEndpointGroupCsrfToken: () => {},
    awsCloudRouteTableCsrfToken: '',
    setAwsCloudRouteTableCsrfToken: () => {},
    awsCloudVpcPeeringConnectionCsrfToken: '',
    setAwsCloudVpcPeeringConnectionCsrfToken: () => {},
    awsCloudEipCsrfToken: '',
    setAwsCloudEipCsrfToken: () => {},
    awsCloudVpcIpamPoolCsrfToken: '',
    setAwsCloudVpcIpamPoolCsrfToken: () => {},
    awsCloudSecurityGroupCsrfToken: '',
    setAwsCloudSecurityGroupCsrfToken: () => {},
    awsCloudS3BucketCsrfToken: '',
    setAwsCloudS3BucketCsrfToken: () => {},
    awsCloudEc2ManagedPrefixListCsrfToken: '',
    setAwsCloudEc2ManagedPrefixListCsrfToken: () => {},

    

    startTokenExpirationTimer: (expiresIn: number) => {},

    csrfTokenFetchApi: async (fetchDomain: string, fetchUrl: string) => {},

    tokens: [],
    setTokens: () => {},

    draftVersion: {},
    setDraftVersion: () => {},

    resource: null,
    setResource: () => {},

    refreshResource: null,
    setRefreshResource: () => {},

    resourcesToDelete: null,
    setResourcesToDelete: () => {},

    createFormDataMap: null,
    setCreateFormDataMap: () => {},

    formDefaultValuesMap: {},
    setFormDefaultValuesMap: () => {},

    selectedAccount: '----select----',
    setSelectedAccount: () => {},

    selectedRegion: '',
    setSelectedRegion: () => {},

    tab: '',
    setTab: () => {},

    resolveResourceApiConfig: () => { throw new Error("Context not initialized"); },

    regions: [],

    showSaveModal: false,
    setShowSaveModal: () => {},

    isSidebarOpen: true,
    setIsSidebarOpen: () => {},

    stickySideAccoOpen: true,
    setStickySideAccoOpen: () => {},

    createFormKeys: [],
    setCreateFormKeys: () => {},

    currentFormIndex: 0,
    setCurrentFormIndex: () => {},

    toBoolean: () => false
});

export const GlobalProvider = ({ children }: GlobalProviderProps) => {

    const navigate = useNavigate();
    const location = useLocation();

    const authCheckedRef   = React.useRef<boolean | null>(false);
    const isLoggedInRef    = React.useRef<boolean | null>(false);
    const authIsAdminRef   = React.useRef<boolean | null>(false);
    const authIsEnabledRef = React.useRef<boolean | null>(false);
    const authDbTableRef   = React.useRef<string | null>('');
    const authUserIndexRef = React.useRef<string | null>('');
    const initialLoadRef   = React.useRef<boolean | null>(true);
    const tofuCmdRef       = React.useRef<string | null>('');
    const getFormValuesRef = React.useRef<Record<number, () => any>>({});

    const [emailCodeTimerActive, setEmailCodeTimerActive] = React.useState<boolean | null>(false);
    const [timerId, setTimerId]                           = React.useState<number | null>(null);

    const [authEmail, authSetEmail]       = React.useState<string>('');
    const [authPassword, authSetPassword] = React.useState<string>('');

    const [tokens, setTokens]             = React.useState<Token[]>([]);
    const [draftVersion, setDraftVersion] = React.useState<Record<string, any[]> | null>(null);

    /** CSRF 토큰 저장 */

    const [awsCloudStsCsrfToken, setAwsCloudStsCsrfToken] = React.useState<string>('');
    const [awsCloudVpcCsrfToken, setAwsCloudVpcCsrfToken] = React.useState<string>('');
    const [awsCloudSubnetCsrfToken, setAwsCloudSubnetCsrfToken] = React.useState<string>('');
    const [awsCloudRouteCsrfToken, setAwsCloudRouteCsrfToken] = React.useState<string>('');
    const [awsCloudNatGatewayCsrfToken, setAwsCloudNatGatewayCsrfToken] = React.useState<string>('');
    const [awsCloudEc2TransitGatewayCsrfToken, setAwsCloudEc2TransitGatewayCsrfToken] = React.useState<string>('');
    const [awsCloudEc2TransitGatewayVpcAttachmentCsrfToken, setAwsCloudEc2TransitGatewayVpcAttachmentCsrfToken] = React.useState<string>('');
    const [awsCloudVpnConnectionCsrfToken, setAwsCloudVpnConnectionCsrfToken] = React.useState<string>('');
    const [awsCloudVpcEndpointCsrfToken, setAwsCloudVpcEndpointCsrfToken] = React.useState<string>('');
    const [awsCloudSecurityGroupRuleCsrfToken, setAwsCloudSecurityGroupRuleCsrfToken] = React.useState<string>('');
    const [awsCloudGlobalacceleratorAcceleratorCsrfToken, setAwsCloudGlobalacceleratorAcceleratorCsrfToken] = React.useState<string>('');
    const [awsCloudGlobalacceleratorEndpointGroupCsrfToken, setAwsCloudGlobalacceleratorEndpointGroupCsrfToken] = React.useState<string>('');
    const [awsCloudRouteTableCsrfToken, setAwsCloudRouteTableCsrfToken] = React.useState<string>('');
    const [awsCloudVpcPeeringConnectionCsrfToken, setAwsCloudVpcPeeringConnectionCsrfToken] = React.useState<string>('');
    const [awsCloudEipCsrfToken, setAwsCloudEipCsrfToken] = React.useState<string>('');
    const [awsCloudVpcIpamPoolCsrfToken, setAwsCloudVpcIpamPoolCsrfToken] = React.useState<string>('');
    const [awsCloudSecurityGroupCsrfToken, setAwsCloudSecurityGroupCsrfToken] = React.useState<string>('');
    const [awsCloudS3BucketCsrfToken, setAwsCloudS3BucketCsrfToken] = React.useState<string>('');
    const [awsCloudEc2ManagedPrefixListCsrfToken, setAwsCloudEc2ManagedPrefixListCsrfToken] = React.useState<string>('');



    const [resource, setResource]                         = React.useState<Record<string, any> | null>(null);
    const [refreshResource, setRefreshResource]           = React.useState<Record<string, any> | null>(null);
    const [resourcesToDelete, setResourcesToDelete]       = React.useState<Record<string, any>[] | null>(null);
    const [createFormDataMap, setCreateFormDataMap]       = React.useState<Record<number, Record<string, any>> | null>(null);
    const [formDefaultValuesMap, setFormDefaultValuesMap] = React.useState<Record<number, any>>({});

    const [selectedAccount, setSelectedAccount] = React.useState<string>('----select----');
    const [selectedRegion, setSelectedRegion]   = React.useState<string>('');
    const [tab, setTab]                         = React.useState<string>('');

    const [showSaveModal, setShowSaveModal] = React.useState(false);
    
    const [isSidebarOpen, setIsSidebarOpen]           = React.useState(true);
    const [stickySideAccoOpen, setStickySideAccoOpen] = React.useState(true);

    const [createFormKeys, setCreateFormKeys]     = React.useState<number[]>([]);
    const [currentFormIndex, setCurrentFormIndex] = React.useState<number>(0);

    React.useEffect(() => {
        if (
            !initialLoadRef.current &&
            location.pathname !== '/' &&
            location.pathname !== '/login' &&
            location.pathname !== '/signup'
        ) {
            
            loginStatusFetchApi();

            /** 페이지 변경 시 CSRF 토큰 api 호출 */

            csrfTokenFetchApi (
                'java-sts.opentofu.click:2443',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-vpc.opentofu.click:1024',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-subnet.opentofu.click:1025',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-route.opentofu.click:1026',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-nat-gateway.opentofu.click:1027',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-ec2-transit-gateway.opentofu.click:1028',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-ec2-transit-gateway-vpc-attachment.opentofu.click:1029',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-vpn-connection.opentofu.click:1030',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-vpc-endpoint.opentofu.click:1031',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-security-group-rule.opentofu.click:1032',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-globalaccelerator-accelerator.opentofu.click:1033',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-globalaccelerator-endpoint-group.opentofu.click:1034',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-route-table.opentofu.click:3000',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-vpc-peering-connection.opentofu.click:2999',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-eip.opentofu.click:2998',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-vpc-ipam-pool.opentofu.click:2997',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-security-group.opentofu.click:2996',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-s3-bucket.opentofu.click:2995',
                '/api/v1/auth/csrf-token'
            );
            csrfTokenFetchApi (
                'java-ec2-managed-prefix-list.opentofu.click:2994',
                '/api/v1/auth/csrf-token'
            );
        } 
    }, [location]);

    React.useEffect(() => {

        /** 컴포넌트 마운트 시 CSRF 토큰 api 호출 */

        csrfTokenFetchApi (
            'java-sts.opentofu.click:2443',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-vpc.opentofu.click:1024',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-subnet.opentofu.click:1025',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-route.opentofu.click:1026',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-nat-gateway.opentofu.click:1027',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-ec2-transit-gateway.opentofu.click:1028',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-ec2-transit-gateway-vpc-attachment.opentofu.click:1029',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-vpn-connection.opentofu.click:1030',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-vpc-endpoint.opentofu.click:1031',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-security-group-rule.opentofu.click:1032',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-globalaccelerator-accelerator.opentofu.click:1033',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-globalaccelerator-endpoint-group.opentofu.click:1034',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-route-table.opentofu.click:3000',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-vpc-peering-connection.opentofu.click:2999',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-eip.opentofu.click:2998',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-vpc-ipam-pool.opentofu.click:2997',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-security-group.opentofu.click:2996',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-s3-bucket.opentofu.click:2995',
            '/api/v1/auth/csrf-token'
        );
        csrfTokenFetchApi (
            'java-ec2-managed-prefix-list.opentofu.click:2994',
            '/api/v1/auth/csrf-token'
        );

        loginStatusFetchApi();
    }, []);

    React.useEffect(() => {
        if (!isLoggedInRef.current) {

            /** 로그아웃 시 CSRF 토큰 초기화 */

            setAwsCloudStsCsrfToken('');
            setAwsCloudVpcCsrfToken('');
            setAwsCloudSubnetCsrfToken('');
            setAwsCloudRouteCsrfToken('');
            setAwsCloudNatGatewayCsrfToken('');
            setAwsCloudEc2TransitGatewayCsrfToken('');
            setAwsCloudEc2TransitGatewayVpcAttachmentCsrfToken('');
            setAwsCloudVpnConnectionCsrfToken('');
            setAwsCloudVpcEndpointCsrfToken('');
            setAwsCloudSecurityGroupRuleCsrfToken('');
            setAwsCloudGlobalacceleratorAcceleratorCsrfToken('');
            setAwsCloudGlobalacceleratorEndpointGroupCsrfToken('');
            setAwsCloudRouteTableCsrfToken('');
            setAwsCloudVpcPeeringConnectionCsrfToken('');
            setAwsCloudEipCsrfToken('');
            setAwsCloudVpcIpamPoolCsrfToken('');
            setAwsCloudSecurityGroupCsrfToken('');
            setAwsCloudS3BucketCsrfToken('');
            setAwsCloudEc2ManagedPrefixListCsrfToken('');
        }
    }, [isLoggedInRef]); 

    React.useEffect(() => {
        setResource(null);
        setDraftVersion(null);
    }, [selectedAccount, selectedRegion, tab]);

    React.useEffect(() => {
        if (
            authCheckedRef.current &&
            isLoggedInRef.current &&
            (location.pathname === '/login' || location.pathname === '/signup')
        ) {
            navigate(-1);
        }
    }, [authCheckedRef.current]);

    const toastOptions: Record<ToastType, ToastOptions> = {
        message: {
            autoClose: 2000,
            position: 'bottom-left',
            hideProgressBar: true,
            closeOnClick: true
        },
        modal: {
            autoClose: false,
            position: 'top-center',
            hideProgressBar: true
        }
    };
    
    const startTokenExpirationTimer = (expiresIn: number) => {
        // console.log("expiresIn: ", (expiresIn / (1000 * 60)).toFixed(2), "분");
        if (timerId) {
            clearTimeout(timerId);
        }
        const newTimerId = window.setTimeout(
            () => {
                loginStatusFetchApi();
            },
            expiresIn
        );

        setTimerId(newTimerId);
    };

    const resolveResourceApiConfig = (resourceType: string): ApiConfig => {
        switch (resourceType) {

            /** api 호출 메타 정보 맵핑 */

            case 'awsVpc':
                return {
                    fetchDomain: 'java-vpc.opentofu.click:1024',
                    fetchUrl: 'aws_vpc',
                    csrf: awsCloudVpcCsrfToken
                };
            case 'awsSubnet':
                return {
                    fetchDomain: 'java-subnet.opentofu.click:1025',
                    fetchUrl: 'aws_subnet',
                    csrf: awsCloudSubnetCsrfToken
                };
            case 'awsRoute':
                return {
                    fetchDomain: 'java-route.opentofu.click:1026',
                    fetchUrl: 'aws_route',
                    csrf: awsCloudRouteCsrfToken
                };
            case 'awsNatGateway':
                return {
                    fetchDomain: 'java-nat-gateway.opentofu.click:1027',
                    fetchUrl: 'aws_nat_gateway',
                    csrf: awsCloudNatGatewayCsrfToken
                };
            case 'awsEc2TransitGateway':
                return {
                    fetchDomain: 'java-ec2-transit-gateway.opentofu.click:1028',
                    fetchUrl: 'aws_ec2_transit_gateway',
                    csrf: awsCloudEc2TransitGatewayCsrfToken
                };
            case 'awsEc2TransitGatewayVpcAttachment':
                return {
                    fetchDomain: 'java-ec2-transit-gateway-vpc-attachment.opentofu.click:1029',
                    fetchUrl: 'aws_ec2_transit_gateway_vpc_attachment',
                    csrf: awsCloudEc2TransitGatewayVpcAttachmentCsrfToken
                };
            case 'awsVpnConnection':
                return {
                    fetchDomain: 'java-vpn-connection.opentofu.click:1030',
                    fetchUrl: 'aws_vpn_connection',
                    csrf: awsCloudVpnConnectionCsrfToken
                };
            case 'awsVpcEndpoint':
                return {
                    fetchDomain: 'java-vpc-endpoint.opentofu.click:1031',
                    fetchUrl: 'aws_vpc_endpoint',
                    csrf: awsCloudVpcEndpointCsrfToken
                };
            case 'awsSecurityGroupRule':
                return {
                    fetchDomain: 'java-security-group-rule.opentofu.click:1032',
                    fetchUrl: 'aws_security_group_rule',
                    csrf: awsCloudSecurityGroupRuleCsrfToken
                };
            case 'awsGlobalacceleratorAccelerator':
                return {
                    fetchDomain: 'java-globalaccelerator-accelerator.opentofu.click:1033',
                    fetchUrl: 'aws_globalaccelerator_accelerator',
                    csrf: awsCloudGlobalacceleratorAcceleratorCsrfToken
                };
            case 'awsGlobalacceleratorEndpointGroup':
                return {
                    fetchDomain: 'java-globalaccelerator-endpoint-group.opentofu.click:1034',
                    fetchUrl: 'aws_globalaccelerator_endpoint_group',
                    csrf: awsCloudGlobalacceleratorEndpointGroupCsrfToken
                };
            case 'awsRouteTable':
                return {
                    fetchDomain: 'java-route-table.opentofu.click:3000',
                    fetchUrl: 'aws_route_table',
                    csrf: awsCloudRouteTableCsrfToken
                };
            case 'awsVpcPeeringConnection':
                return {
                    fetchDomain: 'java-vpc-peering-connection.opentofu.click:2999',
                    fetchUrl: 'aws_vpc_peering_connection',
                    csrf: awsCloudVpcPeeringConnectionCsrfToken
                };
            case 'awsEip':
                return {
                    fetchDomain: 'java-eip.opentofu.click:2998',
                    fetchUrl: 'aws_eip',
                    csrf: awsCloudEipCsrfToken
                };
            case 'awsVpcIpamPool':
                return {
                    fetchDomain: 'java-vpc-ipam-pool.opentofu.click:2997',
                    fetchUrl: 'aws_vpc_ipam_pool',
                    csrf: awsCloudVpcIpamPoolCsrfToken
                };
            case 'awsSecurityGroup':
                return {
                    fetchDomain: 'java-security-group.opentofu.click:2996',
                    fetchUrl: 'aws_security_group',
                    csrf: awsCloudSecurityGroupCsrfToken
                };
            case 'awsS3Bucket':
                return {
                    fetchDomain: 'java-s3-bucket.opentofu.click:2995',
                    fetchUrl: 'aws_s3_bucket',
                    csrf: awsCloudS3BucketCsrfToken
                };
            case 'awsEc2ManagedPrefixList':
                return {
                    fetchDomain: 'java-ec2-managed-prefix-list.opentofu.click:2994',
                    fetchUrl: 'aws_ec2_managed_prefix_list',
                    csrf: awsCloudEc2ManagedPrefixListCsrfToken
                };


            default:
                throw new Error(`Unsupported resource type: ${resourceType}`);
        }
    };

    const toBoolean = (value: string): boolean => {
        return value.toLowerCase() === 'true';
    };

    const regions = selectedAccount && selectedAccount !== '----select----' ? 
        [
            'us-east-1 (US East [N. Virginia])',
            'us-east-2 (US East [Ohio])',
            'us-west-1 (US West [N. California])',
            'us-west-2 (US West [Oregon])',
            'ap-south-1 (Asia Pacific [Mumbai])',
            'ap-northeast-3 (Asia Pacific [Osaka])',
            'ap-northeast-2 (Asia Pacific [Seoul])',
            'ap-southeast-1 (Asia Pacific [Singapore])',
            'ap-southeast-2 (Asia Pacific [Sydney])',
            'ap-northeast-1 (Asia Pacific [Tokyo])',
            'ca-central-1 (Canada [Central])',
            'eu-central-1 (Europe [Frankfurt])',
            'eu-west-1 (Europe [Ireland])',
            'eu-west-2 (Europe [London])',
            'eu-west-3 (Europe [Paris])',
            'eu-north-1 (Europe [Stockholm])',
            'sa-east-1 (South America [São Paulo])',
            // 'ap-east-1 (Asia Pacific (Hong Kong))',
            // 'ap-south-2 (Asia Pacific (Hyderabad))',
            // 'ap-southeast-3 (Asia Pacific (Jakarta))',
            // 'ap-southeast-4 (Asia Pacific (Melbourne))',
            // 'ap-southeast-5 (Asia Pacific (Malaysia))',
            // 'ca-west-1 (Canada West (Calgary))',
            // 'cn-north-1 (China (Beijing))',
            // 'cn-northwest-1 (China (Ningxia))',
            // 'eu-central-2 (Europe (Zurich))',
            // 'eu-south-1 (Europe (Milan))',
            // 'eu-south-2 (Europe (Spain))',
            // 'il-central-1 (Israel (Tel Aviv))',
            // 'me-south-1 (Middle East (Bahrain))',
            // 'me-central-1 (Middle East (UAE))',
            // 'af-south-1 (Africa (Cape Town))',
        ]
        : 
        [];

    /**
     * 
     * @param fetchDomain 
     * @param fetchUrl 
     * 
     * 로그인 상태 확인 및 토큰 만료 시간 갱신 API 호출 템플릿
     */
    const loginStatusFetchApi = () => {

        authCheckedRef.current = false;

        fetch("https://java-sso.opentofu.click:1443/api/v1/auth/login-check", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
            }),
            credentials: 'include'
        })
        .then((response) => {
            if (response.ok) {
                return response.json()
                .then((data) => {
                    isLoggedInRef.current = true;
                    if (data.isEmail) {
                        authSetEmail(data.email);
                        authIsAdminRef.current = data.isAdmin;
                        authIsEnabledRef.current = data.isEnabled;
                        authDbTableRef.current = data.dbTable;
                        authUserIndexRef.current = data.userIndex;
                    }
                    initialLoadRef.current = false;
                    if (data.remainingTimeInMillis) {
                        startTokenExpirationTimer(data.remainingTimeInMillis);
                    } else {
                        toast.error('Unable to retrieve token expiration information. Please contact the administrator.', toastOptions.message);
                    }
                    if (data.refreshTokenRemainingTime) {
                        // console.log("jwtRefreshToken: " + (data.refreshTokenRemainingTime / (1000 * 60)).toFixed(2) + "분");
                    } else {
                        toast.error('Token has expired. Please log in again to continue.', toastOptions.message);
                    }
                })
            } else if (response.status === 401) {
                return response.json()
                .then((data) => {
                    isLoggedInRef.current = false;
                    if (data.message === 'jwtAccessTokenUserEmailDoesNotExist') {
                        toast.error('Unable to verify account information. Please log in again.', toastOptions.message);
                    } else if (data.message === 'invalidJwtRefreshToken') {
                        toast.error('Authentication information is invalid. Please log in again.', toastOptions.message);
                    } else if (data.message === 'expiredJwtRefreshToken' && initialLoadRef.current === true) {
                        toast.info('Please log in to continue.', toastOptions.message);
                    } else if (data.message === 'expiredJwtRefreshToken' && authEmail !== '') {
                        toast.error('Session has expired. Please log in again.', toastOptions.message);
                    } else if (data.message === 'jwtRefreshTokenUserEmailDoesNotExist') {
                        toast.error('Session information is invalid. Please log in again.', toastOptions.message);
                    } else if (data.message === 'jwtTokenUserEmailNotMatching') {
                        toast.error('Session information does not match. Please log in again.', toastOptions.message);
                    } else if (data.message === 'jwtTokenUnknownError') {
                        toast.error('A session error has occurred. Please log in again.', toastOptions.message);
                    }
                    initialLoadRef.current = false;
                    setCreateFormKeys([]);
                    navigate('/login');
                })
            }
        })
        .catch((error) => {
            // console.log(`에러 발생: ${error || '알 수 없는 오류'}. 다시 로그인을 시도해 주세요.`);
            initialLoadRef.current = false;
        })
        .finally(() => {
            authCheckedRef.current = true;
        });
    };

    /**
     * 
     * @param fetchDomain 
     * @param fetchUrl 
     * 
     * @returns csrfToken
     * 
     * 각 백엔드 서버에서 csrf 토큰을 가져오는 API 호출 템플릿
     */
    const csrfTokenFetchApi = async (
        fetchDomain: string,
        fetchUrl: string
    ) => {
        fetch(`https://${fetchDomain}${fetchUrl}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
            }),
            credentials: 'include'
        })
        .then((response) => {
            if (response.ok) {
                const csrfToken = response.headers.get('X-CSRF-TOKEN');
                if (csrfToken) {
                    console.log(`The CSRF token has been successfully retrieved. (from ${fetchDomain}${fetchUrl})`);
                    switch (fetchDomain) {

                        /** api 호출 응답 헤더에서 가져온 CSRF 토큰 저장 */

                        case 'java-sts.opentofu.click:2443':
                            setAwsCloudStsCsrfToken(csrfToken);
                            return;
                        case 'java-vpc.opentofu.click:1024':
                            setAwsCloudVpcCsrfToken(csrfToken);
                            return;
                        case 'java-subnet.opentofu.click:1025':
                            setAwsCloudSubnetCsrfToken(csrfToken);
                            return;
                        case 'java-route.opentofu.click:1026':
                            setAwsCloudRouteCsrfToken(csrfToken);
                            return;
                        case 'java-nat-gateway.opentofu.click:1027':
                            setAwsCloudNatGatewayCsrfToken(csrfToken);
                            return;
                        case 'java-ec2-transit-gateway.opentofu.click:1028':
                            setAwsCloudEc2TransitGatewayCsrfToken(csrfToken);
                            return;
                        case 'java-ec2-transit-gateway-vpc-attachment.opentofu.click:1029':
                            setAwsCloudEc2TransitGatewayVpcAttachmentCsrfToken(csrfToken);
                            return;
                        case 'java-vpn-connection.opentofu.click:1030':
                            setAwsCloudVpnConnectionCsrfToken(csrfToken);
                            return;
                        case 'java-vpc-endpoint.opentofu.click:1031':
                            setAwsCloudVpcEndpointCsrfToken(csrfToken);
                            return;
                        case 'java-security-group-rule.opentofu.click:1032':
                            setAwsCloudSecurityGroupRuleCsrfToken(csrfToken);
                            return;
                        case 'java-globalaccelerator-accelerator.opentofu.click:1033':
                            setAwsCloudGlobalacceleratorAcceleratorCsrfToken(csrfToken);
                            return;
                        case 'java-globalaccelerator-endpoint-group.opentofu.click:1034':
                            setAwsCloudGlobalacceleratorEndpointGroupCsrfToken(csrfToken);
                            return;
                        case 'java-route-table.opentofu.click:3000':
                            setAwsCloudRouteTableCsrfToken(csrfToken);
                            return;
                        case 'java-vpc-peering-connection.opentofu.click:2999':
                            setAwsCloudVpcPeeringConnectionCsrfToken(csrfToken);
                            return;
                        case 'java-eip.opentofu.click:2998':
                            setAwsCloudEipCsrfToken(csrfToken);
                            return;
                        case 'java-vpc-ipam-pool.opentofu.click:2997':
                            setAwsCloudVpcIpamPoolCsrfToken(csrfToken);
                            return;
                        case 'java-security-group.opentofu.click:2996':
                            setAwsCloudSecurityGroupCsrfToken(csrfToken);
                            return;
                        case 'java-s3-bucket.opentofu.click:2995':
                            setAwsCloudS3BucketCsrfToken(csrfToken);
                            return;
                        case 'java-ec2-managed-prefix-list.opentofu.click:2994':
                            setAwsCloudEc2ManagedPrefixListCsrfToken(csrfToken);
                            return;
                            

                            
                        default:
                            return;
                    };
                } else {
                    console.log(`CSRF token cannot be found in the response header. (from ${fetchDomain}${fetchUrl})`);
                }
            } else {
                console.log(`Failed to retrieve the CSRF token. (from ${fetchDomain}${fetchUrl})`);
            }
        })
        .catch((error) => {
        })
        .finally(() => {
        });
    };

    // console.log("GlobalContext 렌더링됨");
    return (
        <GlobalContext.Provider value={{
            authCheckedRef,
            isLoggedInRef,
            authIsAdminRef,
            authIsEnabledRef,
            authDbTableRef,
            authUserIndexRef,
            initialLoadRef,
            tofuCmdRef,
            getFormValuesRef,

            emailCodeTimerActive,
            setEmailCodeTimerActive,

            authEmail,
            authSetEmail,

            authPassword,
            authSetPassword,

            /** Context Value */

            awsCloudStsCsrfToken,
            setAwsCloudStsCsrfToken,
            awsCloudVpcCsrfToken,
            setAwsCloudVpcCsrfToken,
            awsCloudSubnetCsrfToken,
            setAwsCloudSubnetCsrfToken,
            awsCloudRouteCsrfToken,
            setAwsCloudRouteCsrfToken,
            awsCloudNatGatewayCsrfToken,
            setAwsCloudNatGatewayCsrfToken,
            awsCloudEc2TransitGatewayCsrfToken,
            setAwsCloudEc2TransitGatewayCsrfToken,
            awsCloudEc2TransitGatewayVpcAttachmentCsrfToken,
            setAwsCloudEc2TransitGatewayVpcAttachmentCsrfToken,
            awsCloudVpnConnectionCsrfToken,
            setAwsCloudVpnConnectionCsrfToken,
            awsCloudVpcEndpointCsrfToken,
            setAwsCloudVpcEndpointCsrfToken,
            awsCloudSecurityGroupRuleCsrfToken,
            setAwsCloudSecurityGroupRuleCsrfToken,
            awsCloudGlobalacceleratorAcceleratorCsrfToken,
            setAwsCloudGlobalacceleratorAcceleratorCsrfToken,
            awsCloudGlobalacceleratorEndpointGroupCsrfToken,
            setAwsCloudGlobalacceleratorEndpointGroupCsrfToken,
            awsCloudRouteTableCsrfToken,
            setAwsCloudRouteTableCsrfToken,
            awsCloudVpcPeeringConnectionCsrfToken,
            setAwsCloudVpcPeeringConnectionCsrfToken,
            awsCloudEipCsrfToken,
            setAwsCloudEipCsrfToken,
            awsCloudVpcIpamPoolCsrfToken,
            setAwsCloudVpcIpamPoolCsrfToken,
            awsCloudSecurityGroupCsrfToken,
            setAwsCloudSecurityGroupCsrfToken,
            awsCloudS3BucketCsrfToken,
            setAwsCloudS3BucketCsrfToken,
            awsCloudEc2ManagedPrefixListCsrfToken,
            setAwsCloudEc2ManagedPrefixListCsrfToken,

            

            startTokenExpirationTimer,

            csrfTokenFetchApi,

            tokens,
            setTokens,

            draftVersion,
            setDraftVersion,

            resource,
            setResource,

            refreshResource,
            setRefreshResource,

            resourcesToDelete,
            setResourcesToDelete,

            createFormDataMap,
            setCreateFormDataMap,
            
            formDefaultValuesMap,
            setFormDefaultValuesMap,

            selectedAccount,
            setSelectedAccount,

            selectedRegion,
            setSelectedRegion,

            tab,
            setTab,

            resolveResourceApiConfig,

            regions,

            showSaveModal,
            setShowSaveModal,

            isSidebarOpen,
            setIsSidebarOpen,

            stickySideAccoOpen,
            setStickySideAccoOpen,

            createFormKeys,
            setCreateFormKeys,

            currentFormIndex,
            setCurrentFormIndex,

            toBoolean
        }}>
            {children}
        </GlobalContext.Provider>
    );
};

export default GlobalContext;
