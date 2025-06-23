import React from 'react';
import { toast } from 'react-toastify';

import { AwsResourceFormSliderProviderProps, AwsResourceFormSliderContextType } from '../types/context/AwsResourceFormSliderContext'

import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';

export const AwsResourceFormSliderContext = React.createContext<AwsResourceFormSliderContextType>({
    handleDuplicateForm: () => {},
    handleFormRendered: (formId: number) => {},

    renderedFormIds: new Set(),
    setRenderedFormIds: () => {},

    isFormRenderComplete: false,
    setIsFormRenderComplete: () => {},

    showSearchForm: false,
    setShowSearchForm: () => {},

    viewUpdateMode: 'table',
    setViewUpdateMode: () => {},

    draftConfigItems: [],
    setDraftConfigItems: () => {}
});

export const AwsResourceFormSliderProvider = ({ children }: AwsResourceFormSliderProviderProps) => {

    const {
        createFormKeys, 
        setCreateFormKeys, 

        currentFormIndex, 
        setCurrentFormIndex,

        getFormValuesRef, 

        setFormDefaultValuesMap
    } = React.useContext(GlobalContext);

    const {
        toastOptions
    } = React.useContext(ToastContext);

    const [renderedFormIds, setRenderedFormIds]           = React.useState<Set<number>>(new Set());
    const [isFormRenderComplete, setIsFormRenderComplete] = React.useState<boolean>(false);
    const [showSearchForm, setShowSearchForm]             = React.useState<boolean>(false);
    const [viewUpdateMode, setViewUpdateMode]             = React.useState<"table" | "card">("table");
    const [draftConfigItems, setDraftConfigItems]         = React.useState<Record<string, any>[]>([]);

    const handleDuplicateForm = () => {
        const currentKey = createFormKeys[currentFormIndex];
        
        if (!getFormValuesRef.current) { 
            console.error('리소스 생성 입력 폼 값이 없습니다.');
            return;
        }
        
        const getFormValues = getFormValuesRef.current[currentKey];

        if (!getFormValues) {
            console.error(`${currentKey} 키에 리소스 생성 입력 폼 값이 등록되지 않았습니다.`);
            return;
        }
        
        const currentValues = getFormValues();
        
        const newKey = Date.now() + Math.random();
        
        setCreateFormKeys((prev) => [
            ...prev.slice(0, currentFormIndex + 1),
            newKey,
            ...prev.slice(currentFormIndex + 1)
        ]);
        
        setFormDefaultValuesMap((prev) => ({
            ...prev,
            [newKey]: currentValues,
        }));
        
        setCurrentFormIndex((idx) => idx + 1);
        toast.success('현재 입력된 리소스를 복제했어요.', toastOptions.message);
    };

    const handleFormRendered = (formId: number) => {
        setRenderedFormIds((prev) => new Set(prev).add(formId));
    };

    // console.log("AwsResourceFormSliderContext 렌더링됨");
    return (
        <AwsResourceFormSliderContext.Provider value={{
            handleDuplicateForm,
            handleFormRendered,

            renderedFormIds,
            setRenderedFormIds,

            isFormRenderComplete,
            setIsFormRenderComplete,

            showSearchForm,
            setShowSearchForm,

            viewUpdateMode,
            setViewUpdateMode,

            draftConfigItems,
            setDraftConfigItems
        }}> 
            {children} 
        </AwsResourceFormSliderContext.Provider>
    );
};

export default AwsResourceFormSliderContext;
