import React from 'react';

import { AwsPaginationProviderProps, AwsPaginationContextType } from '../types/AwsPaginationContext'

export const AwsPaginationContext = React.createContext<AwsPaginationContextType>({
    currentPage: 1,
    setCurrentPage: () => {},

    paginate: () => []
});

export const AwsPaginationProvider = ({ children }: AwsPaginationProviderProps) => {

    const [currentPage, setCurrentPage] = React.useState(1);
    
    const paginate = <T,>(array: T[] | undefined, page: number, pageSize: number): T[] => {
        if (!array || !Array.isArray(array)) return [];

        const totalPages = Math.ceil(array.length / pageSize);
        
        if (page > totalPages) {
            page = totalPages;
        }
        
        const start = (page - 1) * pageSize;
        return array.slice(start, start + pageSize);
    };

    // console.log("AwsPaginationContext 렌더링됨");
    return (
        <AwsPaginationContext.Provider value={{
            currentPage,
            setCurrentPage,

            paginate
        }}> 
            {children} 
        </AwsPaginationContext.Provider>
    );
};

export default AwsPaginationContext;
