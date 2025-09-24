import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsEcsTaskDefinitionUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsEcsTaskDefinitionUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            
            
            container_definitions
            cpu
            enable_fault_injection
            size_in_gib
            execution_role_arn
            family
            ipc_mode
            memory
            network_mode
            pid_mode
            expression
            constraints_type
            container_name
            proxy_type
            AppPorts
            EgressIgnoredIPs
            IgnoredUID
            ProxyEgressPort
            ProxyIngressPort
            region
            requires_compatibilities
            operating_system_family
            cpu_architecture
            skip_destroy
            task_role_arn
            track_latest
            volume_name
            host_path
            configure_at_launch
            autoprovision
            driver
            scope
            labels
            driver_opts
            efs_file_system_id
            efs_root_directory
            transit_encryption
            transit_encryption_port
            access_point_id
            iam
            fsx_file_system_id
            fsx_root_directory
            credentials_parameter
            domain
            




            
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsEcsTaskDefinitionUpdateRows;
