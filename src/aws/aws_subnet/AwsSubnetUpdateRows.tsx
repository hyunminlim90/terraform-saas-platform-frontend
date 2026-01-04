import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsSubnetUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsSubnetUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'vpc_id', rule.vpc_id || '', () => {}, '') }
            { editableTd(index, 'assign_ipv6_address_on_creation', rule.assign_ipv6_address_on_creation? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'availability_zone', rule.availability_zone || '', () => {}, '') }
            { editableTd(index, 'availability_zone_id', rule.availability_zone_id || '', () => {}, '') }
            { editableTd(index, 'cidr_block', rule.cidr_block || '', () => {}, '') }
            { editableTd(index, 'customer_owned_ipv4_pool', rule.customer_owned_ipv4_pool || '', () => {}, '') }
            { editableTd(index, 'enable_dns64', rule.enable_dns64? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'enable_lni_at_device_index', rule.enable_lni_at_device_index || '', () => {}, '') }
            { editableTd(index, 'enable_resource_name_dns_a_record_on_launch', rule.enable_resource_name_dns_a_record_on_launch? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'enable_resource_name_dns_aaaa_record_on_launch', rule.enable_resource_name_dns_aaaa_record_on_launch? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'ipv6_cidr_block', rule.ipv6_cidr_block || '', () => {}, '') }
            { editableTd(index, 'ipv6_native', rule.ipv6_native? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'map_customer_owned_ip_on_launch', rule.map_customer_owned_ip_on_launch? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'map_public_ip_on_launch', rule.map_public_ip_on_launch? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'outpost_arn', rule.outpost_arn || '', () => {}, '') }
            { editableTd(index, 'private_dns_hostname_type_on_launch', rule.private_dns_hostname_type_on_launch || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsSubnetUpdateRows;
