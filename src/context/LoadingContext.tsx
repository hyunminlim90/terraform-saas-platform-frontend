import React from 'react';

import { LoadingProviderProps, LoadingContextType } from '../types/LoadingContext';

export const LoadingContext = React.createContext<LoadingContextType>({
    isLoading: false,
    setIsLoading: () => {},
});

export const LoadingProvider = ({ children }: LoadingProviderProps) => {

  const [isLoading, setIsLoading] = React.useState(false);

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
