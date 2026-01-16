import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsSecurityGroupRuleUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsSecurityGroupRuleUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'description', rule.description || '', () => {}, '') }
            { editableTd(index, 'protocol', rule.protocol || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'security_group_id', rule.security_group_id || '', () => {}, '') }
            { editableTd(index, 'source_security_group_id', rule.source_security_group_id || '', () => {}, '') }
            { editableTd(index, 'type', rule.type || '', () => {}, '') }
            { editableTd(index, 'from_port', rule.from_port || '', () => {}, '') }
            { editableTd(index, 'to_port', rule.to_port || '', () => {}, '') }
            { editableTd(index, 'self', rule.self? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'cidr_blocks', rule.cidr_blocks?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ipv6_cidr_blocks', rule.ipv6_cidr_blocks?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'prefix_list_ids', rule.prefix_list_ids?.join('\n') || '', () => {}, '') }

        </tr>
    )
}

export default AwsSecurityGroupRuleUpdateRows;
