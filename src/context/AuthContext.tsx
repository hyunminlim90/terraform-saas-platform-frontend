import React from 'react';

import { AuthProviderProps, AuthContextType } from '../types/context/AuthContext'

export const AuthContext = React.createContext<AuthContextType>({

});

export const AuthProvider = ({ children }: AuthProviderProps) => {

    // console.log("AuthContext 렌더링됨");
    return (
        <AuthContext.Provider value={{

        }}> 
            {children} 
        </AuthContext.Provider>
    );
};

export default AuthContext;
