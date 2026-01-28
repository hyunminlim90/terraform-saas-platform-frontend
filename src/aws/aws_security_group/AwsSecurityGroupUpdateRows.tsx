import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsSecurityGroupUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsSecurityGroupUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'description', rule.description || '', () => {}, '') }
            { editableTd(index, 'security_group_name', rule.security_group_name || '', () => {}, '') }
            { editableTd(index, 'name_prefix', rule.name_prefix || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'vpc_id', rule.vpc_id || '', () => {}, '') }
            { editableTd(index, 'revoke_rules_on_delete', rule.revoke_rules_on_delete? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'ingress_protocol', rule.ingress_protocol?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ingress_description', rule.ingress_description?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'egress_protocol', rule.egress_protocol?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'egress_description', rule.egress_description?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ingress_from_port', rule.ingress_from_port?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ingress_to_port', rule.ingress_to_port?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'egress_from_port', rule.egress_from_port?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'egress_to_port', rule.egress_to_port?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ingress_self', rule.ingress_self?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'egress_self', rule.egress_self?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ingress_cidr_blocks', rule.ingress_cidr_blocks?.map((innerArr: string[]) => { return innerArr.join('{{__,__}}'); }).join('\n') || '', () => {}, '') }
            { editableTd(index, 'ingress_ipv6_cidr_blocks', rule.ingress_ipv6_cidr_blocks?.map((innerArr: string[]) => { return innerArr.join('{{__,__}}'); }).join('\n') || '', () => {}, '') }
            { editableTd(index, 'ingress_prefix_list_ids', rule.ingress_prefix_list_ids?.map((innerArr: string[]) => { return innerArr.join('{{__,__}}'); }).join('\n') || '', () => {}, '') }
            { editableTd(index, 'ingress_security_groups', rule.ingress_security_groups?.map((innerArr: string[]) => { return innerArr.join('{{__,__}}'); }).join('\n') || '', () => {}, '') }
            { editableTd(index, 'egress_cidr_blocks', rule.egress_cidr_blocks?.map((innerArr: string[]) => { return innerArr.join('{{__,__}}'); }).join('\n') || '', () => {}, '') }
            { editableTd(index, 'egress_ipv6_cidr_blocks', rule.egress_ipv6_cidr_blocks?.map((innerArr: string[]) => { return innerArr.join('{{__,__}}'); }).join('\n') || '', () => {}, '') }
            { editableTd(index, 'egress_prefix_list_ids', rule.egress_prefix_list_ids?.map((innerArr: string[]) => { return innerArr.join('{{__,__}}'); }).join('\n') || '', () => {}, '') }
            { editableTd(index, 'egress_security_groups', rule.egress_security_groups?.map((innerArr: string[]) => { return innerArr.join('{{__,__}}'); }).join('\n') || '', () => {}, '') } 
                        
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsSecurityGroupUpdateRows;
