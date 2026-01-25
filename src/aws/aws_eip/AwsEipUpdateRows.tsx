import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsEipUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsEipUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'address', rule.address || '', () => {}, '') }
            { editableTd(index, 'associate_with_private_ip', rule.associate_with_private_ip || '', () => {}, '') }
            { editableTd(index, 'customer_owned_ipv4_pool', rule.customer_owned_ipv4_pool || '', () => {}, '') }
            { editableTd(index, 'domain', rule.domain || '', () => {}, '') }
            { editableTd(index, 'instance', rule.instance || '', () => {}, '') }
            { editableTd(index, 'ipam_pool_id', rule.ipam_pool_id || '', () => {}, '') }
            { editableTd(index, 'network_border_group', rule.network_border_group || '', () => {}, '') }
            { editableTd(index, 'network_interface', rule.network_interface || '', () => {}, '') }
            { editableTd(index, 'public_ipv4_pool', rule.public_ipv4_pool || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }

            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsEipUpdateRows;
