import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsRouteUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsRouteUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'carrier_gateway_id', rule.carrier_gateway_id || '', () => {}, '') }
            { editableTd(index, 'core_network_arn', rule.core_network_arn || '', () => {}, '') }
            { editableTd(index, 'destination_cidr_block', rule.destination_cidr_block || '', () => {}, '') }
            { editableTd(index, 'destination_ipv6_cidr_block', rule.destination_ipv6_cidr_block || '', () => {}, '') }
            { editableTd(index, 'destination_prefix_list_id', rule.destination_prefix_list_id || '', () => {}, '') }
            { editableTd(index, 'egress_only_gateway_id', rule.egress_only_gateway_id || '', () => {}, '') }
            { editableTd(index, 'gateway_id', rule.gateway_id || '', () => {}, '') }
            { editableTd(index, 'local_gateway_id', rule.local_gateway_id || '', () => {}, '') }
            { editableTd(index, 'nat_gateway_id', rule.nat_gateway_id || '', () => {}, '') }
            { editableTd(index, 'network_interface_id', rule.network_interface_id || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'route_table_id', rule.route_table_id || '', () => {}, '') }
            { editableTd(index, 'transit_gateway_id', rule.transit_gateway_id || '', () => {}, '') }
            { editableTd(index, 'vpc_endpoint_id', rule.vpc_endpoint_id || '', () => {}, '') }
            { editableTd(index, 'vpc_peering_connection_id', rule.vpc_peering_connection_id || '', () => {}, '') }

        </tr>
    )
}

export default AwsRouteUpdateRows;
