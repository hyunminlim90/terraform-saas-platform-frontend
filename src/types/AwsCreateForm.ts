export interface AwsCreateFormProps {
    formId: number;
    onDelete: () => void;
    defaultValues?: any;
    registerGetValues?: (getValues: () => any) => void;
    onRendered?: (formId: number) => void;
}