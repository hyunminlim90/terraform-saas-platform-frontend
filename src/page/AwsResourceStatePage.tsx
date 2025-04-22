import React from 'react';
import '../css/aws-resource-state-page.css';

import { ApiContext } from '../context/ApiContext';
import { GlobalContext } from '../context/GlobalContext';

type Subnet = {
    id: string;
    cidr: string;
    az: string;
  };
  
  type RouteTable = {
    id: string;
    routes: string[];
  };
  
  type Ec2Instance = {
    id: string;
    name: string;
    subnetId: string;
    type: string;
  };
  
  type RdsInstance = {
    id: string;
    name: string;
    engine: string;
    subnetId: string;
  };
  
  type Vpc = {
    id: string;
    name: string;
    cidr: string;
  };
  
  type S3Bucket = {
    name: string;
    region: string;
  };
  
  type LambdaFunction = {
    name: string;
    runtime: string;
  };
  
  type CloudFrontDistribution = {
    id: string;
    domainName: string;
  };
  
  type IamRole = {
    name: string;
  };
  
  type Route53Zone = {
    id: string;
    name: string;
  };
  
  type RegionResource = {
    vpcs: Vpc[];
    subnets: Subnet[];
    routeTables: RouteTable[];
    ec2Instances: Ec2Instance[];
    rdsInstances: RdsInstance[];
    s3Buckets: S3Bucket[];
    lambdas: LambdaFunction[];
    cloudFrontDistributions: CloudFrontDistribution[];
    iamRoles: IamRole[];
    route53HostedZones: Route53Zone[];
  };
  
  type AwsResourceData = {
    [account: string]: {
      [region: string]: RegionResource;
    };
  };
  
  const mockData: AwsResourceData = {
    '560412178918': {
      'ap-northeast-1': {
        vpcs: [
          { id: 'vpc-001', name: 'MainVPC-1', cidr: '10.0.0.0/16' },
          { id: 'vpc-002', name: 'DevVPC', cidr: '10.1.0.0/16' }
        ],
        subnets: [
          { id: 'subnet-001', cidr: '10.0.1.0/24', az: 'us-east-1a' },
          { id: 'subnet-002', cidr: '10.0.2.0/24', az: 'us-east-1b' }
        ],
        routeTables: [
          { id: 'rtb-001', routes: ['0.0.0.0/0 -> igw-001', '10.0.0.0/16 -> local'] }
        ],
        ec2Instances: [
          { id: 'i-001', name: 'web-1', subnetId: 'subnet-001', type: 't3.micro' },
          { id: 'i-002', name: 'api-1', subnetId: 'subnet-002', type: 't3.small' }
        ],
        rdsInstances: [
          { id: 'rds-001', name: 'mydb', engine: 'postgres', subnetId: 'subnet-001' }
        ],
        s3Buckets: [
          { name: 'my-bucket-1', region: 'us-east-1' },
          { name: 'logs-bucket', region: 'us-east-1' }
        ],
        lambdas: [
          { name: 'process-image', runtime: 'nodejs18.x' },
          { name: 'notification-sender', runtime: 'go1.x' }
        ],
        cloudFrontDistributions: [
          { id: 'cf-001', domainName: 'd111111abcdef8.cloudfront.net' }
        ],
        iamRoles: [
          { name: 'EC2FullAccessRole' },
          { name: 'LambdaExecRole' }
        ],
        route53HostedZones: [
          { id: 'Z1D633PJN98FT9', name: 'example.com' }
        ]
      },
      'eu-central-1': {
        vpcs: [
          { id: 'vpc-001', name: 'MainVPC-1', cidr: '10.0.0.0/16' },
          { id: 'vpc-002', name: 'DevVPC', cidr: '10.1.0.0/16' }
        ],
        subnets: [
          { id: 'subnet-001', cidr: '10.0.1.0/24', az: 'us-east-1a' },
          { id: 'subnet-002', cidr: '10.0.2.0/24', az: 'us-east-1b' }
        ],
        routeTables: [
          { id: 'rtb-001', routes: ['0.0.0.0/0 -> igw-001', '10.0.0.0/16 -> local'] }
        ],
        ec2Instances: [
          { id: 'i-001', name: 'web-1', subnetId: 'subnet-001', type: 't3.micro' },
          { id: 'i-002', name: 'api-1', subnetId: 'subnet-002', type: 't3.small' }
        ],
        rdsInstances: [
          { id: 'rds-001', name: 'mydb', engine: 'postgres', subnetId: 'subnet-001' }
        ],
        s3Buckets: [
          { name: 'my-bucket-1', region: 'us-east-1' },
          { name: 'logs-bucket', region: 'us-east-1' }
        ],
        lambdas: [
          { name: 'process-image', runtime: 'nodejs18.x' },
          { name: 'notification-sender', runtime: 'go1.x' }
        ],
        cloudFrontDistributions: [
          { id: 'cf-001', domainName: 'd111111abcdef8.cloudfront.net' }
        ],
        iamRoles: [
          { name: 'EC2FullAccessRole' },
          { name: 'LambdaExecRole' }
        ],
        route53HostedZones: [
          { id: 'Z1D633PJN98FT9', name: 'example.com' }
        ]
      },
      'ap-northeast-2': {
        vpcs: [
          { id: 'vpc-001', name: 'MainVPC-1', cidr: '10.0.0.0/16' },
          { id: 'vpc-002', name: 'DevVPC', cidr: '10.1.0.0/16' }
        ],
        subnets: [
          { id: 'subnet-001', cidr: '10.0.1.0/24', az: 'us-east-1a' },
          { id: 'subnet-002', cidr: '10.0.2.0/24', az: 'us-east-1b' }
        ],
        routeTables: [
          { id: 'rtb-001', routes: ['0.0.0.0/0 -> igw-001', '10.0.0.0/16 -> local'] }
        ],
        ec2Instances: [
          { id: 'i-001', name: 'web-1', subnetId: 'subnet-001', type: 't3.micro' },
          { id: 'i-002', name: 'api-1', subnetId: 'subnet-002', type: 't3.small' }
        ],
        rdsInstances: [
          { id: 'rds-001', name: 'mydb', engine: 'postgres', subnetId: 'subnet-001' }
        ],
        s3Buckets: [
          { name: 'my-bucket-1', region: 'us-east-1' },
          { name: 'logs-bucket', region: 'us-east-1' }
        ],
        lambdas: [
          { name: 'process-image', runtime: 'nodejs18.x' },
          { name: 'notification-sender', runtime: 'go1.x' }
        ],
        cloudFrontDistributions: [
          { id: 'cf-001', domainName: 'd111111abcdef8.cloudfront.net' }
        ],
        iamRoles: [
          { name: 'EC2FullAccessRole' },
          { name: 'LambdaExecRole' }
        ],
        route53HostedZones: [
          { id: 'Z1D633PJN98FT9', name: 'example.com' }
        ]
      }
    },
    account2: {
      'us-east-1': {
        vpcs: [
          { id: 'vpc-111', name: 'MainVPC-1', cidr: '10.0.0.0/16' },
          { id: 'vpc-002', name: 'DevVPC', cidr: '10.1.0.0/16' }
        ],
        subnets: [
          { id: 'subnet-111', cidr: '10.0.1.0/24', az: 'us-east-1a' },
          { id: 'subnet-002', cidr: '10.0.2.0/24', az: 'us-east-1b' }
        ],
        routeTables: [
          { id: 'rtb-111', routes: ['0.0.0.0/0 -> igw-001', '10.0.0.0/16 -> local'] }
        ],
        ec2Instances: [
          { id: 'i-111', name: 'web-1', subnetId: 'subnet-001', type: 't3.micro' },
          { id: 'i-002', name: 'api-1', subnetId: 'subnet-002', type: 't3.small' }
        ],
        rdsInstances: [
          { id: 'rds-111', name: 'mydb', engine: 'postgres', subnetId: 'subnet-001' }
        ],
        s3Buckets: [
          { name: 'my-bucket-1', region: 'us-east-1' },
          { name: 'logs-bucket', region: 'us-east-1' }
        ],
        lambdas: [
          { name: '111-image', runtime: 'nodejs18.x' },
          { name: 'notification-sender', runtime: 'go1.x' }
        ],
        cloudFrontDistributions: [
          { id: 'cf-111', domainName: 'd111111abcdef8.cloudfront.net' }
        ],
        iamRoles: [
          { name: '111' },
          { name: 'LambdaExecRole' }
        ],
        route53HostedZones: [
          { id: '111', name: 'example.com' }
        ]
      },
      'eu-central-2': {
        vpcs: [
          { id: 'vpc-001', name: 'MainVPC-1', cidr: '10.0.0.0/16' },
          { id: 'vpc-002', name: 'DevVPC', cidr: '10.1.0.0/16' }
        ],
        subnets: [
          { id: 'subnet-001', cidr: '10.0.1.0/24', az: 'us-east-1a' },
          { id: 'subnet-002', cidr: '10.0.2.0/24', az: 'us-east-1b' }
        ],
        routeTables: [
          { id: 'rtb-001', routes: ['0.0.0.0/0 -> igw-001', '10.0.0.0/16 -> local'] }
        ],
        ec2Instances: [
          { id: 'i-001', name: 'web-1', subnetId: 'subnet-001', type: 't3.micro' },
          { id: 'i-002', name: 'api-1', subnetId: 'subnet-002', type: 't3.small' }
        ],
        rdsInstances: [
          { id: 'rds-001', name: 'mydb', engine: 'postgres', subnetId: 'subnet-001' }
        ],
        s3Buckets: [
          { name: 'my-bucket-1', region: 'us-east-1' },
          { name: 'logs-bucket', region: 'us-east-1' }
        ],
        lambdas: [
          { name: 'process-image', runtime: 'nodejs18.x' },
          { name: 'notification-sender', runtime: 'go1.x' }
        ],
        cloudFrontDistributions: [
          { id: 'cf-001', domainName: 'd111111abcdef8.cloudfront.net' }
        ],
        iamRoles: [
          { name: 'EC2FullAccessRole' },
          { name: 'LambdaExecRole' }
        ],
        route53HostedZones: [
          { id: 'Z1D633PJN98FT9', name: 'example.com' }
        ]
      },
      'ap-northeast-2': {
        vpcs: [
          { id: 'vpc-001', name: 'MainVPC-1', cidr: '10.0.0.0/16' },
          { id: 'vpc-002', name: 'DevVPC', cidr: '10.1.0.0/16' }
        ],
        subnets: [
          { id: 'subnet-001', cidr: '10.0.1.0/24', az: 'us-east-1a' },
          { id: 'subnet-002', cidr: '10.0.2.0/24', az: 'us-east-1b' }
        ],
        routeTables: [
          { id: 'rtb-001', routes: ['0.0.0.0/0 -> igw-001', '10.0.0.0/16 -> local'] }
        ],
        ec2Instances: [
          { id: 'i-001', name: 'web-1', subnetId: 'subnet-001', type: 't3.micro' },
          { id: 'i-002', name: 'api-1', subnetId: 'subnet-002', type: 't3.small' }
        ],
        rdsInstances: [
          { id: 'rds-001', name: 'mydb', engine: 'postgres', subnetId: 'subnet-001' }
        ],
        s3Buckets: [
          { name: 'my-bucket-1', region: 'us-east-1' },
          { name: 'logs-bucket', region: 'us-east-1' }
        ],
        lambdas: [
          { name: 'process-image', runtime: 'nodejs18.x' },
          { name: 'notification-sender', runtime: 'go1.x' }
        ],
        cloudFrontDistributions: [
          { id: 'cf-001', domainName: 'd111111abcdef8.cloudfront.net' }
        ],
        iamRoles: [
          { name: 'EC2FullAccessRole' },
          { name: 'LambdaExecRole' }
        ],
        route53HostedZones: [
          { id: 'Z1D633PJN98FT9', name: 'example.com' }
        ]
      }
    },
    account3: {
      'us-east-1': {
        vpcs: [
          { id: 'vpc-001', name: 'MainVPC-1', cidr: '10.0.0.0/16' },
          { id: 'vpc-002', name: 'DevVPC', cidr: '10.1.0.0/16' }
        ],
        subnets: [
          { id: '222-001', cidr: '10.0.1.0/24', az: 'us-east-1a' },
          { id: 'subnet-002', cidr: '10.0.2.0/24', az: 'us-east-1b' }
        ],
        routeTables: [
          { id: 'rtb-001', routes: ['0.0.0.0/0 -> igw-001', '10.0.0.0/16 -> local'] }
        ],
        ec2Instances: [
          { id: 'i-001', name: 'web-1', subnetId: 'subnet-001', type: 't3.micro' },
          { id: 'i-002', name: 'api-1', subnetId: 'subnet-002', type: 't3.small' }
        ],
        rdsInstances: [
          { id: 'rds-001', name: 'mydb', engine: 'postgres', subnetId: 'subnet-001' }
        ],
        s3Buckets: [
          { name: 'my-222-1', region: 'us-east-1' },
          { name: 'logs-bucket', region: 'us-east-1' }
        ],
        lambdas: [
          { name: 'process-image', runtime: 'nodejs18.x' },
          { name: 'notification-sender', runtime: 'go1.x' }
        ],
        cloudFrontDistributions: [
          { id: 'cf-001', domainName: 'd111111abcdef8.cloudfront.net' }
        ],
        iamRoles: [
          { name: 'EC2FullAccessRole' },
          { name: 'LambdaExecRole' }
        ],
        route53HostedZones: [
          { id: 'Z1D633PJN98FT9', name: 'example.com' }
        ]
      },
      'eu-central-2': {
        vpcs: [
          { id: 'vpc-001', name: 'MainVPC-1', cidr: '10.0.0.0/16' },
          { id: 'vpc-002', name: 'DevVPC', cidr: '10.1.0.0/16' }
        ],
        subnets: [
          { id: 'subnet-001', cidr: '10.0.1.0/24', az: 'us-east-1a' },
          { id: 'subnet-002', cidr: '10.0.2.0/24', az: 'us-east-1b' }
        ],
        routeTables: [
          { id: 'rtb-001', routes: ['0.0.0.0/0 -> igw-001', '10.0.0.0/16 -> local'] }
        ],
        ec2Instances: [
          { id: 'i-001', name: 'web-1', subnetId: 'subnet-001', type: 't3.micro' },
          { id: 'i-002', name: 'api-1', subnetId: 'subnet-002', type: 't3.small' }
        ],
        rdsInstances: [
          { id: 'rds-001', name: 'mydb', engine: 'postgres', subnetId: 'subnet-001' }
        ],
        s3Buckets: [
          { name: 'my-bucket-1', region: 'us-east-1' },
          { name: 'logs-bucket', region: 'us-east-1' }
        ],
        lambdas: [
          { name: 'process-image', runtime: 'nodejs18.x' },
          { name: 'notification-sender', runtime: 'go1.x' }
        ],
        cloudFrontDistributions: [
          { id: 'cf-001', domainName: 'd111111abcdef8.cloudfront.net' }
        ],
        iamRoles: [
          { name: 'EC2FullAccessRole' },
          { name: 'LambdaExecRole' }
        ],
        route53HostedZones: [
          { id: 'Z1D633PJN98FT9', name: 'example.com' }
        ]
      },
      'ap-northeast-2': {
        vpcs: [
          { id: 'vpc-001', name: 'MainVPC-1', cidr: '10.0.0.0/16' },
          { id: 'vpc-002', name: 'DevVPC', cidr: '10.1.0.0/16' }
        ],
        subnets: [
          { id: 'subnet-001', cidr: '10.0.1.0/24', az: 'us-east-1a' },
          { id: 'subnet-002', cidr: '10.0.2.0/24', az: 'us-east-1b' }
        ],
        routeTables: [
          { id: 'rtb-001', routes: ['0.0.0.0/0 -> igw-001', '10.0.0.0/16 -> local'] }
        ],
        ec2Instances: [
          { id: 'i-001', name: 'web-1', subnetId: 'subnet-001', type: 't3.micro' },
          { id: 'i-002', name: 'api-1', subnetId: 'subnet-002', type: 't3.small' }
        ],
        rdsInstances: [
          { id: 'rds-001', name: 'mydb', engine: 'postgres', subnetId: 'subnet-001' }
        ],
        s3Buckets: [
          { name: 'my-bucket-1', region: 'us-east-1' },
          { name: 'logs-bucket', region: 'us-east-1' }
        ],
        lambdas: [
          { name: 'process-image', runtime: 'nodejs18.x' },
          { name: 'notification-sender', runtime: 'go1.x' }
        ],
        cloudFrontDistributions: [
          { id: 'cf-001', domainName: 'd111111abcdef8.cloudfront.net' }
        ],
        iamRoles: [
          { name: 'EC2FullAccessRole' },
          { name: 'LambdaExecRole' }
        ],
        route53HostedZones: [
          { id: 'Z1D633PJN98FT9', name: 'example.com' }
        ]
      }
    }
  };

