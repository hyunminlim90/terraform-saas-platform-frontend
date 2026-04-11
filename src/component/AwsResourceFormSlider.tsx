import React from 'react';
import { toast } from 'react-toastify';

import '../css/aws-resource-create-page.css';

import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';
import { AwsResourceFormSliderContext } from '../context/AwsResourceFormSliderContext';

/** CreateForm 컴포넌트 임포트 */

import AwsVpcCreateForm from '../aws/aws_vpc/AwsVpcCreateForm';
import AwsSubnetCreateForm from '../aws/aws_subnet/AwsSubnetCreateForm';
import AwsRouteCreateForm from '../aws/aws_route/AwsRouteCreateForm';
import AwsNatGatewayCreateForm from '../aws/aws_nat_gateway/AwsNatGatewayCreateForm';
import AwsEc2TransitGatewayCreateForm from '../aws/aws_ec2_transit_gateway/AwsEc2TransitGatewayCreateForm';
import AwsEc2TransitGatewayVpcAttachmentCreateForm from '../aws/aws_ec2_transit_gateway_vpc_attachment/AwsEc2TransitGatewayVpcAttachmentCreateForm';
import AwsVpnConnectionCreateForm from '../aws/aws_vpn_connection/AwsVpnConnectionCreateForm';
import AwsVpcEndpointCreateForm from '../aws/aws_vpc_endpoint/AwsVpcEndpointCreateForm';
import AwsSecurityGroupRuleCreateForm from '../aws/aws_security_group_rule/AwsSecurityGroupRuleCreateForm';
import AwsGlobalacceleratorAcceleratorCreateForm from '../aws/aws_globalaccelerator_accelerator/AwsGlobalacceleratorAcceleratorCreateForm';
import AwsGlobalacceleratorEndpointGroupCreateForm from '../aws/aws_globalaccelerator_endpoint_group/AwsGlobalacceleratorEndpointGroupCreateForm';
import AwsRouteTableCreateForm from '../aws/aws_route_table/AwsRouteTableCreateForm';
import AwsVpcPeeringConnectionCreateForm from '../aws/aws_vpc_peering_connection/AwsVpcPeeringConnectionCreateForm';
import AwsEipCreateForm from '../aws/aws_eip/AwsEipCreateForm';
import AwsVpcIpamPoolCreateForm from '../aws/aws_vpc_ipam_pool/AwsVpcIpamPoolCreateForm';
import AwsSecurityGroupCreateForm from '../aws/aws_security_group/AwsSecurityGroupCreateForm';
import AwsS3BucketCreateForm from '../aws/aws_s3_bucket/AwsS3BucketCreateForm';
import AwsEc2ManagedPrefixListCreateForm from '../aws/aws_ec2_managed_prefix_list/AwsEc2ManagedPrefixListCreateForm';
import AwsInstanceCreateForm from '../aws/aws_instance/AwsInstanceCreateForm';
import AwsInternetGatewayCreateForm from '../aws/aws_internet_gateway/AwsInternetGatewayCreateForm';
import AwsRouteTableAssociationCreateForm from '../aws/aws_route_table_association/AwsRouteTableAssociationCreateForm';



const AwsResourceFormSlider: React.FC = () => {

    const {
        handleFormRendered
    } = React.useContext(AwsResourceFormSliderContext);

    const {
        createFormKeys,
        setCreateFormKeys,

        currentFormIndex,

        createFormDataMap,
        setCreateFormDataMap,

        formDefaultValuesMap,

        getFormValuesRef,

        tab
    } = React.useContext(GlobalContext);

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const handleDelete = React.useCallback((id: number) => {
    
        setCreateFormKeys((prev) => prev.filter((key) => key !== id));
        setCreateFormDataMap((prev) => {
            const newMap = { ...prev };
            delete newMap[id];
            return newMap;
        });

        toast.success('Removed the resource from the list.', toastOptions.message);
    }, [setCreateFormKeys, setCreateFormDataMap]);

    const slideItems = React.useMemo(() => {
        return createFormKeys.map((key, index) => {
            
            return (
                <div key={key} className={`aws-resource-create-page-form-slide ${index === currentFormIndex ? 'current' : ''}`}>
                    <div className="aws-resource-create-page-form-slide-inner" style={{ borderColor: createFormDataMap?.[key] ? 'green' : '#ffcccc', display: index === currentFormIndex ? 'block' : 'none' }}>
                        {

                            /** CreateForm 컴포넌트 삼항 연산자 추가 */

                            tab === 'awsVpc' ? (
                                <AwsVpcCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsSubnet' ? (
                                <AwsSubnetCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsRoute' ? (
                                <AwsRouteCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsNatGateway' ? (
                                <AwsNatGatewayCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsEc2TransitGateway' ? (
                                <AwsEc2TransitGatewayCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsEc2TransitGatewayVpcAttachment' ? (
                                <AwsEc2TransitGatewayVpcAttachmentCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsVpnConnection' ? (
                                <AwsVpnConnectionCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsVpcEndpoint' ? (
                                <AwsVpcEndpointCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsSecurityGroupRule' ? (
                                <AwsSecurityGroupRuleCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsGlobalacceleratorAccelerator' ? (
                                <AwsGlobalacceleratorAcceleratorCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsGlobalacceleratorEndpointGroup' ? (
                                <AwsGlobalacceleratorEndpointGroupCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsRouteTable' ? (
                                <AwsRouteTableCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsVpcPeeringConnection' ? (
                                <AwsVpcPeeringConnectionCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsEip' ? (
                                <AwsEipCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsVpcIpamPool' ? (
                                <AwsVpcIpamPoolCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsSecurityGroup' ? (
                                <AwsSecurityGroupCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsS3Bucket' ? (
                                <AwsS3BucketCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsEc2ManagedPrefixList' ? (
                                <AwsEc2ManagedPrefixListCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsInstance' ? (
                                <AwsInstanceCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsInternetGateway' ? (
                                <AwsInternetGatewayCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                            :
                            tab === 'awsRouteTableAssociation' && (
                                <AwsRouteTableAssociationCreateForm
                                    formId={key}
                                    onDelete={() => handleDelete(key)}
                                    defaultValues={formDefaultValuesMap?.[key]}
                                    registerGetValues={(getFormValues) => {
                                        if (getFormValuesRef.current) {
                                            getFormValuesRef.current[key] = getFormValues;
                                        } else {
                                            console.error('There is no input value for the resource creation form.');
                                        }
                                    }}
                                    onRendered={handleFormRendered}
                                />
                            )
                        }
                    </div>
                </div>
            )
        })

    }, [createFormKeys, currentFormIndex, createFormDataMap, formDefaultValuesMap, handleDelete, handleFormRendered, tab, getFormValuesRef]);

    return (
        <div className="aws-resource-create-page-form-slider-wrapper">
            <div className="aws-resource-create-page-form-slider">
                {slideItems}
            </div>
        </div>
    )
}

export default AwsResourceFormSlider;
