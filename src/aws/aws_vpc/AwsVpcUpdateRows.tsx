import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsVpcUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsVpcUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'assign_generated_ipv6_cidr_block', rule.assign_generated_ipv6_cidr_block? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'cidr_block', rule.cidr_block || '', () => {}, '') }
            { editableTd(index, 'ipv4_ipam_pool_id', rule.ipv4_ipam_pool_id || '', () => {}, '') }
            { editableTd(index, 'ipv4_netmask_length', rule.ipv4_netmask_length || '', () => {}, '') }
            { editableTd(index, 'ipv6_cidr_block', rule.ipv6_cidr_block || '', () => {}, '') }   
            { editableTd(index, 'ipv6_ipam_pool_id', rule.ipv6_ipam_pool_id || '', () => {}, '') }
            { editableTd(index, 'ipv6_netmask_length', rule.ipv6_netmask_length || '', () => {}, '') }  
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsVpcUpdateRows;
