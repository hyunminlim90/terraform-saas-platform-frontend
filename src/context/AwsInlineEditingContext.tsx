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
                style={{ whiteSpace: 'pre-line' }}
                onClick={() =>
                    setEditingCell({ rowIndex: index, columnKey: compareKey, originalValue: renderValue ?? '' })
                }
            >
                {
                    editingCell?.rowIndex === index && editingCell.columnKey === compareKey ? 
                        (
                            compareKey === 'arn' ||
                            compareKey === 'query_string' ||
                            compareKey === 'ebs_delete_on_termination' ||
                            compareKey === 'ebs_device_name' ||
                            compareKey === 'ebs_encrypted' ||
                            compareKey === 'ebs_iops' ||
                            compareKey === 'ebs_kms_key_id' ||
                            compareKey === 'snapshot_id' ||
                            compareKey === 'ebs_tags' ||
                            compareKey === 'ebs_throughput' ||
                            compareKey === 'ebs_volume_size' ||
                            compareKey === 'ebs_volume_type' ||
                            compareKey === 'ephemeral_device_name' ||
                            compareKey === 'no_device' ||
                            compareKey === 'virtual_name' ? 
                            (
                                <textarea
                                    style={{
                                        width: '100%',
                                        minWidth: '650px',
                                        height: '100%',
                                        boxSizing: 'border-box',
                                        border: 'none',
                                        padding: '6px',
                                        fontSize: 'inherit',
                                        fontFamily: 'inherit',
                                        background: 'transparent'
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
