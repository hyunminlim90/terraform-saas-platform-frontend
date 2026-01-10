import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsVpnConnectionUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsVpnConnectionUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'customer_gateway_id', rule.customer_gateway_id || '', () => {}, '') }
            { editableTd(index, 'enable_acceleration', rule.enable_acceleration? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'local_ipv4_network_cidr', rule.local_ipv4_network_cidr || '', () => {}, '') }
            { editableTd(index, 'local_ipv6_network_cidr', rule.local_ipv6_network_cidr || '', () => {}, '') }
            { editableTd(index, 'outside_ip_address_type', rule.outside_ip_address_type || '', () => {}, '') }
            { editableTd(index, 'preshared_key_storage', rule.preshared_key_storage || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'remote_ipv4_network_cidr', rule.remote_ipv4_network_cidr || '', () => {}, '') }
            { editableTd(index, 'remote_ipv6_network_cidr', rule.remote_ipv6_network_cidr || '', () => {}, '') }
            { editableTd(index, 'static_routes_only', rule.static_routes_only? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'transit_gateway_id', rule.transit_gateway_id || '', () => {}, '') }
            { editableTd(index, 'transport_transit_gateway_attachment_id', rule.transport_transit_gateway_attachment_id || '', () => {}, '') }
            { editableTd(index, 'tunnel1_dpd_timeout_action', rule.tunnel1_dpd_timeout_action || '', () => {}, '') }
            { editableTd(index, 'tunnel1_dpd_timeout_seconds', rule.tunnel1_dpd_timeout_seconds || '', () => {}, '') }
            { editableTd(index, 'tunnel1_enable_tunnel_lifecycle_control', rule.tunnel1_enable_tunnel_lifecycle_control? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'tunnel1_inside_cidr', rule.tunnel1_inside_cidr || '', () => {}, '') }
            { editableTd(index, 'tunnel1_inside_ipv6_cidr', rule.tunnel1_inside_ipv6_cidr || '', () => {}, '') }
            { editableTd(index, 'tunnel1_phase1_lifetime_seconds', rule.tunnel1_phase1_lifetime_seconds || '', () => {}, '') }
            { editableTd(index, 'tunnel1_phase2_lifetime_seconds', rule.tunnel1_phase2_lifetime_seconds || '', () => {}, '') }
            { editableTd(index, 'tunnel1_preshared_key', rule.tunnel1_preshared_key || '', () => {}, '') }
            { editableTd(index, 'tunnel1_rekey_fuzz_percentage', rule.tunnel1_rekey_fuzz_percentage || '', () => {}, '') }
            { editableTd(index, 'tunnel1_rekey_margin_time_seconds', rule.tunnel1_rekey_margin_time_seconds || '', () => {}, '') }
            { editableTd(index, 'tunnel1_replay_window_size', rule.tunnel1_replay_window_size || '', () => {}, '') }
            { editableTd(index, 'tunnel1_startup_action', rule.tunnel1_startup_action || '', () => {}, '') }
            { editableTd(index, 'tunnel2_dpd_timeout_action', rule.tunnel2_dpd_timeout_action || '', () => {}, '') }
            { editableTd(index, 'tunnel2_dpd_timeout_seconds', rule.tunnel2_dpd_timeout_seconds || '', () => {}, '') }
            { editableTd(index, 'tunnel2_enable_tunnel_lifecycle_control', rule.tunnel2_enable_tunnel_lifecycle_control? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'tunnel2_inside_cidr', rule.tunnel2_inside_cidr || '', () => {}, '') }
            { editableTd(index, 'tunnel2_inside_ipv6_cidr', rule.tunnel2_inside_ipv6_cidr || '', () => {}, '') }
            { editableTd(index, 'tunnel2_phase1_lifetime_seconds', rule.tunnel2_phase1_lifetime_seconds || '', () => {}, '') }
            { editableTd(index, 'tunnel2_phase2_lifetime_seconds', rule.tunnel2_phase2_lifetime_seconds || '', () => {}, '') }
            { editableTd(index, 'tunnel2_preshared_key', rule.tunnel2_preshared_key || '', () => {}, '') }
            { editableTd(index, 'tunnel2_rekey_fuzz_percentage', rule.tunnel2_rekey_fuzz_percentage || '', () => {}, '') }
            { editableTd(index, 'tunnel2_rekey_margin_time_seconds', rule.tunnel2_rekey_margin_time_seconds || '', () => {}, '') }
            { editableTd(index, 'tunnel2_replay_window_size', rule.tunnel2_replay_window_size || '', () => {}, '') }
            { editableTd(index, 'tunnel2_startup_action', rule.tunnel2_startup_action || '', () => {}, '') }
            { editableTd(index, 'tunnel_bandwidth', rule.tunnel_bandwidth || '', () => {}, '') }
            { editableTd(index, 'tunnel_inside_ip_version', rule.tunnel_inside_ip_version || '', () => {}, '') }
            { editableTd(index, 'type', rule.type || '', () => {}, '') }
            { editableTd(index, 'vpn_gateway_id', rule.vpn_gateway_id || '', () => {}, '') }
            { editableTd(index, 'tunnel1_log_enabled', rule.tunnel1_log_enabled? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'tunnel1_log_group_arn', rule.tunnel1_log_group_arn || '', () => {}, '') }
            { editableTd(index, 'tunnel1_log_output_format', rule.tunnel1_log_output_format || '', () => {}, '') }    
            { editableTd(index, 'tunnel2_log_enabled', rule.tunnel2_log_enabled? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'tunnel2_log_group_arn', rule.tunnel2_log_group_arn || '', () => {}, '') }
            { editableTd(index, 'tunnel2_log_output_format', rule.tunnel2_log_output_format || '', () => {}, '') }

            { editableTd(index, 'tunnel1_ike_versions', rule.tunnel1_ike_versions?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel1_phase1_dh_group_numbers', rule.tunnel1_phase1_dh_group_numbers?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel1_phase1_encryption_algorithms', rule.tunnel1_phase1_encryption_algorithms?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel1_phase1_integrity_algorithms', rule.tunnel1_phase1_integrity_algorithms?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel2_phase1_encryption_algorithms', rule.tunnel2_phase1_encryption_algorithms?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel2_phase1_integrity_algorithms', rule.tunnel2_phase1_integrity_algorithms?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel2_phase2_encryption_algorithms', rule.tunnel2_phase2_encryption_algorithms?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel2_phase2_integrity_algorithms', rule.tunnel2_phase2_integrity_algorithms?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel1_phase2_dh_group_numbers', rule.tunnel1_phase2_dh_group_numbers?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel1_phase2_encryption_algorithms', rule.tunnel1_phase2_encryption_algorithms?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel1_phase2_integrity_algorithms', rule.tunnel1_phase2_integrity_algorithms?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel2_ike_versions', rule.tunnel2_ike_versions?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel2_phase1_dh_group_numbers', rule.tunnel2_phase1_dh_group_numbers?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'tunnel2_phase2_dh_group_numbers', rule.tunnel2_phase2_dh_group_numbers?.join('\n') || '', () => {}, '') }

            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsVpnConnectionUpdateRows;
