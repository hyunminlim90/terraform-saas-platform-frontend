import React from 'react';

import { JsonProviderProps, JsonContextType } from '../types/context/JsonContext'

export const JsonContext = React.createContext<JsonContextType>({
    showJson: null,
    setShowJson: () => {},

    draftVersionJson: null,
    setDraftVersionJson: () => {}
});

export const JsonProvider = ({ children }: JsonProviderProps) => {

    const [showJson, setShowJson]                 = React.useState<boolean | null>(null);
    const [draftVersionJson, setDraftVersionJson] = React.useState<Record<string, any>[] | null>(null);

    // console.log("JsonContext 렌더링됨");
    return (
        <JsonContext.Provider value={{
            showJson,
            setShowJson,

            draftVersionJson,
            setDraftVersionJson
        }}> 
            {children} 
        </JsonContext.Provider>
    );
};

export default JsonContext;
