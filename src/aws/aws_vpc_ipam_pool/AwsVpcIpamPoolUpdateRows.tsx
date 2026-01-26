import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsVpcIpamPoolUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsVpcIpamPoolUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'address_family', rule.address_family || '', () => {}, '') }
            { editableTd(index, 'aws_service', rule.aws_service || '', () => {}, '') }
            { editableTd(index, 'description', rule.description || '', () => {}, '') }
            { editableTd(index, 'ipam_scope_id', rule.ipam_scope_id || '', () => {}, '') }
            { editableTd(index, 'locale', rule.locale || '', () => {}, '') }
            { editableTd(index, 'public_ip_source', rule.public_ip_source || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'source_ipam_pool_id', rule.source_ipam_pool_id || '', () => {}, '') }
            { editableTd(index, 'allocation_default_netmask_length', rule.allocation_default_netmask_length || '', () => {}, '') }
            { editableTd(index, 'allocation_max_netmask_length', rule.allocation_max_netmask_length || '', () => {}, '') }
            { editableTd(index, 'allocation_min_netmask_length', rule.allocation_min_netmask_length || '', () => {}, '') }
            { editableTd(index, 'auto_import', rule.auto_import? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'cascade', rule.cascade? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'publicly_advertisable', rule.publicly_advertisable? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'allocation_resource_tags', rule.allocation_resource_tags? Object.entries(rule.allocation_resource_tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
            
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsVpcIpamPoolUpdateRows;
