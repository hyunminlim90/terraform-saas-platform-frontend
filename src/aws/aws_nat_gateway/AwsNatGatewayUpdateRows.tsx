import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsNatGatewayUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsNatGatewayUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'allocation_id', rule.allocation_id || '', () => {}, '') }
            { editableTd(index, 'connectivity_type', rule.connectivity_type || '', () => {}, '') }
            { editableTd(index, 'private_ip', rule.private_ip || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'secondary_allocation_ids', rule.secondary_allocation_ids?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'secondary_private_ip_address_count', rule.secondary_private_ip_address_count || '', () => {}, '') }
            { editableTd(index, 'secondary_private_ip_addresses', rule.secondary_private_ip_addresses?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'subnet_id', rule.subnet_id || '', () => {}, '') }
            
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsNatGatewayUpdateRows;
