import { ToastOptions } from 'react-toastify';

export interface ToastProviderProps {
    children: React.ReactNode;
}

export interface ToastContextType {
    toastOptions: Record<ToastType, ToastOptions>;
}

export type ToastType = 'message' | 'modal';