const AwsResourceStatePage: React.FC = () => {

    const {
        loadStsTokensFetchApi
    } = React.useContext(ApiContext);
    
    const { 
        authEmail,

        tokens
    } = React.useContext(GlobalContext);

    const [selectedAccount, setSelectedAccount] = React.useState<string>('----선택하세요----');
    const [selectedRegion, setSelectedRegion] = React.useState<string>('');
    const [tab, setTab] = React.useState<string>('vpc');

    React.useEffect(() => {
        loadStsTokensFetchApi(
            'java-sts.opentofu.click:2443',
            '/api/v1/request/aws-accounts',
            authEmail
        );
    }, []);

    const accounts = [
        '----선택하세요----',
        ...tokens.map((token) => { 
            const accountId = token.accountId.split(',')[0]
            return accountId + ` (${token.roleName})`; })
    ];

    const regions = selectedAccount && selectedAccount !== '----선택하세요----' ? 
        [
            'us-east-1 (US East (N. Virginia))',
            'us-east-2 (US East (Ohio))',
            'us-west-1 (US West (N. California))',
            'us-west-2 (US West (Oregon))',
            'ap-south-1 (Asia Pacific (Mumbai))',
            'ap-northeast-3 (Asia Pacific (Osaka))',
            'ap-northeast-2 (Asia Pacific (Seoul))',
            'ap-southeast-1 (Asia Pacific (Singapore))',
            'ap-southeast-2 (Asia Pacific (Sydney))',
            'ap-northeast-1 (Asia Pacific (Tokyo))',
            'ca-central-1 (Canada (Central))',
            'eu-central-1 (Europe (Frankfurt))',
            'eu-west-1 (Europe (Ireland))',
            'eu-west-2 (Europe (London))',
            'eu-west-3 (Europe (Paris))',
            'eu-north-1 (Europe (Stockholm))',
            'sa-east-1 (South America (São Paulo))',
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

    const resource = selectedAccount && selectedRegion && selectedRegion !== '----선택하세요----' ?
        mockData[selectedAccount.split(' ')[0]]?.[selectedRegion.split(' ')[0]] 
        : 
        null;
    
    return (
        <div className="aws-resource-page-container">
            <div className="aws-sidebar">

                <h3>AWS 설정</h3>

                {/* 계정 선택 */}
                <div className="aws-dropdown-group">
                    <label>계정 선택</label>
                    <select
                        value={selectedAccount}
                        onChange={
                            (e) => {
                                setSelectedAccount(e.target.value);
                                setSelectedRegion('');
                            }
                        }
                    >
                        {
                            accounts.map(
                                (acc, index) => (
                                    <option 
                                        key={index}
                                        value={acc}>
                                            {acc}
                                    </option>
                                )
                            )
                        }
                    </select>
                </div>

                {/* 리전 선택 */}
                <div className="aws-dropdown-group">
                    <label>리전 선택</label>
                    <select
                        value={selectedRegion}
                        onChange={(e) => setSelectedRegion(e.target.value)}
                        disabled={!selectedAccount || selectedAccount === '----선택하세요----'}
                    >
                        <option value="">
                            ----선택하세요----
                        </option>
                        {
                            regions.map(
                                (region, index) => (
                                    <option 
                                        key={index}
                                        value={region}>
                                            {region}
                                    </option>
                                )
                            )
                        }
                    </select>
                </div>

                {/* 서비스 선택 */}
                {
                    resource && (
                        <div className="aws-dropdown-group">
                            <label>서비스 선택</label>
                            <select value={tab} onChange={(e) => setTab(e.target.value)}>
                                <option value="vpc">VPC</option>
                                <option value="ec2">EC2</option>
                                <option value="rds">RDS</option>
                                <option value="s3">S3</option>
                                <option value="lambda">Lambda</option>
                                <option value="cloudfront">CloudFront</option>
                                <option value="iam">IAM</option>
                                <option value="route53">Route53</option>
                            </select>
                        </div>
                    )
                }
            </div>

            {/* 리소스 상세 정보 */}
            <div className="aws-detail-panel">
                {resource && (
                <>
                    <h3>{selectedRegion} 리소스 정보</h3>

                    {/* VPC */}
                    {tab === 'vpc' && resource.vpcs.map(v => (
                    <div key={v.id} className="aws-detail-card">
                        <div className="aws-detail-card-left">
                        <div className="card-header">
                            <div className="aws-detail-card-icon">
                            <span>V</span>
                            </div>
                            <h4>{v.name}</h4>
                        </div>
                        <span>VPC ID: {v.id}</span>
                        <span>CIDR: {v.cidr}</span>
                        </div>
                        <div className="aws-detail-card-right">
                            <span></span>
                        </div>
                    </div>
                    ))}

                    {/* EC2 */}
                    {tab === 'ec2' && resource.ec2Instances.map(e => (
                    <div key={e.id} className="aws-detail-card">
                        <div className="aws-detail-card-left">
                        <div className="card-header">
                            <div className="aws-detail-card-icon">
                            <span>E</span>
                            </div>
                            <h4>{e.name}</h4>
                        </div>
                        <span>Type: {e.type}</span>
                        <span>Subnet ID: {e.subnetId}</span>
                        </div>
                        <div className="aws-detail-card-right">
                        <span>Running</span>
                        </div>
                    </div>
                    ))}

                    {/* RDS */}
                    {tab === 'rds' && resource.rdsInstances.map(r => (
                    <div key={r.id} className="aws-detail-card">
                        <div className="aws-detail-card-left">
                        <div className="card-header">
                            <div className="aws-detail-card-icon">
                            <span>R</span>
                            </div>
                            <h4>{r.name}</h4>
                        </div>
                        <span>Engine: {r.engine}</span>
                        <span>Subnet ID: {r.subnetId}</span>
                        </div>
                        <div className="aws-detail-card-right">
                        <span>Running</span>
                        </div>
                    </div>
                    ))}

                    {/* S3 */}
                    {tab === 's3' && resource.s3Buckets.map(b => (
                    <div key={b.name} className="aws-detail-card">
                        <div className="aws-detail-card-left">
                        <div className="card-header">
                            <div className="aws-detail-card-icon">
                            <span>S3</span>
                            </div>
                            <h4>{b.name}</h4>
                        </div>
                        <span>Region: {b.region}</span>
                        </div>
                        <div className="aws-detail-card-right">
                        <span>Storage</span>
                        </div>
                    </div>
                    ))}
                </>
                )}
            </div>
        </div>
    );
};

export default AwsResourceStatePage;


