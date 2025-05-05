export interface AwsInlineEditingProviderProps {
    children: React.ReactNode;
}

export interface AwsInlineEditingContextType {
    editableTd:  (
        index: number,
        compareKey: string,
        renderValue: string | undefined,
        onCommitEdit: (value: string) => void,
        placeholder: string
    ) => React.ReactElement;

    handleInlineEdit: (
        targetItem: any,
        key: string,
        value: any
    ) => void;
}