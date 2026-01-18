import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsGlobalacceleratorAcceleratorUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsGlobalacceleratorAcceleratorUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'ip_address_type', rule.ip_address_type || '', () => {}, '') }
            { editableTd(index, 'globalaccelerator_accelerator_name', rule.globalaccelerator_accelerator_name || '', () => {}, '') }
            { editableTd(index, 'flow_logs_s3_bucket', rule.flow_logs_s3_bucket || '', () => {}, '') }
            { editableTd(index, 'flow_logs_s3_prefix', rule.flow_logs_s3_prefix || '', () => {}, '') }
            { editableTd(index, 'enabled', rule.enabled? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'flow_logs_enabled', rule.flow_logs_enabled? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'ip_addresses', rule.ip_addresses?.join('\n') || '', () => {}, '') }
            
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsGlobalacceleratorAcceleratorUpdateRows;
