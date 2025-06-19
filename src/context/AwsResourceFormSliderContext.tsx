import React from 'react';
import { toast } from 'react-toastify';

import { AwsResourceFormSliderProviderProps, AwsResourceFormSliderContextType } from '../types/context/AwsResourceFormSliderContext'

import { GlobalContext } from '../context/GlobalContext';
import { ToastContext } from '../context/ToastContext';

export const AwsResourceFormSliderContext = React.createContext<AwsResourceFormSliderContextType>({
    handleDuplicateForm: () => {}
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

    // console.log("AwsResourceFormSliderContext 렌더링됨");
    return (
        <AwsResourceFormSliderContext.Provider value={{
            handleDuplicateForm
        }}> 
            {children} 
        </AwsResourceFormSliderContext.Provider>
    );
};

export default AwsResourceFormSliderContext;
