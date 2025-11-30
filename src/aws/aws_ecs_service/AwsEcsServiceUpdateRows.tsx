import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsEcsServiceUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsEcsServiceUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'alarm_names', rule.alarm_names?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'alarm_enable', rule.alarm_enable? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'alarm_rollback', rule.alarm_rollback? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'availability_zone_rebalancing', rule.availability_zone_rebalancing || '', () => {}, '') }
            { editableTd(index, 'base', rule.base?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'capacity_provider', rule.capacity_provider?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'weight', rule.weight?.join('\n') || '', () => {}, '') }            
            { editableTd(index, 'ecs_cluster', rule.ecs_cluster || '', () => {}, '') }
            { editableTd(index, 'circuit_breaker_enable', rule.circuit_breaker_enable? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'circuit_breaker_rollback', rule.circuit_breaker_rollback? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'strategy', rule.strategy || '', () => {}, '') }
            { editableTd(index, 'bake_time_in_minutes', rule.bake_time_in_minutes || '', () => {}, '') }
            { editableTd(index, 'hook_details', rule.hook_details? rule.hook_details.map((obj: any) => { return Object.entries(obj).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('{{__,__}}')}).join('\n') : '', () => {}, '') }
            { editableTd(index, 'hook_target_arn', rule.hook_target_arn?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'lifecycle_stages', rule.lifecycle_stages?.map((innerArr: string[]) => { return innerArr.join('{{__,__}}'); }).join('\n') || '', () => {}, '') }
            { editableTd(index, 'lifecycle_hook_role_arn', rule.lifecycle_hook_role_arn?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'deployment_controller_type', rule.deployment_controller_type || '', () => {}, '') }
            { editableTd(index, 'deployment_maximum_percent', rule.deployment_maximum_percent || '', () => {}, '') }
            { editableTd(index, 'deployment_minimum_healthy_percent', rule.deployment_minimum_healthy_percent || '', () => {}, '') }
            { editableTd(index, 'desired_count', rule.desired_count || '', () => {}, '') }
            { editableTd(index, 'enable_ecs_managed_tags', rule.enable_ecs_managed_tags? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'enable_execute_command', rule.enable_execute_command? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'force_delete', rule.force_delete? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'force_new_deployment', rule.force_new_deployment? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'health_check_grace_period_seconds', rule.health_check_grace_period_seconds || '', () => {}, '') }
            { editableTd(index, 'iam_role', rule.iam_role || '', () => {}, '') }
            { editableTd(index, 'launch_type', rule.launch_type || '', () => {}, '') }
            { editableTd(index, 'lb_container_name', rule.lb_container_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'lb_container_port', rule.lb_container_port?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'elb_name', rule.elb_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'lb_target_group_arn', rule.lb_target_group_arn?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'alternate_target_group_arn', rule.alternate_target_group_arn?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'production_listener_rule', rule.production_listener_rule?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'lb_advanced_role_arn', rule.lb_advanced_role_arn?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'test_listener_rule', rule.test_listener_rule?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ecs_service_name', rule.ecs_service_name || '', () => {}, '') }
            { editableTd(index, 'assign_public_ip', rule.assign_public_ip? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'security_groups', rule.security_groups?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'subnets', rule.subnets?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'field', rule.field?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ordered_placement_type', rule.ordered_placement_type?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'expression', rule.expression?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'placement_constraint_type', rule.placement_constraint_type?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'platform_version', rule.platform_version || '', () => {}, '') }
            { editableTd(index, 'propagate_tags', rule.propagate_tags || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'scheduling_strategy', rule.scheduling_strategy || '', () => {}, '') }
            { editableTd(index, 'service_connect_enabled', rule.service_connect_enabled? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'namespace', rule.namespace || '', () => {}, '') }
            { editableTd(index, 'log_driver', rule.log_driver || '', () => {}, '') }
            { editableTd(index, 'options', rule.options? Object.entries(rule.options).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
            { editableTd(index, 'secret_option_name', rule.secret_option_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'value_from', rule.value_from?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'discovery_name', rule.discovery_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ingress_port_override', rule.ingress_port_override?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'service_port_name', rule.service_port_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'dns_name', rule.dns_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'client_alias_port', rule.client_alias_port?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'header_name', rule.header_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'exact', rule.exact?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'idle_timeout_seconds', rule.idle_timeout_seconds?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'per_request_timeout_seconds', rule.per_request_timeout_seconds?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tls_role_arn', rule.tls_role_arn?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'kms_key', rule.kms_key?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'aws_pca_authority_arn', rule.aws_pca_authority_arn?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'registry_container_name', rule.registry_container_name || '', () => {}, '') }
            { editableTd(index, 'registry_container_port', rule.registry_container_port || '', () => {}, '') }
            { editableTd(index, 'registry_port', rule.registry_port || '', () => {}, '') }
            { editableTd(index, 'registry_arn', rule.registry_arn || '', () => {}, '') }
            { editableTd(index, 'sigint_rollback', rule.sigint_rollback? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'task_definition', rule.task_definition || '', () => {}, '') }
            { editableTd(index, 'triggers', rule.triggers? Object.entries(rule.triggers).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
            { editableTd(index, 'volume_name', rule.volume_name || '', () => {}, '') }
            { editableTd(index, 'encrypted', rule.encrypted? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'file_system_type', rule.file_system_type || '', () => {}, '') }
            { editableTd(index, 'iops', rule.iops || '', () => {}, '') }
            { editableTd(index, 'kms_key_id', rule.kms_key_id || '', () => {}, '') }
            { editableTd(index, 'volume_role_arn', rule.volume_role_arn || '', () => {}, '') }
            { editableTd(index, 'size_in_gb', rule.size_in_gb || '', () => {}, '') }
            { editableTd(index, 'snapshot_id', rule.snapshot_id || '', () => {}, '') }
            { editableTd(index, 'throughput', rule.throughput || '', () => {}, '') }
            { editableTd(index, 'volume_initialization_rate', rule.volume_initialization_rate || '', () => {}, '') }
            { editableTd(index, 'volume_type', rule.volume_type || '', () => {}, '') }
            { editableTd(index, 'volume_propagate_tags', rule.volume_propagate_tags?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'resource_type', rule.resource_type?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'volume_tags', rule.volume_tags? rule.volume_tags.map((obj: any) => { return Object.entries(obj).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('{{__,__}}')}).join('\n') : '', () => {}, '') }
            { editableTd(index, 'vpc_lattice_port_name', rule.vpc_lattice_port_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'vpc_lattice_role_arn', rule.vpc_lattice_role_arn?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'vpc_lattice_target_group_arn', rule.vpc_lattice_target_group_arn?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'wait_for_steady_state', rule.wait_for_steady_state? 'true' : 'false', () => {}, '') }
            
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsEcsServiceUpdateRows;
