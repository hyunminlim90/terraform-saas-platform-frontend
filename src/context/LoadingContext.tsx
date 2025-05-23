import React from 'react';

import { LoadingProviderProps, LoadingContextType } from '../types/context/LoadingContext';

export const LoadingContext = React.createContext<LoadingContextType>({
    isLoading: false,
    setIsLoading: () => {},
});

export const LoadingProvider = ({ children }: LoadingProviderProps) => {

  const [isLoading, setIsLoading] = React.useState(false);

    // console.log("LoadingContext 렌더링됨");
    return (
        <LoadingContext.Provider value={{
            isLoading,
            setIsLoading
        }}>
            {children}
        </LoadingContext.Provider>
    );
};

export default LoadingContext;
