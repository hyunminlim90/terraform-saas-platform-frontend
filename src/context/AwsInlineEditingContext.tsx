import React from 'react';

import { AwsInlineEditingProviderProps, AwsInlineEditingContextType } from '../types/context/AwsInlineEditingContext'

import { GlobalContext } from '../context/GlobalContext';

export const AwsInlineEditingContext = React.createContext<AwsInlineEditingContextType>({
    editableTd: () => <></>,

    handleInlineEdit: () => {}
});

export const AwsInlineEditingProvider = ({ children }: AwsInlineEditingProviderProps) => {

    const { 
        resource,
        setResource,

        tab
    } = React.useContext(GlobalContext);

    const [editingCell, setEditingCell] = React.useState<{rowIndex: number; columnKey: string; originalValue: string;} | null>(null);

    const handleInlineEdit = (targetItem: any, key: string, value: any) => {
        if (!resource || !tab || !(tab in resource)) return;
    
        setResource((prevResource: any) => {
            const updated = prevResource[tab].map((item: any) => {
                if (item === targetItem) {
                    return {
                        ...item,
                        [key]: value
                    };
                }
                return item;
            });
    
            return {
                ...prevResource,
                [tab]: updated
            };
        });
    };

    const textareaArray = [
        'arn',
        'query_string',

        'ebs_delete_on_termination',
        'ebs_device_name',
        'ebs_encrypted',
        'ebs_iops',
        'ebs_kms_key_id',
        'snapshot_id',
        'ebs_tags',
        'ebs_throughput',
        'ebs_volume_size',
        'ebs_volume_type',
        'ephemeral_device_name',
        'no_device',
        'virtual_name',
        'ipv6_addresses',
        'eni_delete_on_termination',
        'device_index',
        'network_card_index',
        'network_interface_id',
        'root_tags',
        'secondary_private_ips',
        'security_groups',
        'user_data',
        'volume_tags',
        'vpc_security_group_ids',

        'container_definitions',
        'expression',
        'constraints_type',
        'requires_compatibilities',
        'volume_name',
        'host_path',
        'configure_at_launch',
        'autoprovision',
        'driver',
        'scope',
        'labels',
        'driver_opts',
        'efs_file_system_id',
        'efs_root_directory',
        'transit_encryption',
        'transit_encryption_port',
        'access_point_id',
        'iam',
        'fsx_file_system_id',
        'fsx_root_directory',
        'credentials_parameter',
        'domain',

        /** 공통부 */
        'tags'
    ];

    const editableTd = (
        index: number,
        compareKey: string,
        renderValue: string | undefined,
        onCommitEdit: (value: string) => void,
        placeholder: string
    ) => {
        return (
            <td
                data-tooltip-id="td-edit-tooltip"
                data-tooltip-content="🔧 클릭!"
                style={{
                    whiteSpace: 'pre-line',
                    ...(
                        compareKey === 'user_data' ? 
                            {
                                maxWidth: '650px',
                                overflowWrap: 'break-word',
                                wordBreak: 'break-word'
                            }
                            :
                            {}
                    ),
                    ...(
                        textareaArray.includes(compareKey) ? 
                            { textAlign: 'left' }
                            :
                            {}
                    )
                }}
                onClick={() =>
                    setEditingCell({ rowIndex: index, columnKey: compareKey, originalValue: renderValue ?? '' })
                }
            >
                {
                    editingCell?.rowIndex === index && editingCell.columnKey === compareKey ? 
                        (
                            textareaArray.includes(compareKey) ? 
                            (
                                <textarea
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        boxSizing: 'border-box',
                                        border: 'none',
                                        padding: '6px',
                                        fontSize: 'inherit',
                                        fontFamily: 'inherit',
                                        background: 'transparent',
                                        ...(
                                            compareKey === 'user_data' && renderValue !== '' ? 
                                                { minHeight: '650px', minWidth: '650px' }
                                                :
                                                { minWidth: '350px', }
                                        )
                                    }}
                                    placeholder={placeholder}
                                    autoFocus
                                    defaultValue={renderValue}
                                    onBlur={(e) => {
                                        const newValue = e.target.value;
                                        if (newValue !== editingCell.originalValue) {
                                            onCommitEdit(newValue);
                                        }
                                        setEditingCell(null);
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Escape') {
                                            setEditingCell(null);
                                        }
                                    }}
                                />
                            ) 
                            :
                            (
                                <input
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        boxSizing: 'border-box',
                                        border: 'none',
                                        padding: '6px',
                                        fontSize: 'inherit',
                                        fontFamily: 'inherit',
                                        background: 'transparent',
                                        ...(
                                            compareKey === 'cognito_authentication_request_extra_params' ||
                                            compareKey === 'oidc_authentication_request_extra_params' ||
                                            compareKey === 'host_header' ||
                                            compareKey === 'http_header_name' ||
                                            compareKey === 'http_request_method' ||
                                            compareKey === 'path_pattern' ||
                                            compareKey === 'source_ip' ||
                                            compareKey === 'tags' ?
                                                { minWidth: '400px' }
                                                :
                                                (
                                                    compareKey === 'order' ||
                                                    compareKey === 'weight' ?
                                                        { minWidth: '475px' }
                                                        :
                                                        (
                                                            compareKey === 'http_header' ?
                                                                { minWidth: '600px' }
                                                                :
                                                                {}
                                                        )
                                                )
                                        )
                                    }}
                                    placeholder={placeholder}
                                    autoFocus
                                    defaultValue={renderValue}
                                    onBlur={(e) => {
                                        const newValue = e.target.value;
                                        if (newValue !== editingCell.originalValue) {
                                            onCommitEdit(newValue);
                                        }
                                        setEditingCell(null);
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            const newValue = (e.target as HTMLInputElement).value;
                                            if (newValue !== editingCell.originalValue) {
                                                onCommitEdit(newValue);
                                            }
                                            setEditingCell(null);
                                        }
                                        else if (e.key === 'Escape') {
                                            setEditingCell(null);
                                        }
                                    }}
                                />
                            )
                        ) 
                        : 
                        (
                            renderValue
                        )
                }
            </td>
        );
    };

    // console.log("AwsInlineEditingContext 렌더링됨");
    return (
        <AwsInlineEditingContext.Provider value={{
            editableTd,

            handleInlineEdit
        }}> 
            {children} 
        </AwsInlineEditingContext.Provider>
    );
};

export default AwsInlineEditingContext;
