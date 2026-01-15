import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsVpcEndpointUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsVpcEndpointUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'ip_address_type', rule.ip_address_type || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'resource_configuration_arn', rule.resource_configuration_arn || '', () => {}, '') }
            { editableTd(index, 'service_name', rule.service_name || '', () => {}, '') }
            { editableTd(index, 'service_network_arn', rule.service_network_arn || '', () => {}, '') }
            { editableTd(index, 'service_region', rule.service_region || '', () => {}, '') }
            { editableTd(index, 'vpc_endpoint_type', rule.vpc_endpoint_type || '', () => {}, '') }
            { editableTd(index, 'vpc_id', rule.vpc_id || '', () => {}, '') }
            { editableTd(index, 'dns_record_ip_type', rule.dns_record_ip_type || '', () => {}, '') }
            { editableTd(index, 'policy', JSON.stringify(rule.policy) || '', () => {}, '') }
            { editableTd(index, 'auto_accept', rule.auto_accept? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'private_dns_enabled', rule.private_dns_enabled? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'private_dns_only_for_inbound_resolver_endpoint', rule.private_dns_only_for_inbound_resolver_endpoint? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'route_table_ids', rule.route_table_ids?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'security_group_ids', rule.security_group_ids?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'subnet_ids', rule.subnet_ids?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ipv4', rule.ipv4?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ipv6', rule.ipv6?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'subnet_id', rule.subnet_id?.join('\n') || '', () => {}, '') }

            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsVpcEndpointUpdateRows;
