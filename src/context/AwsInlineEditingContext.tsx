import React from 'react';

import { AwsInlineEditingProviderProps, AwsInlineEditingContextType } from '../types/AwsInlineEditingContext'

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
        onCommitEdit: (value: string) => void
    ) => {
        return (
            <td
                data-tooltip-id="td-edit-tooltip"
                data-tooltip-content="🔧 클릭!"
                onClick={() =>
                    setEditingCell({ rowIndex: index, columnKey: compareKey, originalValue: renderValue ?? '' })
                }
            >
                {
                    editingCell?.rowIndex === index && editingCell.columnKey === compareKey ? 
                        (
                            <input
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
                        : 
                        (
                            renderValue
                        )
                }
            </td>
        );
    };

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
