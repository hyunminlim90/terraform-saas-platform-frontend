import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsEc2TransitGatewayVpcAttachmentUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

    const {
        editableTd,

        handleInlineEdit
    } = React.useContext(AwsInlineEditingContext);

    const {
        currentPage
    } = React.useContext(AwsPaginationContext);

    const {
        toBoolean
    } = React.useContext(GlobalContext);

    // console.log("AwsEc2TransitGatewayVpcAttachmentUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'appliance_mode_support', rule.appliance_mode_support || '', () => {}, '') }
            { editableTd(index, 'dns_support', rule.dns_support || '', () => {}, '') }
            { editableTd(index, 'ipv6_support', rule.ipv6_support || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'security_group_referencing_support', rule.security_group_referencing_support || '', () => {}, '') }
            { editableTd(index, 'subnet_ids', rule.subnet_ids?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'transit_gateway_default_route_table_association', rule.transit_gateway_default_route_table_association? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'transit_gateway_default_route_table_propagation', rule.transit_gateway_default_route_table_propagation? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'transit_gateway_id', rule.transit_gateway_id || '', () => {}, '') }
            { editableTd(index, 'vpc_id', rule.vpc_id || '', () => {}, '') }

            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsEc2TransitGatewayVpcAttachmentUpdateRows;
