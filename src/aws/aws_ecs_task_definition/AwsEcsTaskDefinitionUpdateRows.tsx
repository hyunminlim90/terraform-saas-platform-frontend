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

            { editableTd(index, 'container_definitions', JSON.stringify(rule.container_definitions)  || '', () => {}, '') }
            { editableTd(index, 'cpu', rule.cpu || '', () => {}, '') }
            { editableTd(index, 'enable_fault_injection', rule.enable_fault_injection? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'size_in_gib', rule.size_in_gib || '', () => {}, '') }
            { editableTd(index, 'execution_role_arn', rule.execution_role_arn || '', () => {}, '') }
            { editableTd(index, 'family', rule.family || '', () => {}, '') }
            { editableTd(index, 'ipc_mode', rule.ipc_mode || '', () => {}, '') }
            { editableTd(index, 'memory', rule.memory || '', () => {}, '') }
            { editableTd(index, 'network_mode', rule.network_mode || '', () => {}, '') }
            { editableTd(index, 'pid_mode', rule.pid_mode || '', () => {}, '') }
            { editableTd(index, 'expression', rule.expression?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'constraints_type', rule.constraints_type?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'container_name', rule.container_name || '', () => {}, '') }
            { editableTd(index, 'proxy_type', rule.proxy_type || '', () => {}, '') }
            { editableTd(index, 'AppPorts', rule.app_ports || '', () => {}, '') }
            { editableTd(index, 'EgressIgnoredIPs', rule.egress_ignored_ips || '', () => {}, '') }
            { editableTd(index, 'IgnoredUID', rule.ignored_uid || '', () => {}, '') }
            { editableTd(index, 'ProxyEgressPort', rule.proxy_egress_port || '', () => {}, '') }
            { editableTd(index, 'ProxyIngressPort', rule.proxy_ingress_port || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'requires_compatibilities', rule.requires_compatibilities?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'operating_system_family', rule.operating_system_family || '', () => {}, '') }
            { editableTd(index, 'cpu_architecture', rule.cpu_architecture || '', () => {}, '') }
            { editableTd(index, 'skip_destroy', rule.skip_destroy? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'task_role_arn', rule.task_role_arn || '', () => {}, '') }
            { editableTd(index, 'track_latest', rule.track_latest? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'volume_name', rule.volume_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'host_path', rule.host_path?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'configure_at_launch', rule.configure_at_launch?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'autoprovision', rule.autoprovision?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'driver', rule.driver?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'scope', rule.scope?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'labels', rule.labels? rule.labels.map((obj: any) => { return Object.entries(obj).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('{{__,__}}')}).join('\n') : '', () => {}, '') }
            { editableTd(index, 'driver_opts', rule.driver_opts? rule.driver_opts.map((obj: any) => { return Object.entries(obj).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('{{__,__}}')}).join('\n') : '', () => {}, '') }
            { editableTd(index, 'efs_file_system_id', rule.efs_file_system_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'efs_root_directory', rule.efs_root_directory?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'transit_encryption', rule.transit_encryption?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'transit_encryption_port', rule.transit_encryption_port?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'access_point_id', rule.access_point_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'iam', rule.iam?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'fsx_file_system_id', rule.fsx_file_system_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'fsx_root_directory', rule.fsx_root_directory?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'credentials_parameter', rule.credentials_parameter?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'domain', rule.domain?.join('\n') || '', () => {}, '') }
            
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsEcsTaskDefinitionUpdateRows;
