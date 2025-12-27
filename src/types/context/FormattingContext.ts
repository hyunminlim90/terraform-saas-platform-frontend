export interface FormattingProviderProps {
    children: React.ReactNode;
}

export interface FormattingContextType {
    // convertTopLevelKeysToCamelCase: (obj: any) => any;
    // convertTopLevelKeysToSnakeCase: (obj: any) => any;
    normalizeFormData: (formData: Record<string, any>) => Record<string, any>;
}
