import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsVpcPeeringConnectionUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsVpcPeeringConnectionUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'peer_owner_id', rule.peer_owner_id || '', () => {}, '') }
            { editableTd(index, 'peer_region', rule.peer_region || '', () => {}, '') }
            { editableTd(index, 'peer_vpc_id', rule.peer_vpc_id || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'vpc_id', rule.vpc_id || '', () => {}, '') }
            { editableTd(index, 'auto_accept', rule.auto_accept? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'accepter_allow_remote_vpc_dns_resolution', rule.accepter_allow_remote_vpc_dns_resolution? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'requester_allow_remote_vpc_dns_resolution', rule.requester_allow_remote_vpc_dns_resolution? 'true' : 'false', () => {}, '') }
                        
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsVpcPeeringConnectionUpdateRows;
