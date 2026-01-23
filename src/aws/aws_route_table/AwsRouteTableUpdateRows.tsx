import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsRouteTableUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsRouteTableUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'vpc_id', rule.vpc_id || '', () => {}, '') }
            { editableTd(index, 'propagating_vgws', rule.propagating_vgws?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'cidr_block', rule.cidr_block?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ipv6_cidr_block', rule.ipv6_cidr_block?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'destination_prefix_list_id', rule.destination_prefix_list_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'carrier_gateway_id', rule.carrier_gateway_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'core_network_arn', rule.core_network_arn?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'egress_only_gateway_id', rule.egress_only_gateway_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'gateway_id', rule.gateway_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'local_gateway_id', rule.local_gateway_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'nat_gateway_id', rule.nat_gateway_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'network_interface_id', rule.network_interface_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'transit_gateway_id', rule.transit_gateway_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'vpc_endpoint_id', rule.vpc_endpoint_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'vpc_peering_connection_id', rule.vpc_peering_connection_id?.join('\n') || '', () => {}, '') }
            
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsRouteTableUpdateRows;
