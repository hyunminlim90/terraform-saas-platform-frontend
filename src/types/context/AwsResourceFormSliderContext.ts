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

    showSearchForm: boolean,
    setShowSearchForm: React.Dispatch<React.SetStateAction<boolean>>;

    viewUpdateMode: 'table' | 'card';
    setViewUpdateMode: React.Dispatch<React.SetStateAction<'table' | 'card'>>;

    draftConfigItems: Record<string, any>[];
    setDraftConfigItems: React.Dispatch<React.SetStateAction<Record<string, any>[]>>;

    isPopupOpen: boolean,
    setIsPopupOpen: React.Dispatch<React.SetStateAction<boolean>>;

    terraformOnlyIds: string[];
}
