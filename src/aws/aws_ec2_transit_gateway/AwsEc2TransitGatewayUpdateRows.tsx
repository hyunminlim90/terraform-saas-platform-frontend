import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsEc2TransitGatewayUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsEc2TransitGatewayUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'amazon_side_asn', rule.amazon_side_asn || '', () => {}, '') }
            { editableTd(index, 'auto_accept_shared_attachments', rule.auto_accept_shared_attachments || '', () => {}, '') }
            { editableTd(index, 'default_route_table_association', rule.default_route_table_association || '', () => {}, '') }
            { editableTd(index, 'default_route_table_propagation', rule.default_route_table_propagation || '', () => {}, '') }
            { editableTd(index, 'description', rule.description || '', () => {}, '') }
            { editableTd(index, 'dns_support', rule.dns_support || '', () => {}, '') }
            { editableTd(index, 'multicast_support', rule.multicast_support || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'security_group_referencing_support', rule.security_group_referencing_support || '', () => {}, '') }
            { editableTd(index, 'transit_gateway_cidr_blocks', rule.transit_gateway_cidr_blocks?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'vpn_ecmp_support', rule.vpn_ecmp_support || '', () => {}, '') }
            
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsEc2TransitGatewayUpdateRows;
