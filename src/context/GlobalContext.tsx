import React from 'react';

import { GlobalProviderProps, GlobalContextType } from '../types/GlobalContext';

export const GlobalContext = React.createContext<GlobalContextType>({
    emailCodeTimerActive: null,
    setEmailCodeTimerActive: () => {}
});

export const GlobalProvider = ({ children }: GlobalProviderProps) => {

    const [emailCodeTimerActive, setEmailCodeTimerActive] = React.useState<boolean | null>(false);

    return (
        <GlobalContext.Provider value={{
            emailCodeTimerActive,
            setEmailCodeTimerActive
        }}>
            {children}
        </GlobalContext.Provider>
    );
};

export default GlobalContext;
