import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsInstanceUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsInstanceUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}
            
            { editableTd(index, 'ami', rule.ami || '', () => {}, '') }
            { editableTd(index, 'instance_type', rule.instance_type || '', () => {}, '') }
            { editableTd(index, 'availability_zone', rule.availability_zone || '', () => {}, '') }
            { editableTd(index, 'subnet_id', rule.subnet_id || '', () => {}, '') }
            { editableTd(index, 'private_ip', rule.private_ip || '', () => {}, '') }
            { editableTd(index, 'key_name', rule.key_name || '', () => {}, '') }
            { editableTd(index, 'iam_instance_profile', rule.iam_instance_profile || '', () => {}, '') }
            { editableTd(index, 'tenancy', rule.tenancy || '', () => {}, '') }
            { editableTd(index, 'host_id', rule.host_id || '', () => {}, '') }
            { editableTd(index, 'placement_group', rule.placement_group || '', () => {}, '') }
            { editableTd(index, 'placement_group_id', rule.placement_group_id || '', () => {}, '') }
            { editableTd(index, 'host_resource_group_arn', rule.host_resource_group_arn || '', () => {}, '') }
            { editableTd(index, 'market_type', rule.market_type || '', () => {}, '') }
            { editableTd(index, 'instance_interruption_behavior', rule.instance_interruption_behavior || '', () => {}, '') }
            { editableTd(index, 'max_price', rule.max_price || '', () => {}, '') }
            { editableTd(index, 'spot_instance_type', rule.spot_instance_type || '', () => {}, '') }
            { editableTd(index, 'valid_until', rule.valid_until || '', () => {}, '') }
            { editableTd(index, 'lt_id', rule.lt_id || '', () => {}, '') }
            { editableTd(index, 'lt_name', rule.lt_name || '', () => {}, '') }
            { editableTd(index, 'lt_version', rule.lt_version || '', () => {}, '') }
            { editableTd(index, 'network_interface_id', rule.network_interface_id || '', () => {}, '') }
            { editableTd(index, 'capacity_reservation_preference', rule.capacity_reservation_preference || '', () => {}, '') }
            { editableTd(index, 'capacity_reservation_id', rule.capacity_reservation_id || '', () => {}, '') }
            { editableTd(index, 'capacity_reservation_resource_group_arn', rule.capacity_reservation_resource_group_arn || '', () => {}, '') }
            { editableTd(index, 'amd_sev_snp', rule.amd_sev_snp || '', () => {}, '') }
            { editableTd(index, 'nested_virtualization', rule.nested_virtualization || '', () => {}, '') }
            { editableTd(index, 'cpu_credits', rule.cpu_credits || '', () => {}, '') }
            { editableTd(index, 'auto_recovery', rule.auto_recovery || '', () => {}, '') }
            { editableTd(index, 'http_endpoint', rule.http_endpoint || '', () => {}, '') }
            { editableTd(index, 'http_protocol_ipv6', rule.http_protocol_ipv6 || '', () => {}, '') }
            { editableTd(index, 'http_tokens', rule.http_tokens || '', () => {}, '') }
            { editableTd(index, 'instance_metadata_tags', rule.instance_metadata_tags || '', () => {}, '') }
            { editableTd(index, 'hostname_type', rule.hostname_type || '', () => {}, '') }
            { editableTd(index, 'root_dev_kms_key_id', rule.root_dev_kms_key_id || '', () => {}, '') }
            { editableTd(index, 'root_dev_volume_type', rule.root_dev_volume_type || '', () => {}, '') }
            { editableTd(index, 'ipv6_address_count', rule.ipv6_address_count || '', () => {}, '') }
            { editableTd(index, 'placement_partition_number', rule.placement_partition_number || '', () => {}, '') }
            { editableTd(index, 'core_count', rule.core_count || '', () => {}, '') }
            { editableTd(index, 'threads_per_core', rule.threads_per_core || '', () => {}, '') }
            { editableTd(index, 'http_put_response_hop_limit', rule.http_put_response_hop_limit || '', () => {}, '') }
            { editableTd(index, 'root_dev_iops', rule.root_dev_iops || '', () => {}, '') }
            { editableTd(index, 'root_dev_throughput', rule.root_dev_throughput || '', () => {}, '') }
            { editableTd(index, 'root_dev_volume_size', rule.root_dev_volume_size || '', () => {}, '') }
            { editableTd(index, 'associate_public_ip_address', rule.associate_public_ip_address? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'disable_api_stop', rule.disable_api_stop? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'disable_api_termination', rule.disable_api_termination? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'ebs_optimized', rule.ebs_optimized? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'force_destroy', rule.force_destroy? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'get_password_data', rule.get_password_data? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'hibernation', rule.hibernation? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'monitoring', rule.monitoring? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'source_dest_check', rule.source_dest_check? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'user_data_replace_on_change', rule.user_data_replace_on_change? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'enable_primary_ipv6', rule.enable_primary_ipv6? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'pri_eni_delete_on_termination', rule.pri_eni_delete_on_termination? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'enabled', rule.enabled? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'enable_resource_name_dns_aaaa_record', rule.enable_resource_name_dns_aaaa_record? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'enable_resource_name_dns_a_record', rule.enable_resource_name_dns_a_record? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'root_dev_delete_on_termination', rule.root_dev_delete_on_termination? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'root_dev_encrypted', rule.root_dev_encrypted? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'user_data', rule.user_data || '', () => {}, '') }
            { editableTd(index, 'root_dev_tags', rule.root_dev_tags? Object.entries(rule.root_dev_tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
            { editableTd(index, 'volume_tags', rule.volume_tags? Object.entries(rule.volume_tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
            { editableTd(index, 'ipv6_addresses', rule.ipv6_addresses?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'secondary_private_ips', rule.secondary_private_ips?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'vpc_security_group_ids', rule.vpc_security_group_ids?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'security_groups', rule.security_groups?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ebs_dev_device_name', rule.ebs_dev_device_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ebs_dev_kms_key_id', rule.ebs_dev_kms_key_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ebs_dev_snapshot_id', rule.ebs_dev_snapshot_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ebs_dev_volume_type', rule.ebs_dev_volume_type?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'eph_dev_device_name', rule.eph_dev_device_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'virtual_name', rule.virtual_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'secondary_subnet_id', rule.secondary_subnet_id?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'interface_type', rule.interface_type?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ebs_dev_iops', rule.ebs_dev_iops?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ebs_dev_throughput', rule.ebs_dev_throughput?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ebs_dev_volume_size', rule.ebs_dev_volume_size?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'network_card_index', rule.network_card_index?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'device_index', rule.device_index?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'private_ip_address_count', rule.private_ip_address_count?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ebs_dev_delete_on_termination', rule.ebs_dev_delete_on_termination?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ebs_dev_encrypted', rule.ebs_dev_encrypted?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'no_device', rule.no_device?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'sec_eni_delete_on_termination', rule.sec_eni_delete_on_termination?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'ebs_dev_tags', rule.ebs_dev_tags? rule.ebs_dev_tags.map((obj: any) => { return Object.entries(obj).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('{{__,__}}')}).join('\n') : '', () => {}, '') }
            { editableTd(index, 'private_ip_addresses', rule.private_ip_addresses?.map((innerArr: string[]) => { return innerArr.join('{{__,__}}'); }).join('\n') || '', () => {}, '') }

            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsInstanceUpdateRows;
