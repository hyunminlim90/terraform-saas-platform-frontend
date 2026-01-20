import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsGlobalacceleratorEndpointGroupUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsGlobalacceleratorEndpointGroupUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'endpoint_group_region', rule.endpoint_group_region || '', () => {}, '') }
            { editableTd(index, 'health_check_protocol', rule.health_check_protocol || '', () => {}, '') }
            { editableTd(index, 'listener_arn', rule.listener_arn || '', () => {}, '') }
            { editableTd(index, 'health_check_interval_seconds', rule.health_check_interval_seconds || '', () => {}, '') }
            { editableTd(index, 'health_check_path', rule.health_check_path || '', () => {}, '') }
            { editableTd(index, 'health_check_port', rule.health_check_port || '', () => {}, '') }
            { editableTd(index, 'threshold_count', rule.threshold_count || '', () => {}, '') }
            { editableTd(index, 'traffic_dial_percentage', rule.traffic_dial_percentage || '', () => {}, '') }
            { editableTd(index, 'attachment_arn', rule.attachment_arn?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'endpoint_id', rule.endpoint_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'weight', rule.weight?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'endpoint_port', rule.endpoint_port?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'listener_port', rule.listener_port?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'client_ip_preservation_enabled', rule.client_ip_preservation_enabled?.join('\n') || '', () => {}, '') }

        </tr>
    )
}

export default AwsGlobalacceleratorEndpointGroupUpdateRows;
