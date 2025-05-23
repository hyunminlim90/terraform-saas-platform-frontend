import React from 'react';
import { ToastOptions } from 'react-toastify';

import { ToastProviderProps, ToastContextType, ToastType } from '../types/context/ToastContext'

const defaultToastOptions: Record<ToastType, ToastOptions> = {
    message: {
        autoClose: 2000,
        position: 'bottom-left',
        hideProgressBar: true,
        closeOnClick: true
    },
    modal: {
        autoClose: false,
        position: 'top-center',
        hideProgressBar: true
    }
};
  
export const ToastContext = React.createContext<ToastContextType>({
    toastOptions: defaultToastOptions
});

export const ToastProvider = ({ children }: ToastProviderProps) => {

    const toastOptions: Record<ToastType, ToastOptions> = {
        message: {
            autoClose: 2000,
            position: 'bottom-left',
            hideProgressBar: true,
            closeOnClick: true
        },
        modal: {
            autoClose: false,
            position: 'top-center',
            hideProgressBar: true
        }
    };      

    // console.log("ToastContext 렌더링됨");
    return (
        <ToastContext.Provider value={{
            toastOptions
        }}> 
            {children} 
        </ToastContext.Provider>
    );
};

export default ToastContext;
