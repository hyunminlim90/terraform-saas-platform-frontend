export interface AwsResourceFormSliderProviderProps {
    children: React.ReactNode;
}

export interface AwsResourceFormSliderContextType {
    handleDuplicateForm: () => void;
    handleFormRendered: (formId: number) => void;

    renderedFormIds: Set<number>;
    setRenderedFormIds: React.Dispatch<React.SetStateAction<Set<number>>>;
    
    isFormRenderComplete: boolean;
    setIsFormRenderComplete: React.Dispatch<React.SetStateAction<boolean>>;
}
